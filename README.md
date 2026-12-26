<p align="center"><img src="docs/readme/banner.svg" alt="THADD OS. A full desktop that runs live in your browser." width="100%"></p>

<p align="center"><a href="https://thadd-os.vercel.app"><b>Open the live site</b></a></p>

<p align="center"><a href="https://thadd-os.vercel.app"><img src="docs/readme/preview.gif" alt="THADD OS interface in motion" width="85%"></a></p>

# THADD OS 4.2 "Nebula Prime" — Flow Gate Edition

**One OS. Every capability. Live on the web — one ISO under 5 GB.**

THADD OS 4.0 is a Debian 12 (bookworm) live desktop that boots on Legacy BIOS
and UEFI, in VirtualBox, VMware, QEMU/KVM and on bare metal — and now it also
**runs live in your browser**. The **Flow Gate Edition** adds **FLOW OS**
chained automations, **QODER 4** (memory + planner + Flows), **WacOS Fusion 4**,
and the **Trinity-120 web edition**: Golden Gate (38 GB) + Windows 11 (40 GB) +
Parrot/HackTheBox (42 GB) layers streamed on the website — ~120 GB of combined
OS surface with no 120 GB download. The ISO keeps the same shell and AI in
**one file under 5 GB** (4,480 MiB budget, enforced — never split).

> **Try it now without downloading:** open `site/` (deployed via Vercel) —
> the full desktop runs in the page, and the ISO is one click away.
> Trinity-120 layers are original THADD OS apps inspired by those platforms;
> no macOS, Windows, Parrot or FlowOS code or assets are included.

> Badges, releases and downloads: see the
> [GitHub repository](https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-)
> and its Releases page. Platform: amd64 / x86-64 · Base: Debian 12 "bookworm".

> **Evidence status:** this repository is source and build tooling. The shell
> and AI are verified headlessly (see *Verification*); a real-VM boot
> recording remains outstanding ([docs/VM-TESTING.md](docs/VM-TESTING.md)).
> Nothing here claims a VM boot that has not happened.

---

## ✨ What's new in v4.2

- **AI models current with Groq (Nov 2026):** GPT-OSS 120B default, GPT-OSS 20B, Qwen 3.8 27B, GPT-OSS Safeguard 20B. The Llama-3.3/Mixtral-era models Groq retired are removed everywhere (backend, shell, settings, guide).
- **Browser that browses:** real sandboxed page loading + Reader View + open-in-real-tab fallback, instead of offline mirrors for everything.
- **Liquid Glass, next level:** specular rims, travelling sheen, deeper blur/saturate, hover-lift glass cards.
- **Website inside the ISO:** the full public website ships offline at `/usr/share/thadd/website` (with the live desktop beside it) — still one ISO under 5 GB.

## ✨ What's new in v4.0 "Flow Gate"

- **🌐 Live website:** the OS runs in-browser (embedded live desktop + full-screen `/live` page); ISO download sits beside it.
- **🔺 Trinity-120 (web edition):** Golden Gate 38 GB + Windows 11 40 GB + Parrot/HackTheBox 42 GB streamed layers — ~120 GB of OS surface, opened from the **Trinity-120** app.
- **🌊 FLOW OS:** chained automations (Morning, Lab, Deep Work, Audit, Creator) run by one tap or by asking QODER ("run Lab Flow").
- **🤖 QODER 4:** main AI controller with local memory, planner, FLOW OS plans and provider routing (selftest 17/17).
- **💿 ISO < 5 GB:** single-file budget raised to 4,480 MiB for v4 headroom and still enforced — one ISO, never split parts.
- **Backend (website):** Supabase `thadd_downloads` / `thadd_feedback` tables; launch tracked in Linear (THA-14) and Notion launch notes.

## ✨ What was new in v3.0 "Aurora Gate"

### ◆ QODER 3 — the main AI controller, upgraded (new in v3)
- **Memory:** QODER 3 remembers locally (`~/.thadd/qoder-memory.json`, mode
  0600, capped, wipeable with `qoder memory clear`) — nothing leaves the PC.
