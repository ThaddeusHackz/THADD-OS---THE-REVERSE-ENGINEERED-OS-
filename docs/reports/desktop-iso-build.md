# THADD OS desktop ISO - live-build report

- run: [46296120940](https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-/actions/runs/46296120940)
- commit: `91f52d768451a5bc2dceae632ac0d5257a26abe0`
- result: **failed**
- build step: `failure`  ·  verify step: ``

```
== ls dist ==
total 32
drwxr-xr-x  2 runner runner  4096 Nov 29 18:35 .
drwxr-xr-x 19 runner runner  4096 Nov 29 18:35 ..
-rw-r--r--  1 runner runner 24336 Nov 29 18:36 desktop-build-trace.log
== ls iso ==
total 80
drwxr-xr-x  5 runner runner  4096 Nov 29 18:35 .
drwxr-xr-x 19 runner runner  4096 Nov 29 18:35 ..
drwxr-xr-x  2 runner runner  4096 Nov 29 18:35 auto
-rwxr-xr-x  1 runner runner 25017 Nov 29 18:35 build.sh
drwxr-xr-x  6 runner runner  4096 Nov 29 18:36 config
drwxr-xr-x  2 runner runner  4096 Nov 29 18:35 tests
-rwxr-xr-x  1 runner runner 28502 Nov 29 18:35 verify.sh
-rw-r--r--  1 runner runner    79 Nov 29 18:35 version.env

== verification (iso/verify.sh) ==
(no verify log written)

== what the image ended up containing (if it got that far) ==

== iso/config/common ==
(missing)
== iso/config/bootstrap ==
(missing)
== iso/config/chroot ==
(missing)
== iso/config/binary ==
(missing)
== iso/config/source ==
LB_SOURCE="false"
== did iso/auto/config run? ==
312:+ [[ -f auto/config ]]
313:+ chmod +x auto/config
334:+ ./auto/config
335:+ echo '  --- iso/auto/config output (last 60 lines) ---'
336:  --- iso/auto/config output (last 60 lines) ---
340:+ die 'iso/auto/config failed (output above)'
341:+ printf '%s  ✗ %s%s\n' '[38;5;203m' 'iso/auto/config failed (output above)' '[0m'
342:[38;5;203m  ✗ iso/auto/config failed (output above)[0m
== what the staged lists ask for ==
   68 iso/config/package-lists/00-core.list.chroot
   88 iso/config/package-lists/10-desktop.list.chroot
   25 iso/config/packages/optional-browsers.txt
   67 iso/config/packages/optional-desktop.txt
  205 iso/config/packages/optional-dev.txt
  102 iso/config/packages/optional-extras.txt
   21 iso/config/packages/optional-firmware.txt
  180 iso/config/packages/optional-forensics.txt
  168 iso/config/packages/optional-security.txt
  924 total
iso/config/package-lists/00-core.list.chroot:68:firmware-linux-free
iso/config/packages/optional-firmware.txt:12:firmware-linux-free
iso/config/packages/optional-firmware.txt:13:firmware-linux-nonfree
iso/config/packages/optional-firmware.txt:14:firmware-misc-nonfree
iso/config/packages/optional-firmware.txt:15:firmware-realtek
iso/config/packages/optional-firmware.txt:16:firmware-iwlwifi
iso/config/packages/optional-firmware.txt:17:firmware-atheros
iso/config/packages/optional-firmware.txt:18:firmware-brcm80211
iso/config/packages/optional-firmware.txt:19:firmware-amd-graphics

===== dist/desktop-build-trace.log (first 40 lines) =====
container: Debian GNU/Linux 12 (bookworm) / debian_version=12.15
debconf: delaying package configuration, since apt-utils is not installed
live-build: 20230502
live-build package: live-build	1:20230502
in-build verification: 1 (1 = the next step verifies instead)
+ set -Eeuo pipefail
+++ dirname ./iso/build.sh
++ cd ./iso/..
++ pwd
+ REPO_ROOT=/work
+ ISO_DIR=/work/iso
+ DIST_DIR=/work/dist
+ PROFILE=desktop
++ date -u +%Y.%m.%d
+ VERSION=2026.11.29
++ sed -n 's/^THADD_CODENAME=//p' /work/iso/version.env
+ CODENAME=nebula-prime
+ CODENAME=nebula-prime
+ C_RESET='[0m'
+ C_DIM='[2m'
+ C_ACC='[38;5;39m'
+ C_OK='[38;5;42m'
+ C_WARN='[38;5;214m'
+ C_ERR='[38;5;203m'
+ [[ 0 -gt 0 ]]
++ id -u
+ [[ 0 == \0 ]]
++ uname -m
+ [[ x86_64 == \x\8\6\_\6\4 ]]
+ [[ 0 != \1 ]]
+ missing=()
+ for t in lb debootstrap xorriso mksquashfs rsync
+ command -v lb
+ for t in lb debootstrap xorriso mksquashfs rsync
+ command -v debootstrap
+ for t in lb debootstrap xorriso mksquashfs rsync
+ command -v xorriso
+ for t in lb debootstrap xorriso mksquashfs rsync
+ command -v mksquashfs
+ for t in lb debootstrap xorriso mksquashfs rsync

===== dist/desktop-build-trace.log (last 120 lines) =====
+ [[ -e /work/iso/config/includes.chroot/opt/thadd/desktop/bundle/thadd-shell.js ]]
+ ok 'overlay: /opt/thadd/desktop/bundle/thadd-shell.js'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'overlay: /opt/thadd/desktop/bundle/thadd-shell.js'
+ check_overlay opt/thadd/ai/thadd-ai.py 'the AI assistant'
+ [[ -e /work/iso/config/includes.chroot/opt/thadd/ai/thadd-ai.py ]]
+ ok 'overlay: /opt/thadd/ai/thadd-ai.py'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'overlay: /opt/thadd/ai/thadd-ai.py'
+ check_overlay opt/thadd/security/thadd-scan 'the security suite'
+ [[ -e /work/iso/config/includes.chroot/opt/thadd/security/thadd-scan ]]
+ ok 'overlay: /opt/thadd/security/thadd-scan'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'overlay: /opt/thadd/security/thadd-scan'
+ check_overlay usr/share/doc/thadd/SECURITY.md 'the security baseline docs'
+ [[ -e /work/iso/config/includes.chroot/usr/share/doc/thadd/SECURITY.md ]]
+ ok 'overlay: /usr/share/doc/thadd/SECURITY.md'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'overlay: /usr/share/doc/thadd/SECURITY.md'
+ check_overlay usr/share/doc/thadd/QUICKSTART.md 'the quick start docs'
+ [[ -e /work/iso/config/includes.chroot/usr/share/doc/thadd/QUICKSTART.md ]]
+ ok 'overlay: /usr/share/doc/thadd/QUICKSTART.md'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'overlay: /usr/share/doc/thadd/QUICKSTART.md'
+ check_overlay opt/thadd/desktop/thadd-desktop-selftest 'the desktop self-test'
+ [[ -e /work/iso/config/includes.chroot/opt/thadd/desktop/thadd-desktop-selftest ]]
+ ok 'overlay: /opt/thadd/desktop/thadd-desktop-selftest'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'overlay: /opt/thadd/desktop/thadd-desktop-selftest'
+ check_overlay usr/local/bin/thadd-ai 'the AI assistant launcher'
+ [[ -e /work/iso/config/includes.chroot/usr/local/bin/thadd-ai ]]
+ ok 'overlay: /usr/local/bin/thadd-ai'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'overlay: /usr/local/bin/thadd-ai'
+ check_overlay usr/local/bin/thadd-scan 'the forensic scanner launcher'
+ [[ -e /work/iso/config/includes.chroot/usr/local/bin/thadd-scan ]]
+ ok 'overlay: /usr/local/bin/thadd-scan'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'overlay: /usr/local/bin/thadd-scan'
+ check_overlay opt/thadd/app/thadd/server/ai/cli.py 'the agent CLI'
+ [[ -e /work/iso/config/includes.chroot/opt/thadd/app/thadd/server/ai/cli.py ]]
+ ok 'overlay: /opt/thadd/app/thadd/server/ai/cli.py'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'overlay: /opt/thadd/app/thadd/server/ai/cli.py'
+ check_overlay opt/thadd/app/thadd/server/ai/agent.py 'the agent loop'
+ [[ -e /work/iso/config/includes.chroot/opt/thadd/app/thadd/server/ai/agent.py ]]
+ ok 'overlay: /opt/thadd/app/thadd/server/ai/agent.py'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'overlay: /opt/thadd/app/thadd/server/ai/agent.py'
+ check_overlay opt/thadd/app/thadd/server/ai/tools.py 'the agent tool registry'
+ [[ -e /work/iso/config/includes.chroot/opt/thadd/app/thadd/server/ai/tools.py ]]
+ ok 'overlay: /opt/thadd/app/thadd/server/ai/tools.py'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'overlay: /opt/thadd/app/thadd/server/ai/tools.py'
+ check_overlay opt/thadd/app/thadd/forensics/triage.py 'the DFIR engine'
+ [[ -e /work/iso/config/includes.chroot/opt/thadd/app/thadd/forensics/triage.py ]]
+ ok 'overlay: /opt/thadd/app/thadd/forensics/triage.py'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'overlay: /opt/thadd/app/thadd/forensics/triage.py'
+ for doubled in etc/skel/skel usr/local/local opt/thadd/tools/tools opt/thadd/ai/ai opt/thadd/desktop/desktop opt/thadd/app/thadd/thadd
+ [[ -e /work/iso/config/includes.chroot/etc/skel/skel ]]
+ for doubled in etc/skel/skel usr/local/local opt/thadd/tools/tools opt/thadd/ai/ai opt/thadd/desktop/desktop opt/thadd/app/thadd/thadd
+ [[ -e /work/iso/config/includes.chroot/usr/local/local ]]
+ for doubled in etc/skel/skel usr/local/local opt/thadd/tools/tools opt/thadd/ai/ai opt/thadd/desktop/desktop opt/thadd/app/thadd/thadd
+ [[ -e /work/iso/config/includes.chroot/opt/thadd/tools/tools ]]
+ for doubled in etc/skel/skel usr/local/local opt/thadd/tools/tools opt/thadd/ai/ai opt/thadd/desktop/desktop opt/thadd/app/thadd/thadd
+ [[ -e /work/iso/config/includes.chroot/opt/thadd/ai/ai ]]
+ for doubled in etc/skel/skel usr/local/local opt/thadd/tools/tools opt/thadd/ai/ai opt/thadd/desktop/desktop opt/thadd/app/thadd/thadd
+ [[ -e /work/iso/config/includes.chroot/opt/thadd/desktop/desktop ]]
+ for doubled in etc/skel/skel usr/local/local opt/thadd/tools/tools opt/thadd/ai/ai opt/thadd/desktop/desktop opt/thadd/app/thadd/thadd
+ [[ -e /work/iso/config/includes.chroot/opt/thadd/app/thadd/thadd ]]
+ ok 'overlay layout is correct (no nested copies)'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'overlay layout is correct (no nested copies)'
+ mkdir -p /work/iso/config/includes.chroot/opt/thadd/iso-packages
+ cp -f /work/iso/config/packages/optional-browsers.txt /work/iso/config/packages/optional-desktop.txt /work/iso/config/packages/optional-dev.txt /work/iso/config/packages/optional-extras.txt /work/iso/config/packages/optional-firmware.txt /work/iso/config/packages/optional-forensics.txt /work/iso/config/packages/optional-security.txt /work/iso/config/includes.chroot/opt/thadd/iso-packages/
++ ls -1 /work/iso/config/includes.chroot/opt/thadd/iso-packages
++ wc -l
+ ok 'package sets -> /opt/thadd/iso-packages (7 lists)'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'package sets -> /opt/thadd/iso-packages (7 lists)'
+ [[ desktop == \m\i\n\i\m\a\l ]]
[38;5;42m  ✓[0m package sets -> /opt/thadd/iso-packages (7 lists)
+ [[ -d /work/iso/config/includes.chroot/opt/thadd/desktop/skel ]]
+ mkdir -p /work/iso/config/includes.chroot/etc/thadd
+ echo THADD_OS_VERSION=2026.11.29
+ echo THADD_OS_CODENAME=nebula-prime
+ echo THADD_OS_PROFILE=desktop
++ git -C /work rev-parse HEAD
++ echo unknown
+ echo THADD_OS_COMMIT=unknown
++ date -u +%Y-%m-%dT%H:%M:%SZ
+ echo THADD_OS_BUILT=2026-11-29T18:36:04Z
+ cd /work/iso
+ export THADD_PROFILE=desktop THADD_VERSION=2026.11.29
+ THADD_PROFILE=desktop
+ THADD_VERSION=2026.11.29
+ find /work/iso/config/hooks -name '*.hook.chroot' -exec chmod 0755 '{}' +
[38;5;39m[thadd-iso][0m lb config
+ log 'lb config'
+ printf '%s[thadd-iso]%s %s\n' '[38;5;39m' '[0m' 'lb config'
+ rm -rf config/binary config/chroot config/bootstrap config/common
+ [[ -f auto/config ]]
+ chmod +x auto/config
+ export LB_DISTRIBUTION=bookworm
+ LB_DISTRIBUTION=bookworm
+ export LB_PARENT_DISTRIBUTION=bookworm
+ LB_PARENT_DISTRIBUTION=bookworm
+ export LB_ARCHITECTURE=amd64
+ LB_ARCHITECTURE=amd64
+ export 'LB_ARCHIVE_AREAS=main contrib non-free non-free-firmware'
+ LB_ARCHIVE_AREAS='main contrib non-free non-free-firmware'
+ export 'LB_PARENT_ARCHIVE_AREAS=main contrib non-free non-free-firmware'
+ LB_PARENT_ARCHIVE_AREAS='main contrib non-free non-free-firmware'
+ export LB_MIRROR_CHROOT=http://deb.debian.org/debian/
+ LB_MIRROR_CHROOT=http://deb.debian.org/debian/
+ export LB_MIRROR_CHROOT_SECURITY=http://security.debian.org/debian-security/
+ LB_MIRROR_CHROOT_SECURITY=http://security.debian.org/debian-security/
+ export LB_MIRROR_BINARY=http://deb.debian.org/debian/
+ LB_MIRROR_BINARY=http://deb.debian.org/debian/
+ export LB_MIRROR_BINARY_SECURITY=http://security.debian.org/debian-security/
+ LB_MIRROR_BINARY_SECURITY=http://security.debian.org/debian-security/
+ export LB_MIRROR_BOOTSTRAP=http://deb.debian.org/debian/
+ LB_MIRROR_BOOTSTRAP=http://deb.debian.org/debian/
+ ./auto/config
+ echo '  --- iso/auto/config output (last 60 lines) ---'
  --- iso/auto/config output (last 60 lines) ---
+ tail -n 60 /tmp/thadd-autoconfig.log
[2026-11-29 18:36:04] lb config noauto --mode debian --distribution bookworm --parent-distribution bookworm --architecture amd64 --linux-flavours amd64 --archive-areas main contrib non-free non-free-firmware --parent-archive-areas main contrib non-free non-free-firmware --mirror-bootstrap http://deb.debian.org/debian/ --mirror-chroot http://deb.debian.org/debian/ --mirror-chroot-security http://security.debian.org/debian-security/ --mirror-binary http://deb.debian.org/debian/ --mirror-binary-security http://security.debian.org/debian-security/ --binary-image iso-hybrid --debian-installer none --memtest none --initramfs live-boot --apt-recommends false --apt-indices false --apt-options --yes --no-install-recommends -o Acquire::Retries=5 --debootstrap-options --variant=minbase --include=ca-certificates,apt-transport-https,gnupg --firmware-chroot true --compression zstd --chroot-squashfs-compression-type zstd --chroot-squashfs-compression-level 19 --checksums sha256 --bootappend-live boot=live components quiet noswap username=thadd user-fullname=THADD hostname=thadd-os locales=en_US.UTF-8 keyboard-layouts=us timezone=UTC persistence persistence-label=THADD-PERSISTENCE --bootappend-live-failsafe boot=live components username=thadd hostname=thadd-os locales=en_US.UTF-8 keyboard-layouts=us timezone=UTC nox11 --image-name THADD-OS-2026.11.29 --iso-application THADD OS 2026.11.29 — One OS. Every Capability. --iso-publisher THADD OS Project — https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS- --iso-volume THADD_OS --initsystem systemd --iso-preparer THADD OS build system <noreply@thadd.os> --uefi-secure-boot disable --bootloaders syslinux,grub-efi --zsync false
E: You have specified an invalid value for LB_COMPRESSION (--compression).
+ die 'iso/auto/config failed (output above)'
+ printf '%s  ✗ %s%s\n' '[38;5;203m' 'iso/auto/config failed (output above)' '[0m'
[38;5;203m  ✗ iso/auto/config failed (output above)[0m
+ exit 1

===== suites and mirrors the build actually contacted =====
```
