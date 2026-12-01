# THADD OS desktop ISO - verification report

- run: [46543319386](https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-/actions/runs/46543319386)
- commit: `8d63833781245eb960c42edbb59784d64244b835`
- verify step: **success**
- full log: artifact `THADD-OS-desktop-verify-log` (30 days) and `dist/verify.log`

`iso/verify.sh` read the built ISO back: boot records, ISO layout, and the contents
of the shipped squashfs (identity, desktop profile, session, assistant, scanner, toolchain).

```

── artefact ──
  workspace: /tmp/thadd-verify.J0brhf
  disk: /dev/mapper/cow-root 145G 56G 89G 39% /
  /home/runner/work/THADD-OS---THE-REVERSE-ENGINEERED-OS-/THADD-OS---THE-REVERSE-ENGINEERED-OS-/dist/THADD-OS-2026.12.01-nebula-prime-amd64.iso
  1506 MiB  ·  0003422ef55aa214b8a4f0b1881df7a4…
  ✓ PASS size is a plausible full desktop image (1506 MiB)
  ✓ PASS single-ISO budget met (1506 MiB ≤ 2000 MiB — one file, fits GitHub's 2 GiB release-asset cap)
  ✓ PASS sha256 sidecar verifies

── boot records (hybrid BIOS + UEFI) ──
  ✓ PASS ISO 9660 filesystem (file: ISO 9660 CD-ROM filesystem data (DOS/MBR boot sector) 'THAD)
  ✓ PASS MBR/El Torito boot sector present (BIOS boot)
  ✓ PASS El Torito boot catalog readable
  ✓ PASS BIOS boot image referenced
  ✓ PASS EFI boot image referenced (UEFI boot)

── image layout ──
  554 file(s) listed on the ISO
  ✓ PASS live/vmlinuz present (8247232 bytes)
  ✓ PASS live/initrd.img present (60674434 bytes)
  ✓ PASS isolinux/isolinux.bin present (legacy BIOS boot)
  ✓ PASS isolinux/isolinux.cfg present (BIOS boot menu)
  ✓ PASS UEFI boot image present: /boot/grub/efi.img (917504 bytes)

── boot menus (what the firmware actually offers) ──
  menu source(s): isolinux/isolinux.cfg isolinux/menu.cfg isolinux/live.cfg isolinux/stdmenu.cfg
  ✓ PASS 3 BIOS boot entr(ies) defined: mainmenu live-amd64 live-amd64-failsafe 
  ✓ PASS default entry: default vesamenu.c32
  ✓ PASS the live parameters are on the menu (boot=live)
  ✓ PASS menu references vmlinuz: /live/vmlinuz
  ✓ PASS menu references initrd: 	initrd
/live/initrd.img
  ✓ PASS the UEFI/GRUB menu carries the live parameters too

── ship contents (deeper look inside the squashfs) ──
  ✓ PASS live/filesystem.squashfs present and extractable (1.4G)
  ✓ PASS squashfs inventory: 212789 entries
  ✓ PASS THADD identity  (etc/os-release)
  ✓ PASS LSB identity  (etc/lsb-release)
  ✓ PASS build fingerprint  (etc/thadd/build-info)
  ✓ PASS desktop profile  (etc/skel/.config/xfce4/xfconf/xfce-perchannel-xml/xfce4-panel.xml)
  ✓ PASS window session  (usr/bin/xfce4-session)
  ✓ PASS desktop shell  (usr/bin/xfdesktop)
  ✓ PASS window manager  (usr/bin/xfwm4)
  ✓ PASS compositor  (usr/bin/picom)
  ✓ PASS display manager  (usr/sbin/lightdm)
  ✓ PASS THADD control centre  (usr/local/bin/thadd)
  ✓ PASS THADD toolbox (on-demand sets)  (usr/local/bin/thadd-toolbox)
  ✓ PASS optional set lists in the image  (usr/share/thadd/packages/optional-security.txt)
  ✓ PASS THADD AI assistant  (usr/local/bin/thadd-ai)
  ✓ PASS forensic scanner  (usr/local/bin/thadd-scan)
  ✓ PASS in-image self-test  (usr/local/bin/thadd-desktop-selftest)
  ✓ PASS THADD session (the desktop the user lands in)  (usr/local/bin/thadd-shell-session)
  ✓ PASS desktop shell entry  (opt/thadd/desktop/index.html)
  ✓ PASS AI agent loop  (opt/thadd/app/thadd/server/ai/agent.py)
  ✓ PASS AI tool registry  (opt/thadd/app/thadd/server/ai/tools.py)
  ✓ PASS DFIR triage engine  (opt/thadd/app/thadd/forensics/triage.py)
  ✓ PASS THADD Scan engine  (opt/thadd/security/thadd-scan)
  ✓ PASS tolerant package installer  (opt/thadd/tools/bin/thadd-apt-safe)
  ✓ PASS Firefox browser  (usr/share/applications/firefox-esr.desktop)
  ! WARN Chromium binary missing (usr/bin/chromium)
  ✓ PASS REA reverse-engineering  (usr/local/bin/rea)
  ✓ PASS REA implementation (as staged)  (opt/thadd/reverse-engineering/rea)
  ✓ PASS os-release brands the system THADD OS
  ✓ PASS ID=thadd
  ✓ PASS in-image self-test: 49 passed · 0 failed · 8 warned

── the login banner vs the image ──
  ✓ PASS the banner advertises rea, and it is in the image
  ✓ PASS the banner advertises thadd, and it is in the image
  ✓ PASS the banner advertises thadd-ai, and it is in the image
  ✓ PASS the banner advertises thadd-scan, and it is in the image
  ✓ PASS the banner advertises thadd-ssh, and it is in the image
  ✓ PASS the banner advertises thadd-toolbox, and it is in the image

── the image's own commands are real programs, not placeholders ──
  ✓ PASS the control centre delegates to the forensic scanner
  ✓ PASS the control centre carries the doctor it advertises
  ✓ PASS the toolbox replays the shipped set lists
  ✓ PASS the assistant wrapper runs the real assistant
  ✓ PASS the assistant entry point runs the real assistant
  ✓ PASS rea knows the container formats it unpacks
  ✓ PASS no command shipped in this image is a placeholder

── documentation shipped with the image ──
  ✓ PASS documentation: SECURITY.md  (usr/share/doc/thadd/SECURITY.md)
  ✓ PASS documentation: QUICKSTART.md  (usr/share/doc/thadd/QUICKSTART.md)
  ✓ PASS documentation: AI.md  (usr/share/doc/thadd/AI.md)
  ✓ PASS documentation: FORENSIC_SCAN.md  (usr/share/doc/thadd/FORENSIC_SCAN.md)
  ✓ PASS documentation: REA.md  (usr/share/doc/thadd/REA.md)

── optional package sets (what the tolerant installer did) ──
  ✓ PASS installer ran 7 optional set(s) — 1 installed in image, 6 on-demand (thadd-toolbox)
  ✓ PASS thadd-apt-safe: 10 resolvable / 10 requested
  ✓ PASS at least one set installed in a single batch (1 of 1)
  ! WARN third-party: ==============================
  ! WARN third-party: powershell=on-demand
  ! WARN third-party: metasploit=on-demand
  ! WARN third-party: code=on-demand
  ! WARN third-party: microsoft-edge-stable=on-demand
  ! WARN third-party: google-chrome-stable=on-demand
  ! WARN third-party: brave-browser=on-demand
  ! WARN third-party: radare2=not-packaged (not in Debian, not installed)

── toolkit the user was promised ──
  ! WARN Metasploit (msfconsole/msfvenom) missing (looked in: usr/bin/msfconsole usr/bin/msfvenom)
  ! WARN impacket-scripts missing (looked in: usr/bin/impacket-scripts usr/share/impacket)
  ! WARN CrackMapExec missing (looked in: usr/bin/crackmapexec usr/bin/cme)
  ! WARN bettercap missing (looked in: usr/bin/bettercap)
  ! WARN mitmproxy missing (looked in: usr/bin/mitmproxy usr/bin/mitmweb)
  ! WARN Wireshark/tshark missing (usr/bin/tshark)
  ! WARN radare2 / rizin missing (looked in: usr/bin/radare2 usr/bin/r2 usr/bin/rizin)
  ! WARN John the Ripper missing (looked in: usr/bin/john usr/sbin/john)
  ! WARN nikto missing (usr/bin/nikto)
  ! WARN whatweb missing (usr/bin/whatweb)
  ! WARN dirb missing (usr/bin/dirb)
  ! WARN Ghidra missing (usr/bin/ghidra)
  ! WARN hashcat missing (usr/bin/hashcat)
  ! WARN sqlmap missing (usr/bin/sqlmap)
  ! WARN wfuzz missing (usr/bin/wfuzz)
  ! WARN binwalk missing (usr/bin/binwalk)
  ! WARN sleuthkit (fls) missing (usr/bin/fls)
  ! WARN hydra missing (usr/bin/hydra)
  ! WARN aircrack-ng missing (usr/bin/aircrack-ng)
  ! WARN gobuster missing (usr/bin/gobuster)
  ! WARN gdb missing (usr/bin/gdb)
  ! WARN strace missing (usr/bin/strace)
  ! WARN tcpdump missing (usr/bin/tcpdump)
  ! WARN gcc (C toolchain) missing (usr/bin/gcc)
  ✓ PASS node  (usr/bin/node)
  ! WARN ffmpeg missing (usr/bin/ffmpeg)
  ! WARN nmap (security suite) missing (usr/bin/nmap)
  ✓ PASS git  (usr/bin/git)
  ✓ PASS python3  (usr/bin/python3)
  ! WARN PowerShell 7 missing (looked in: opt/microsoft/powershell/7/pwsh usr/bin/pwsh)
  ! WARN VS Code missing (looked in: usr/bin/code usr/share/code/code)
  ! WARN Google Chrome missing (looked in: opt/google/chrome/chrome)
  ! WARN Microsoft Edge missing (looked in: opt/microsoft/msedge/msedge)
  ! WARN Brave missing (looked in: usr/bin/brave-browser opt/brave.com/brave/brave-browser)
  ! WARN Epiphany browser missing (usr/bin/epiphany)
  ! WARN qutebrowser missing (usr/bin/qutebrowser)
  ! WARN Falkon browser missing (usr/bin/falkon)
  ! WARN w3m (text browser) missing (usr/bin/w3m)
  ! WARN lynx (text browser) missing (usr/bin/lynx)
  ! WARN Tor Browser launcher missing (usr/bin/torbrowser-launcher)
  ✓ PASS Firefox ESR  (usr/share/applications/firefox-esr.desktop)

── kernel + initramfs ──
  ✓ PASS kernel present: boot/firmware/vmlinuz-6.1.0-57-amd64
  ✓ PASS initramfs present: boot/firmware/initrd.img-6.1.0-57-amd64

═══ verification: 0 failure(s), 46 warning(s) ═══
  RESULT: SHIPPABLE
```