- **Planner:** multi-step requests get a plan first (inspect → snapshot →
  smallest safe change → verify), then tools act under the autonomy dial.
- **Provider health + routing:** QODER cloud key → Groq → any
  OpenAI-compatible endpoint → fully offline local agent; `qoder qoder`
  reports which brain is live. JARVIS remains a legacy alias everywhere.
- **35 real tools**, every action audit-logged, destructive actions always
  ask (`readonly` / `confirm` / `autopilot`).
- Reach it via: menu-bar ◆ QODER, `⌘J`, Spotlight `⌘⏎`, Dynamic Island,
  `qoder` in any terminal, or `thadd-ai chat`.

### 🌉 WacOS Fusion 3 (new in v3)
Desktop concepts popularised by [WacOS](https://github.com/renzyxx/WacOS),
re-implemented from scratch in THADD's own shell (WacOS is Windows C++
under a no-reuse licence — **no WacOS code or assets are used**):
- **Aurora Gate theme** + Golden Gate / Tahoe Liquid Glass / Sequoia /
  Leopard Aqua — blur, saturation, chromatic glass edges.
- **Quick Look:** select an item, press Space, preview without opening an app.
- **Focus Mode** (`⌘⇧F`): front app only, other windows calmed and napped.
- **Stage Manager** (`⌘⇧S`), **Game Mode** (`⌘⇧G`), **Dynamic Island**,
  **Hot Corners**, Dock magnification + smart-hide, App Nap, haptics.
- **🎁 Surprise — Aurora Live:** the wallpaper breathes with the time of
  day (dawn / day / dusk / night phases shift hue, brightness and mood).
- Spotlight searches apps, files, the web and maths — everything else goes
  to QODER. 63 apps, snap layouts, Mission Control, Launchpad.

### 📦 One ISO. Slimmer still. (v3)
- **Single file, always** — the build fails loudly over the new **1750 MiB
  budget** rather than ever splitting (v2 was 1900 MiB; the old 3-part
  ≈5.6 GB download is history).
- **zstd-19 squashfs with 1 MiB blocks**, one browser (Firefox ESR), one
  media player (mpv), pruned fonts/docs/themes.
- Estimated release size **≈1.6–1.75 GB** (estimate until the first tagged
  CI build measures it). Verify the one file:
  `sha256sum -c THADD-OS-4.0-nebula-prime-amd64.iso.sha256`.

### 🔬 Forensic scan v3 — run and published
`scripts/forensic-scan.sh` (SHA-256 inventory, entropy, secrets, network
indicators, git-history object scan, capability analysis) over the full v3
tree: **composite risk 65/100 (HIGH)** — full report and inventory:
[docs/reports/forensic-v3-2026-11-29.md](docs/reports/forensic-v3-2026-11-29.md).
Headlines unchanged from v2 and still true: the `thadd`/`thadd` demo login
with autologin is a **default you must change** (`passwd` / `thadd-passwd`);
demo tokens/lab IPs live in the web shell; high-entropy hits are media.
DFIR engine tests: **45/45**. AI selftest now **15/15** (QODER 3 checks).

---

## Download & boot (single ISO)

1. Download **the one ISO** + `.sha256` from
   [Releases](https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-/releases).
2. `sha256sum -c THADD-OS-4.0-nebula-prime-amd64.iso.sha256`
3. Boot it (VirtualBox, EFI):

```bash
VBoxManage createvm --name "THADD OS" --ostype Debian_64 --register
VBoxManage modifyvm  "THADD OS" --memory 4096 --cpus 2 --vram 128 --graphicscontroller vmsvga --firmware efi
VBoxManage createhd    --filename "$HOME/THADD-OS/disk.vdi" --size 40960
VBoxManage storagectl  "THADD OS" --name SATA --add sata --controller IntelAhci --portcount 2
VBoxManage storageattach "THADD OS" --storagectl SATA --port 0 --device 0 --type hdd --medium "$HOME/THADD-OS/disk.vdi"
VBoxManage storageattach "THADD OS" --storagectl SATA --port 1 --device 0 --type dvddrive --medium "THADD-OS-4.0-nebula-prime-amd64.iso"
VBoxManage startvm "THADD OS"
```

