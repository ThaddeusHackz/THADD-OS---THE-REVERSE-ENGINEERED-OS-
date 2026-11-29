"""QODER — the main AI controller of THADD OS 2.0 "Nebula Prime" (Golden Gate).

QODER sits *above* the JARVIS agent loop: it is the identity the user talks
to, the router that picks a provider, and the safety governor that enforces
the autonomy dial on every action.  The heavy lifting (tool loop, streaming,
auditing) still lives in :mod:`thadd.server.ai.agent`; QODER wraps it so the
desktop, the CLI (``qoder`` / ``thadd-ai``) and the Dynamic Island all speak
to one controller.

Provider routing (first usable wins):
    1. QODER cloud key  (``QODER_API_KEY``)     — OpenAI-compatible endpoint
    2. Groq key         (``GROQ_API_KEY``)      — fast open models
    3. Any OpenAI-compatible key/base URL        (user-configured)
    4. Offline local agent                       — no network, still useful

No key is ever hard-coded here; keys come from the environment or
``~/.config/thadd/config.json`` (mode 0600, written by the shell/CLI).
"""

from __future__ import annotations

import os
from dataclasses import dataclass, field

from ..config import Config

CONTROLLER_NAME = "QODER"
LEGACY_ALIAS = "JARVIS"          # old name kept working everywhere

# Tool risk classes -> minimum autonomy required to run WITHOUT a prompt.
# readonly: only "safe" tools run; confirm: "mutating" asks; autopilot: all run.
RISK_ORDER = {"safe": 0, "mutating": 1, "dangerous": 2}
AUTONOMY_LEVEL = {"readonly": 0, "confirm": 1, "autopilot": 2}

# Names/prefixes of tools treated as destructive even under autopilot-they
# always ask.  Mirrors the agent loop's hard block list philosophy.
ALWAYS_CONFIRM = (
    "delete_permanently", "wipe", "format_disk", "mkfs", "shred",
    "userdel", "passwd", "firewall_disable", "ssh_enable",
)

WARM_VOICE = (
    "Warm, unhurried and quietly confident - like a brilliant friend who "
    "happens to run your computer. Short sentences. Zero buzzwords. "
    "Celebrate small wins, warn early about risky ones, and always say "
    "what you are about to do before you do it."
)


@dataclass
class Provider:
    name: str
    model: str
    has_key: bool
    base_url: str = ""
    note: str = ""


@dataclass
class QoderController:
    """One object the whole OS talks to for 'ask the AI to control the PC'."""

    cfg: Config = field(default_factory=Config)

    # ------------------------------------------------------------------ identity
    @property
    def name(self) -> str:
        return CONTROLLER_NAME

    @property
    def autonomy(self) -> str:
        level = (self.cfg.get("ai", "autonomy") or "confirm").lower()
        return level if level in AUTONOMY_LEVEL else "confirm"

    # ------------------------------------------------------------------ providers
    def providers(self) -> list[Provider]:
        ai = self.cfg.get("ai") or {}
        model = str(ai.get("model") or "llama-3.3-70b-versatile")
        qoder_key = os.environ.get("QODER_API_KEY", "")
        groq_key = os.environ.get("GROQ_API_KEY", "") or str(ai.get("api_key") or "")
        base = os.environ.get("THADD_AI_BASE_URL", "") or str(ai.get("base_url") or "")
        return [
            Provider("qoder", os.environ.get("QODER_MODEL", model), bool(qoder_key),
                     os.environ.get("QODER_BASE_URL", "https://api.qoder.dev/v1"),
                     "QODER cloud - main controller"),
            Provider("groq", model, bool(groq_key), base,
                     "Groq fast inference (JARVIS fallback)"),
            Provider("openai-compatible", model, bool(base and groq_key), base,
                     "Any OpenAI-compatible endpoint"),
            Provider("local", "thadd-local", True, "",
                     "Offline agent - no network required"),
        ]

    def active_provider(self) -> Provider:
        for p in self.providers():
            if p.has_key:
                return p
        return self.providers()[-1]

    # ------------------------------------------------------------------ safety
    def may_run(self, tool: str, risk: str = "safe") -> tuple[bool, bool]:
        """Return ``(allowed, needs_confirmation)`` for a proposed tool call."""
        if any(tool.startswith(p) for p in ALWAYS_CONFIRM):
            return True, True                      # always ask a human
        need = RISK_ORDER.get(risk, 1)
        have = AUTONOMY_LEVEL[self.autonomy]
        if need == 0:
            return True, False
        if have >= 2:
            return True, False                     # autopilot
        if have == 1:
            return True, need >= 1                 # confirm mutating+
        return need == 0, False                    # readonly blocks the rest

    # ------------------------------------------------------------------ chat
    def chat(self, prompt: str, history: list[dict] | None = None,
             stream=None, session=None) -> dict:
        """Delegate one turn to the agent loop under QODER's identity/policy."""
        from . import agent as agentmod

        messages = [{"role": "system", "content": self.system_prompt()}]
        for item in (history or [])[-24:]:
            if item.get("role") in ("user", "assistant") and item.get("content"):
                messages.append({"role": item["role"],
                                 "content": str(item["content"])[:16000]})
        messages.append({"role": "user", "content": prompt})

        provider = self.active_provider()
        if provider.name == "local" or not provider.has_key:
            from .local import local_reply
            text, actions = local_reply(prompt, session)
            return {"ok": True, "mode": "local", "controller": self.name,
                    "provider": provider.name, "text": text, "actions": actions}

        run = agentmod.AgentRun(session, messages,
                                model=provider.model, cfg=self.cfg, stream=stream)
        result = run.run()
        result.update({"controller": self.name, "provider": provider.name})
        return result

    def system_prompt(self) -> str:
        from .agent import system_prompt
        return system_prompt(self.cfg) + f"\n\nVoice: {WARM_VOICE}\n"

    # ------------------------------------------------------------------ status
    def status(self) -> dict:
        p = self.active_provider()
        return {
            "controller": self.name, "alias": LEGACY_ALIAS,
            "provider": p.name, "model": p.model, "online": p.name != "local",
            "autonomy": self.autonomy,
            "providers": [{"name": x.name, "model": x.model,
                           "configured": x.has_key, "note": x.note}
                          for x in self.providers()],
        }


def get_controller(cfg: Config | None = None) -> QoderController:
    return QoderController(cfg or Config())
