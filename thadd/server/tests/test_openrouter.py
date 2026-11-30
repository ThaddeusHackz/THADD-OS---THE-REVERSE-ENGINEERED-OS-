#!/usr/bin/env python3
"""Offline contract tests for OpenRouter's free-model filtering and tool calls."""
from __future__ import annotations

import json
import os
import tempfile
import time
import unittest
from unittest.mock import patch

from thadd.server.ai.openrouter import (
    OpenRouterClient,
    OpenRouterError,
    normalize_free_models,
)
from thadd.server.config import Config


class FakeResponse:
    def __init__(self, body: bytes):
        self.body = body

    def read(self) -> bytes:
        return self.body

    def __enter__(self):
        return self

    def __exit__(self, *_args):
        return False

    def __iter__(self):
        return iter(self.body.splitlines(keepends=True))


def catalog_fixture() -> list[dict]:
    return [
        {
            "id": "openai/test-agent:free",
            "name": "Test Agent",
            "context_length": 32768,
            "pricing": {"prompt": "0", "completion": "0", "request": "0"},
            "supported_parameters": ["tools", "tool_choice"],
        },
        {
            "id": "vendor/text-only:free",
            "name": "Text Only",
            "context_length": 8192,
            "pricing": {"prompt": 0, "completion": 0},
            "supported_parameters": ["temperature"],
        },
        {
            "id": "vendor/paid-model",
            "name": "Paid model",
            "pricing": {"prompt": "0", "completion": "0"},
            "supported_parameters": ["tools"],
        },
        {
            "id": "vendor/paid-free-alias:free",
            "name": "Not actually free",
            "pricing": {"prompt": "0", "completion": "0.000001"},
            "supported_parameters": ["tools"],
        },
        {
            "id": "vendor/per-request:free",
            "name": "Request-priced route",
            "pricing": {"prompt": "0", "completion": "0", "request": "0.01"},
            "supported_parameters": ["tools"],
        },
    ]


