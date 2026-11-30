# THADD AI: configuration, permissions and limits

[README](../README.md) · implementation: `thadd/server/ai/` · CLI: `thadd-ai --help`.

## Real interfaces

```bash
thadd-ai                         # interactive
thadd-ai doctor
thadd-ai models                   # live free/tool-capable OpenRouter catalogue
thadd-ai tools
thadd-ai selftest
thadd-ai --autonomy readonly ask "list files in /tmp"
thadd-ai --autonomy confirm ask "run printf 'hello THADD\\n'"
```

Options include `--model`, `--mode {chat,plan}`, `--no-stream`, `--json`, `--quiet` and `--autonomy {readonly,confirm,autopilot}`. A plan request is not itself a sandbox. Avoid `--key` because command arguments can expose secrets. Interactive commands include `/model`, `/autonomy`, `/tools`, `/clear`, `/doctor`, `/exit`.

## OpenRouter and free model selection

With no configured key, the agent selects the deterministic offline helper. With an OpenRouter key, the agent fetches OpenRouter's live `/models` catalogue and permits only model IDs ending in `:free` whose prompt and completion prices are zero. Agent model lists further require OpenRouter to advertise `tools` support. The current selection is resolved from that live list at runtime; there are no hard-coded model IDs, paid-model fallback, or custom endpoint override. Catalogue changes, provider availability and free-tier rate limits can still affect a request.

Create a key in Settings → AI, or set it privately in Bash:

```bash
read -rsp 'OpenRouter API key: ' OPENROUTER_API_KEY; echo
export OPENROUTER_API_KEY
thadd-ai doctor
thadd-ai models
thadd-ai --autonomy readonly ask "What is using memory?"
unset OPENROUTER_API_KEY
```

Do not record key setup or dump configuration/environment into public reports. Settings may store a key in plaintext JSON; protect its file permissions. Unsetting the environment variable does not remove a settings-persisted key. Cloud requests send prompts and tool results, which may include file contents, to OpenRouter. Never submit private evidence without authorization. Existing Groq keys are not compatible: saved Groq credentials are ignored/cleared during config migration and must be replaced with an OpenRouter key.

Configuration: `~/.config/thadd/config.json`, or `/etc/thadd/config.json` for root when that directory exists. Overrides: `THADD_CONFIG`, `OPENROUTER_API_KEY`, `THADD_AI_MODEL`, `THADD_AI_AUTONOMY`. Example non-secret fields:

```json
{"ai":{"provider":"openrouter","model":"","autonomy":"confirm","stream":true,"offline_fallback":true},"snapshots":{"auto_before_ai_write":true,"retention":24}}
```

A model preference is accepted only while it remains in OpenRouter's current free, tool-capable catalogue. The offline helper is not a cloud fallback guarantee; it runs only when no key is configured or when explicitly selected by the offline path.

## Offline capability

No network/key is needed for rule-based local requests such as `list files in /tmp`, `read /path/file.txt`, `hash /path/file.txt`, `analyse /path/file.txt`, process/resource checks and available-tool queries. It is **not a general-purpose language model**, cannot reason through arbitrary tasks and cannot install absent dependencies offline. `run ...` executes a real shell command subject to permissions and approval; it is not just text generation.

**Safety fix in this checkout:** the prior local helper directly called subprocess/API functions, bypassing the cloud agent's approval/audit boundary for offline commands. Current source routes local tools through `AgentRun._execute_tool`, including shell commands, and audits readonly denials. **This does not retroactively fix v1.6 release assets.** Treat older offline execution as unsafe and do not rely on `readonly` there; use only benign read requests until a fixed image is built and tested.

## Permissions and approval

- `readonly`: rejects tools marked destructive by the registry. This is registry classification, **not kernel-enforced read-only access**; some nominally non-destructive tools can create reports/snapshots or launch apps.
- `confirm` (default): tools marked destructive require approval. Review arguments/path/command; decline unexpected operations. The prompt's `a` enables autopilot for the session—do not select it during a demo.
- `autopilot`: skips those approvals; blocklist remains. **Do not enable it to make a recording easier.**

The agent runs with its process user's access. Shell execution, package installation, services and disk reads may need extra permissions; do not run the whole assistant as root. Blocklists can miss harmful command variants; they are not containment. GUI actions require a running graphical session and supporting binaries. Snapshots are path-based copies of configured inclusions, not whole-machine backups or a guarantee of recovery.

## Audit and data

Current `data_dir()` resolves to `THADD_DATA` if set, otherwise `/var/lib/thadd` for root if present, otherwise **`~/.thadd`**. The audit file is **`agent-audit.jsonl`** within that directory, not `~/thadd`. Saved conversations and snapshots also contain potentially sensitive data.

```bash
# Default non-root path, unless THADD_DATA was overridden:
tail -n 20 "${THADD_DATA:-$HOME/.thadd}/agent-audit.jsonl"
```

Review logs privately; arguments, paths and command text can disclose secrets. The log is local, mutable and not tamper-evident. Writes may fail, and absence of a log is not proof no action happened. Logs/settings/password changes in a live overlay disappear unless saved to tested persistent storage. Current offline actions use the same audit boundary; older release behavior differs as noted above.

## Disposable demonstration

Use a fixed, isolated config with no key, not just `unset OPENROUTER_API_KEY` (a key may remain in settings):

```bash
test_dir=$(mktemp -d /tmp/thadd-ai-test.XXXXXX)
printf '{"ai":{"api_key":"","autonomy":"readonly"}}\n' > "$test_dir/config.json"
export THADD_CONFIG="$test_dir/config.json" THADD_DATA="$test_dir/data"
unset OPENROUTER_API_KEY
printf 'harmless fixture\n' > "$test_dir/fixture.txt"
thadd-ai --autonomy readonly ask "read $test_dir/fixture.txt"
thadd-ai --autonomy readonly ask "hash $test_dir/fixture.txt"
# ONLY on a newly built image containing the offline gate fix:
thadd-ai --autonomy confirm ask "run printf 'approved fixture\\n' > $test_dir/approved.txt"
# Inspect and approve exactly that disposable path; never select autopilot.
cat "$test_dir/approved.txt"
```

Do not claim this tests all agent tools. [VM procedure](VM-TESTING.md) records pass/fail/skipped results and remaining limitations.
