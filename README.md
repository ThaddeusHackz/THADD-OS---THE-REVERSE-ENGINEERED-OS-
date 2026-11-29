# THADD OS 2.0 "Nebula Prime" — Golden Gate Edition

**One OS. Every capability. One ISO.**

THADD OS 2.0 is a Debian 12 (bookworm) live desktop that boots on Legacy BIOS
and UEFI, in VirtualBox, VMware, QEMU/KVM and on bare metal. Version 2.0 —
the **Golden Gate Edition** — rebuilds the desktop around **WacOS Fusion**
Liquid Glass, installs **QODER** as the main AI controller of the PC, folds
the forensic engine, security suite and reverse-engineering tools into one
coherent system, and ships it all as **a single slim ISO — never split into
parts again.**

> Release · Stars · Forks · Issues: see the badges and release list on the
> [GitHub repository](https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-).
> Platform: amd64 / x86-64 · Base: Debian 12 "bookworm".

> **Evidence status:** this repository is source and build tooling. The shell
> is verified headlessly (see *Verification* below); a real-VM boot recording
> remains outstanding and is tracked in [docs/VM-TESTING.md](docs/VM-TESTING.md).
> Nothing in this README claims a VM boot that has not happened.

---

## ✨ What's new in v2.0 "Golden Gate"

### ◆ QODER — the main AI controller (new)
- **One controller for the whole PC.** QODER plans, calls tools and drives
  the machine: files, terminal, apps, windows, security scans, snapshots,
  packages and services — 35 real tools, every action audit-logged.
- **Provider routing:** QODER cloud key → Groq → any OpenAI-compatible
  endpoint → a fully **offline local agent** that still does real work with
  no network and no key.
- **Autonomy dial:** `readonly` (look, don't touch) · `confirm` (ask before
  anything mutating) · `autopilot` (just do it) — with a hard always-ask
  list for destructive actions (wipe, format, user deletion…).
- **Everywhere you are:** menu-bar ◆ QODER button, `⌘J`, Spotlight `⌘⏎`,
  the Dynamic Island, the `qoder` terminal command, and `thadd-ai`
  (JARVIS remains as a legacy alias — same brain, classic name).
- Keys are never hard-coded: `QODER_API_KEY` / `GROQ_API_KEY` environment
  variables or `~/.config/thadd/config.json` (mode 0600).