class OpenRouterCatalogTests(unittest.TestCase):
    def test_legacy_groq_key_is_removed_from_config_and_disk(self):
        with tempfile.TemporaryDirectory(prefix="thadd-openrouter-config-") as temp:
            path = os.path.join(temp, "config.json")
            with open(path, "w", encoding="utf-8") as config_file:
                json.dump({"ai": {
                    "provider": "groq",
                    "api_key": "gsk_legacy-test-key-that-must-not-survive",
                    "model": "legacy/model",
                    "fallback_model": "legacy/fallback",
                }}, config_file)
            clean_env = {
                "OPENROUTER_API_KEY": "",
                "THADD_AI_MODEL": "",
                "THADD_AI_AUTONOMY": "",
            }
            with patch.dict(os.environ, clean_env):
                config = Config(path)
            self.assertEqual(config.get("ai", "provider"), "openrouter")
            self.assertEqual(config.get("ai", "api_key"), "")
            self.assertEqual(config.get("ai", "model"), "")
            with open(path, encoding="utf-8") as config_file:
                persisted = json.load(config_file)
            self.assertEqual(persisted["ai"]["api_key"], "")
            self.assertNotIn("fallback_model", persisted["ai"])

    def test_groq_key_is_rejected_before_any_openrouter_request(self):
        client = OpenRouterClient("gsk_legacy-key-that-must-never-be-forwarded")
        with patch("thadd.server.ai.openrouter.urllib.request.urlopen") as urlopen:
            with self.assertRaisesRegex(OpenRouterError, "not compatible with OpenRouter"):
                client.models(refresh=True)
        urlopen.assert_not_called()

    def test_only_explicit_zero_price_free_routes_are_returned(self):
        all_free = normalize_free_models(catalog_fixture(), require_tools=False)
        tool_free = normalize_free_models(catalog_fixture(), require_tools=True)
        self.assertEqual({model["id"] for model in all_free}, {
            "openai/test-agent:free", "vendor/text-only:free",
        })
        self.assertEqual([model["id"] for model in tool_free], ["openai/test-agent:free"])
        self.assertTrue(tool_free[0]["supports_tools"])

    def test_model_selection_falls_back_only_inside_verified_tool_catalogue(self):
        client = OpenRouterClient("sk-or-v1-unit-test")
        client._catalog = normalize_free_models(catalog_fixture(), require_tools=False)
        client._catalog_at = time.monotonic()
        self.assertEqual(client.resolve_model("openai/test-agent:free"), "openai/test-agent:free")
        self.assertEqual(client.resolve_model("vendor/paid-model"), "openai/test-agent:free")
        self.assertEqual(client.models(require_tools=True), [client._catalog[0]])

    def test_chat_sends_tool_schema_only_for_verified_free_model(self):
        client = OpenRouterClient("sk-or-v1-unit-test")
        client._catalog = normalize_free_models(catalog_fixture(), require_tools=False)
        client._catalog_at = time.monotonic()
        payload = {
            "model": "openai/test-agent:free",
            "choices": [{"message": {"role": "assistant", "content": "Ready."}}],
            "usage": {"total_tokens": 3},
        }
        response = FakeResponse(json.dumps(payload).encode())
        tools = [{"type": "function", "function": {"name": "system_info"}}]
        with patch.object(client, "_request", return_value=response) as request:
            message = client.chat(
                [{"role": "user", "content": "ping"}],
                tools=tools,
                model="openai/test-agent:free",
                stream=False,
            )
        request.assert_called_once()
        path, sent, *_ = request.call_args.args
        self.assertEqual(path, "/chat/completions")
        self.assertEqual(sent["model"], "openai/test-agent:free")
        self.assertEqual(sent["tools"], tools)
        self.assertEqual(sent["tool_choice"], "auto")
        self.assertEqual(message["content"], "Ready.")
        self.assertEqual(message["_usage"]["total_tokens"], 3)

    def test_unlisted_or_paid_model_is_rejected_before_chat_request(self):
        client = OpenRouterClient("sk-or-v1-unit-test")
        client._catalog = normalize_free_models(catalog_fixture(), require_tools=False)
        client._catalog_at = time.monotonic()
        with patch.object(client, "_request") as request:
            with self.assertRaises(OpenRouterError):
                client.chat([{"role": "user", "content": "ping"}], model="vendor/paid-model")
        request.assert_not_called()

    def test_streaming_reassembles_tool_call_arguments(self):
        client = OpenRouterClient("sk-or-v1-unit-test")
        client._catalog = normalize_free_models(catalog_fixture(), require_tools=False)
        client._catalog_at = time.monotonic()
        chunks = [
            {"choices": [{"delta": {"content": "Checking."}}]},
            {"choices": [{"delta": {"tool_calls": [{
                "index": 0, "id": "call-1", "function": {"name": "system_info", "arguments": "{\"path\":"},
            }]}}]},
            {"choices": [{"delta": {"tool_calls": [{
                "index": 0, "function": {"arguments": "\"/\"}"},
            }]}}]},
            "[DONE]",
        ]
        body = b"".join(
            (b"data: " + (item.encode() if isinstance(item, str) else json.dumps(item).encode()) + b"\n\n")
            for item in chunks
        )
        tokens: list[str] = []
        with patch.object(client, "_request", return_value=FakeResponse(body)):
            message = client.chat(
                [{"role": "user", "content": "inspect"}],
                tools=[{"type": "function", "function": {"name": "system_info"}}],
                model="openai/test-agent:free",
                stream=True,
                on_token=tokens.append,
            )
        self.assertEqual("".join(tokens), "Checking.")
        self.assertEqual(message["tool_calls"][0]["id"], "call-1")
        self.assertEqual(message["tool_calls"][0]["function"]["name"], "system_info")
        self.assertEqual(json.loads(message["tool_calls"][0]["function"]["arguments"]), {"path": "/"})

    def test_malformed_catalogue_response_is_a_provider_error(self):
        client = OpenRouterClient("")
        with patch.object(client, "_request", return_value=FakeResponse(b"not-json")):
            with self.assertRaisesRegex(OpenRouterError, "invalid OpenRouter model catalogue"):
                client.models(refresh=True)


if __name__ == "__main__":
    unittest.main()