**First login:** user `thadd`, password `thadd` — immediately run `passwd`
(or `thadd-passwd`). sshd ships disabled: `thadd-ssh on` when you want it.

## Command-line quick reference

| Command | What it does |
|---|---|
| `thadd` | Control centre (doctor, security, status, scan, dfir, ai, toolbox) |
| `qoder "free up 5 GB in /var"` | QODER 3 — one-shot PC task, planned then executed |
| `qoder` / `thadd-ai chat` | Interactive AI session (JARVIS alias included) |
| `qoder memory` · `qoder memory clear` | What QODER remembers locally · wipe it |
| `qoder qoder` · `thadd-ai doctor` | Controller/provider health · environment report |
| `thadd-ai selftest` | Offline proof (15 checks) the AI + tools work |
| `thadd-scan` | Forensic posture scan of the running system |
| `thadd dfir <image>` | DFIR triage: partitions, FAT/NTFS/ext4/HFS/APFS, registry |
| `rea <file>` | Reverse-engineer an artefact |
| `scripts/forensic-scan.sh . out/` | The full repo forensic scan |

## Build the ISO yourself

```bash
sudo ./iso/build.sh        # → dist/THADD-OS-4.0-nebula-prime-amd64.iso (single file)
bash iso/verify.sh dist/THADD-OS-4.0-nebula-prime-amd64.iso
```

The build refuses an unverified image and refuses to exceed the single-ISO
budget instead of splitting. Tag `v*` to publish via
`.github/workflows/iso-build.yml`.

## Verification (actually run)

| Check | Result |
|---|---|
| Forensic scans v2 + v3 (`scripts/forensic-scan.sh`) | ✅ published, risk 65/100 |
| `security/thadd-scan --quick` | ✅ 1 medium, 1 low (scan host) |
| DFIR `test_triage.py` | ✅ 45/45 |
| `thadd.server.ai.cli selftest` | ✅ 15/15 (incl. QODER 3 memory + planner) |
| `ai/test_ai.py` | ✅ 8/8 |
| `tools/syntax-check.sh` (23 modules) | ✅ |
| Shell smoke (jsdom: boot → desktop, 63 apps) | ✅ all launch |
| `iso/tests/test_build_sh.py` | ✅ 89/89 |
| `iso/tests/test_release_publish.py` | ✅ 5/5 single-ISO contract |
| Real VM boot of the v3 ISO | ⏳ outstanding — docs/VM-TESTING.md |

## Architecture

| Component | Where | Role |
|---|---|---|
| Debian live ISO | `iso/` | live-build, hybrid BIOS/UEFI, zstd-19, 1750 MiB single-file gate |
| WacOS Fusion 3 shell | `desktop/` (`js/fusion.js`) | Liquid Glass, Quick Look, Focus/Stage/Game modes, Aurora Live |
| QODER 3 + agent | `thadd/server/ai/` (`qoder.py`, `agent.py`, `tools.py`) | Main AI controller: memory, planner, 35 tools, provider routing |
| OS services | `thadd/server/` | Localhost HTTP/WebSocket/RPC APIs, settings, snapshots |
| DFIR engine | `thadd/forensics/` | Filesystem/registry readers + triage (45 tests) |
| Scanners | `security/thadd-scan`, `scripts/forensic-scan.sh` | Live posture + repo forensic scans |
| Reverse engineering | `reverse-engineering/rea` | Artefact identification and reporting |
| Cloud workstation | `Dockerfile`, `cloud/` | Browser/RDP image (not an ISO boot test) |

## Licensing & credits

Built on Debian 12 and many open-source components (notices ship in the
image). WacOS Fusion is an original re-implementation of desktop *concepts*
popularised by [WacOS](https://github.com/renzyxx/WacOS) — source-available,
no reuse without permission — so only inspiration, never code or assets.
