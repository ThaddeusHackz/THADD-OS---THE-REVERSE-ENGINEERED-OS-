"""OpenRouter chat client restricted to currently listed free model routes.

OpenRouter's model catalogue is the source of truth: only explicit ``:free``
variants with zero prompt/completion pricing are eligible. Agent runs further
require ``tools`` in the model's advertised ``supported_parameters``. The
client stays on the official API host and uses only Python's standard library,
so the live ISO does not need a provider SDK.
"""

from __future__ import annotations

import json
import time
import urllib.error
import urllib.request
from decimal import Decimal, InvalidOperation
from typing import Callable, Iterable

API_BASE = "https://openrouter.ai/api/v1"
DEFAULT_MODEL = ""
_MODEL_CACHE_SECONDS = 300


class OpenRouterError(Exception):
    def __init__(self, message: str, status: int = 0, body: str = ""):
        super().__init__(message)
        self.status = status
        self.body = body


def _zero_price(value) -> bool:
    if value is None or value == "":
        return False
    try:
        return Decimal(str(value)) == 0
    except (InvalidOperation, ValueError, TypeError):
        return False


def _free_text_pricing(pricing) -> bool:
    if not isinstance(pricing, dict):
        return False
    if not _zero_price(pricing.get("prompt")) or not _zero_price(pricing.get("completion")):
        return False
    request_price = pricing.get("request")
    return request_price in (None, "") or _zero_price(request_price)


def normalize_free_models(records, require_tools: bool = True) -> list[dict]:
    """Return unique current free text-chat routes from an OpenRouter payload."""
    unique: dict[str, dict] = {}
    if not isinstance(records, list):
        return []
    for model in records:
        if not isinstance(model, dict):
            continue
        model_id = model.get("id")
        if not isinstance(model_id, str) or ":free" not in model_id or not model_id.endswith(":free"):
            continue
        if "/" not in model_id or any(ch.isspace() for ch in model_id) or not _free_text_pricing(model.get("pricing")):
            continue
        supported = model.get("supported_parameters")
        supports_tools = isinstance(supported, list) and "tools" in supported
        if require_tools and not supports_tools:
            continue
        provider = model.get("top_provider")
        provider_context = provider.get("context_length") if isinstance(provider, dict) else 0
        try:
            context = int(model.get("context_length") or provider_context or 0)
        except (TypeError, ValueError):
            context = 0
        unique[model_id] = {
            "id": model_id,
            "label": str(model.get("name") or model_id),
            "ctx": context,
            "tier": "free",
            "description": str(model.get("description") or ""),
            "supports_tools": supports_tools,
        }
    return sorted(unique.values(), key=lambda item: (-item["ctx"], item["label"].casefold(), item["id"]))