### 🌉 WacOS Fusion shell (new)
Inspired by the desktop ideas of [WacOS](https://github.com/renzyxx/WacOS)
(menu bar, Dock, Spotlight, Control Center, Liquid Glass, Siri-style AI),
re-implemented from scratch in THADD's own web shell — WacOS itself is
Windows C++ under a source-available licence, so **no WacOS code is used**;
these are original implementations of the concepts:

- **Liquid Glass themes:** Golden Gate (macOS 27 warmth) · Tahoe Liquid
  Glass · Sequoia · Leopard Aqua — blur, saturation, chromatic edges.
- **Dynamic Island:** a living pill in the menu bar — QODER thinking,
  app launches, notifications, the front app — tap it to talk to QODER.
- **Stage Manager:** window groups on a left rail; one stage at a time
  (`⌘⇧S`), click a group to bring its windows forward.
- **Hot Corners:** Mission Control (top-left), Notification Centre
  (top-right), Spotlight (bottom-left), QODER (bottom-right).
- **Dock magnification + smart-hide**, **App Nap** for background windows,
  **memory-pressure calming**, **haptic tap feedback**, **Game Mode**
  (`⌘⇧G`) that pins the front app and calms effects.
- Spotlight now searches apps, files, the web and maths, and hands anything
  else to QODER. 63 launchable apps, traffic-light windows, snap layouts,
  Mission Control and Launchpad — all upgraded, all still here.

### 📦 One ISO. Slimmer. (new)
- **A single file, always.** The old 3-part split (≈5.6 GB joined) is gone:
  the build now *fails loudly* if the image exceeds the **1900 MiB
  single-ISO budget** instead of silently splitting it.
- **zstd squashfs** replaces xz; one browser (Firefox ESR), one media
  player (mpv), pruned fonts/docs/man-pages/help.
- Estimated release size **≈1.7–1.9 GB** (estimate until the first tagged
  CI build measures it) — one download, one checksum:
  `sha256sum -c THADD-OS-2.0-nebula-prime-amd64.iso.sha256`.

### 🔬 Forensic scan — run, published, acted on (new)
The most powerful scan in the repo (`scripts/forensic-scan.sh`: SHA-256
inventory, entropy profiling, secret patterns, network indicators, full
git-history object scan, capability analysis) was run over all **259 files**:

- **Composite risk 65/100 (HIGH)** — read the full report:
  [docs/reports/forensic-v2-2026-11-29.md](docs/reports/forensic-v2-2026-11-29.md)
  + [inventory CSV](docs/reports/forensic-v2-inventory.csv).
- Headline findings: demo credentials (`thadd`/`thadd`, LightDM autologin)
  are **source-confirmed defaults you must change** (`passwd` / `thadd-passwd`);
  a Jupyter demo token and lab target IPs (10.10.10.5) live in the web shell;
  high-entropy hits are images/video, not packed binaries.
- `security/thadd-scan --quick`: 1 medium, 1 low on the scan host.
  DFIR engine self-tests: **45/45 passed**.

### 🎁 Surprise
First boot lands on the **Golden Gate wallpaper** with the Dynamic Island
alive, and two new power shortcuts: **`⌘⇧G` Game Mode** and **`⌘⇧S` Stage
Manager**. Plus: every part of the OS now agrees it is **2.0 "Nebula
Prime"** — shell, server, cloud image and ISO finally report one identity.

---

## Download & boot (single ISO)

1. Download **the one ISO** + its `.sha256` from
   [Releases](https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-/releases).
2. Verify: `sha256sum -c THADD-OS-2.0-nebula-prime-amd64.iso.sha256`
3. Boot it (VirtualBox, EFI):

```bash
VBoxManage createvm --name "THADD OS" --ostype Debian_64 --register
VBoxManage modifyvm  "THADD OS" --memory 4096 --cpus 2 --vram 128 --graphicscontroller vmsvga --firmware efi
VBoxManage createhd    --filename "$HOME/THADD-OS/disk.vdi" --size 40960
VBoxManage storagectl  "THADD OS" --name SATA --add sata --controller IntelAhci --portcount 2
VBoxManage storageattach "THADD OS" --storagectl SATA --port 0 --device 0 --type hdd --medium "$HOME/THADD-OS/disk.vdi"
VBoxManage storageattach "THADD OS" --storagectl SATA --port 1 --device 0 --type dvddrive --medium "THADD-OS-2.0-nebula-prime-amd64.iso"
VBoxManage startvm "THADD OS"
```

**First login:** user `thadd`, password `thadd` — then immediately run
`passwd` (or `thadd-passwd`). Autologin bypasses the prompt; a live session
forgets password changes on reboot unless you set up persistence.
sshd ships **disabled**: `thadd-ssh on` when you want it.

## Command-line quick reference

| Command | What it does |
|---|---|
| `thadd` | Control centre (doctor, security, status, scan, dfir, ai, toolbox) |
| `qoder "free up 5 GB in /var"` | QODER, main AI controller — one-shot task |
| `qoder` / `thadd-ai chat` | Interactive AI session (JARVIS alias included) |
| `qoder qoder` · `thadd-ai doctor` | Controller/provider report · environment report |
| `thadd-ai selftest` | Offline proof the AI + its 35 tools work |
| `thadd-scan` | Forensic posture scan of the running system |
| `thadd dfir <image>` | DFIR triage: partitions, FAT/NTFS/ext4/HFS/APFS, registry |
| `rea <file>` | Reverse-engineer an artefact (binaries, Electron, .NET, sites) |
| `scripts/forensic-scan.sh . out/` | The full repo forensic scan (report + inventory) |

## Build the ISO yourself

```bash
sudo ./iso/build.sh        # live-build → dist/THADD-OS-2.0-nebula-prime-amd64.iso
bash iso/verify.sh dist/THADD-OS-2.0-nebula-prime-amd64.iso
```

The build refuses to publish an image that fails verification, and refuses
to exceed the single-ISO budget rather than splitting it. CI:
`.github/workflows/iso-build.yml` (tag a release with `v*` to publish the
single ISO asset).

## Verification (what was actually run)

| Check | Result |
|---|---|
| `scripts/forensic-scan.sh` (259 files) | ✅ report + inventory committed |
| `security/thadd-scan --quick --summary` | ✅ 1 medium, 1 low (scan host) |
| `thadd/forensics/tests/test_triage.py` | ✅ 45/45 |
| `python3 -m thadd.server.ai.cli selftest` | ✅ 13/13 |
| `python3 ai/test_ai.py` | ✅ 8/8 |
| `tools/syntax-check.sh` (23 shell modules) | ✅ |
| `node tools/tests/smoke.mjs` (jsdom boot, 63 apps) | ✅ all launch |
| `node tools/tests/deep.mjs` (190 terminal commands) | ⚠️ sweep passes; 2 JARVIS mock-stream assertions fail **identically on the pre-v2 tree** (pre-existing, not a v2 regression) |
| `iso/tests/test_build_sh.py` | ✅ 89/89 |
| `iso/tests/test_release_publish.py` | ✅ 5/5 (single-ISO contract) |
| Real VM boot of the v2 ISO | ⏳ outstanding — see docs/VM-TESTING.md |

## Architecture

| Component | Where | Role |
|---|---|---|
| Debian live ISO | `iso/` | live-build, hybrid BIOS/UEFI, zstd squashfs, single-file budget gate |
| WacOS Fusion shell | `desktop/` | Liquid Glass desktop, 63 apps, Dynamic Island, Stage Manager, Hot Corners |
| QODER + agent | `thadd/server/ai/` (`qoder.py`, `agent.py`, `tools.py`, `groq.py`, `local.py`) | Main AI controller, 35 tools, provider routing, autonomy policy, audit log |
| OS services | `thadd/server/` | HTTP/WebSocket/RPC APIs on localhost, settings, snapshots |
| DFIR engine | `thadd/forensics/` | Partition/filesystem/registry readers + triage (45 tests) |
| Scanner | `security/thadd-scan`, `scripts/forensic-scan.sh` | Live posture scan + repo forensic scan |
| Reverse engineering | `reverse-engineering/rea` | Artefact identification, unpacking, reporting |
| Cloud workstation | `Dockerfile`, `cloud/` | Browser/RDP workstation image (shares host kernel; not an ISO boot test) |

## Licensing & credits

THADD OS is built on Debian 12 and many open-source components (see the
third-party notices in the image). The WacOS Fusion layer is an original
re-implementation of desktop *concepts* popularised by
[WacOS](https://github.com/renzyxx/WacOS); WacOS is source-available
(non-commercial, no reuse without permission), so no WacOS code, assets or
name branding are included — only gratitude for the inspiration.
