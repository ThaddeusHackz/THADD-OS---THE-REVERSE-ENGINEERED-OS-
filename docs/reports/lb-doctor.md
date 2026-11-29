# live-build doctor

- run: [46295853316](https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-/actions/runs/46295853316)
- commit: `5719e497bfb40f020a370799dc7898d640c3e48d`

```
Unable to find image 'debian:bookworm' locally
bookworm: Pulling from library/debian
1e6e7ca511b9: Pulling fs layer
1e6e7ca511b9: Download complete
a7a804e60b84: Download complete
1e6e7ca511b9: Pull complete
Digest: sha256:1d04200c2ece1d4d75a2a6f8e11ebce7d86a2ae28b34bb2c9cbb3ee9f4953e75
Status: Downloaded newer image for debian:bookworm
live-build: 20230502
===== lb config --help (option names) =====
--apt
--apt-http-proxy
--apt-indices
--apt-options
--apt-pipeline
--apt-recommends
--apt-secure
--apt-source-archives
--aptitude-options
--architecture
--archive-areas
--backports
--binary-filesystem
--binary-image
--bootappend-install
--bootappend-live
--bootappend-live-failsafe
--bootloaders
--bootstrap-qemu-arch
--bootstrap-qemu-exclude
--bootstrap-qemu-static
--breakpoints
--build-with-chroot
--cache
--cache-indices
--cache-packages
--cache-stages
--checksums
--chroot-filesystem
--chroot-squashfs-compression-level
--chroot-squashfs-compression-type
--clean
--color
--compression
--conffile
--config
--debconf-frontend
--debconf-priority
--debian-installer
--debian-installer-distribution
--debian-installer-gui
--debian-installer-preseedfile
--debootstrap-options
--debootstrap-script
--debug
--distribution
--distribution-binary
--distribution-chroot
--dm-verity
--dm-verity-fec
--dm-verity-sign
--dump
--firmware-binary
--firmware-chroot
--force
--gzip-options
--hdd-label
--hdd-partition-start
--hdd-size
--help
--ignore-system-defaults
--image-name
--initramfs
--initramfs-compression
--initsystem
--interactive
--iso-application
--iso-preparer
--iso-publisher
--iso-volume
--jffs2-eraseblock
--keyring-packages
--linux-flavours
--linux-packages
--loadlin
--memtest
--mirror-binary
--mirror-binary-security
--mirror-bootstrap
--mirror-chroot
--mirror-chroot-security
--mirror-debian-installer
--mode
--net-root-path
--net-tarball
--no-color
--onie
--onie-kernel-cmdline
--parent-archive-areas
--parent-debian-installer-distribution
--parent-distribution
--parent-distribution-binary
--parent-distribution-chroot
--parent-mirror-binary
--parent-mirror-binary-security
--parent-mirror-bootstrap
--parent-mirror-chroot
--parent-mirror-chroot-security
--parent-mirror-debian-installer
--quiet
--security
--source
--source-images
--swap-file-path
--swap-file-size
--system
--uefi-secure-boot
--updates
--usage
--utc-time
--validate
--verbose
--version
--win32-loader
--zsync
===== ./auto/config =====
auto/config exit code: 1
[2026-11-29 18:33:09] lb config noauto --mode debian --distribution bookworm --parent-distribution bookworm --architecture amd64 --linux-flavours amd64 --archive-areas main contrib non-free non-free-firmware --parent-archive-areas main contrib non-free non-free-firmware --mirror-bootstrap http://deb.debian.org/debian/ --mirror-chroot http://deb.debian.org/debian/ --mirror-chroot-security http://security.debian.org/debian-security/ --mirror-binary http://deb.debian.org/debian/ --mirror-binary-security http://security.debian.org/debian-security/ --binary-image iso-hybrid --debian-installer none --memtest none --initramfs live-boot --apt-recommends false --apt-indices false --apt-options --yes --no-install-recommends -o Acquire::Retries=5 --debootstrap-options --variant=minbase --include=ca-certificates,apt-transport-https,gnupg --firmware-chroot true --compression zstd --chroot-squashfs-compression-type zstd --chroot-squashfs-compression-options -Xcompression-level 19 -b 1048576 --checksums sha256 --bootappend-live boot=live components quiet noswap username=thadd user-fullname=THADD hostname=thadd-os locales=en_US.UTF-8 keyboard-layouts=us timezone=UTC persistence persistence-label=THADD-PERSISTENCE --bootappend-live-failsafe boot=live components username=thadd hostname=thadd-os locales=en_US.UTF-8 keyboard-layouts=us timezone=UTC nox11 --image-name THADD-OS-2026.11.29 --iso-application THADD OS 2026.11.29 — One OS. Every Capability. --iso-publisher THADD OS Project — https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS- --iso-volume THADD_OS --initsystem systemd --iso-preparer THADD OS build system <noreply@thadd.os> --uefi-secure-boot disable --bootloaders syslinux,grub-efi --zsync false
lb config: unrecognized option '--chroot-squashfs-compression-options'
lb config: invalid option -- 'X'
E: invalid arguments
===== generated config/common (head) =====
(none)
```