class OpenRouterClient:
    def __init__(self, api_key: str, timeout: float = 120.0):
        self.api_key = (api_key or "").strip()
        self.base_url = API_BASE
        self.timeout = timeout
        self._catalog: list[dict] | None = None
        self._catalog_at = 0.0

    # ---------------------------------------------------------------- transport
    def _request(self, path: str, payload: dict | None = None, method: str = "POST"):
        if self.api_key.lower().startswith("gsk_"):
            raise OpenRouterError(
                "Groq API keys are not compatible with OpenRouter; provide an OpenRouter key instead.",
                401,
            )
        url = f"{self.base_url}{path}"
        data = json.dumps(payload).encode() if payload is not None else None
        req = urllib.request.Request(url, data=data, method=method)
        req.add_header("Accept", "application/json")
        req.add_header("Content-Type", "application/json")
        req.add_header("User-Agent", "THADD-OS/1.0")
        req.add_header("X-Title", "THADD OS")
        req.add_header("HTTP-Referer", "https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-")
        if self.api_key:
            req.add_header("Authorization", f"Bearer {self.api_key}")
        try:
            return urllib.request.urlopen(req, timeout=self.timeout)
        except urllib.error.HTTPError as exc:
            body = exc.read().decode("utf-8", "replace")[:4000]
            detail = body
            try:
                parsed = json.loads(body)
                error = parsed.get("error", {})
                detail = error.get("message") or error.get("metadata", {}).get("raw") or body
            except (ValueError, AttributeError):
                pass
            raise OpenRouterError(f"OpenRouter API error {exc.code}: {detail}", exc.code, body) from None
        except urllib.error.URLError as exc:
            raise OpenRouterError(f"network error talking to OpenRouter: {exc.reason}", 0, "") from None
        except TimeoutError as exc:
            raise OpenRouterError(f"OpenRouter request timed out: {exc}", 0, "") from None

    # ---------------------------------------------------------------- catalogue
    def _load_catalog(self, refresh: bool = False) -> list[dict]:
        if (not refresh and self._catalog is not None
                and time.monotonic() - self._catalog_at < _MODEL_CACHE_SECONDS):
            return self._catalog
        try:
            with self._request("/models", None, "GET") as response:
                payload = json.loads(response.read().decode("utf-8", "replace"))
        except (json.JSONDecodeError, UnicodeError, AttributeError, TypeError, OSError) as exc:
            raise OpenRouterError(f"invalid OpenRouter model catalogue response: {exc}", 0) from None
        if not isinstance(payload, dict):
            raise OpenRouterError("invalid OpenRouter model catalogue response: expected an object", 0)
        catalog = normalize_free_models(payload.get("data"), require_tools=False)
        if not catalog:
            raise OpenRouterError("OpenRouter currently lists no explicitly free chat models.", 0)
        self._catalog = catalog
        self._catalog_at = time.monotonic()
        return catalog

    def models(self, require_tools: bool = True, refresh: bool = False) -> list[dict]:
        """Fetch current zero-priced ``:free`` routes, optionally requiring tools."""
        catalog = self._load_catalog(refresh=refresh)
        result = [dict(model) for model in catalog if not require_tools or model["supports_tools"]]
        if not result:
            suffix = " with tool-calling support" if require_tools else ""
            raise OpenRouterError(f"OpenRouter currently lists no free models{suffix}.", 0)
        return result

    def resolve_model(self, preferred: str = "", require_tools: bool = True) -> str:
        """Use the configured model only if it is live, free and capability-safe."""
        available = self.models(require_tools=require_tools)
        for model in available:
            if model["id"] == preferred:
                return model["id"]
        return available[0]["id"]

    def _validate_model(self, model: str, require_tools: bool) -> str:
        if not model or not model.endswith(":free"):
            raise OpenRouterError("Only currently listed OpenRouter :free models are allowed.", 400)
        for candidate in self.models(require_tools=require_tools):
            if candidate["id"] == model:
                return model
        requirement = " and advertises tool-calling support" if require_tools else ""
        raise OpenRouterError(f"Model {model!r} is not in OpenRouter's current free catalogue{requirement}.", 400)

    def ping(self) -> dict:
        """Validate credentials with a minimal completion on a verified free model."""
        started = time.time()
        try:
            model = self.resolve_model(require_tools=True)
            self.chat([{"role": "user", "content": "Reply with exactly: ONLINE"}],
                      model=model, max_tokens=8, temperature=0.0)
            return {"ok": True, "latency_ms": int((time.time() - started) * 1000),
                    "model": model, "models": len(self.models(require_tools=True))}
        except OpenRouterError as exc:
            return {"ok": False, "error": str(exc), "status": exc.status}

    # --------------------------------------------------------------------- chat
    def chat(self, messages: list[dict], tools: list[dict] | None = None, model: str = DEFAULT_MODEL,
             temperature: float = 0.4, max_tokens: int = 2048, stream: bool = False,
             on_token: Callable[[str], None] | None = None, stop: Callable[[], bool] | None = None) -> dict:
        """Run one OpenRouter completion after verifying the model is currently free."""
        if not self.api_key:
            raise OpenRouterError("no OpenRouter API key configured", 401, "")
        selected_model = self._validate_model(model, require_tools=bool(tools))
        payload: dict = {
            "model": selected_model,
            "messages": messages,
            "temperature": max(0.0, min(float(temperature), 2.0)),
            "max_tokens": max(1, min(int(max_tokens), 32768)),
            "stream": bool(stream),
        }
        if tools:
            payload["tools"] = tools
            payload["tool_choice"] = "auto"

        resp = self._request("/chat/completions", payload)
        if not stream:
            with resp:
                data = json.loads(resp.read().decode("utf-8", "replace"))
            choice = (data.get("choices") or [{}])[0]
            message = choice.get("message", {}) or {}
            message["_usage"] = data.get("usage", {})
            message["_model"] = data.get("model", selected_model)
            return message

        content_parts: list[str] = []
        tool_calls: dict[int, dict] = {}
        usage: dict = {}
        model_used = selected_model
        with resp:
            for event in _iter_sse(resp):
                if stop and stop():
                    break
                if event == "[DONE]":
                    break
                try:
                    chunk = json.loads(event)
                except json.JSONDecodeError:
                    continue
                model_used = chunk.get("model", model_used)
                if chunk.get("usage"):
                    usage = chunk["usage"]
                for choice in chunk.get("choices", []):
                    delta = choice.get("delta", {}) or {}
                    piece = delta.get("content")
                    if piece:
                        content_parts.append(piece)
                        if on_token:
                            on_token(piece)
                    for call in delta.get("tool_calls", []) or []:
                        index = call.get("index", 0)
                        slot = tool_calls.setdefault(index, {
                            "id": "", "type": "function",
                            "function": {"name": "", "arguments": ""},
                        })
                        if call.get("id"):
                            slot["id"] = call["id"]
                        function = call.get("function", {}) or {}
                        if function.get("name"):
                            slot["function"]["name"] = function["name"]
                        if function.get("arguments"):
                            slot["function"]["arguments"] += function["arguments"]
        message = {"role": "assistant", "content": "".join(content_parts)}
        if tool_calls:
            message["tool_calls"] = [tool_calls[index] for index in sorted(tool_calls)]
        message["_usage"] = usage
        message["_model"] = model_used
        return message


def _iter_sse(response) -> Iterable[str]:
    """Yield JSON payloads from Server-Sent Events, skipping comments/metadata."""
    for raw_line in response:
        line = raw_line.strip()
        if not line or line.startswith(b":") or not line.startswith(b"data:"):
            continue
        payload = line[5:].strip()
        if payload:
            yield payload.decode("utf-8", "replace")
