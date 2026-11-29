# THADD OS desktop ISO - live-build report

- run: [46300737673](https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-/actions/runs/46300737673)
- commit: `9e24dea30fe60c5017d6413b1b1b094bf74d949c`
- result: **failed**
- build step: `failure`  ·  verify step: ``

```
== ls dist ==
total 6091468
drwxr-xr-x  2 runner runner       4096 Nov 29 20:10 .
drwxr-xr-x 19 runner runner       4096 Nov 29 19:25 ..
-rw-r--r--  1 root   root   6236504064 Nov 29 19:25 THADD-OS-2026.11.29-nebula-prime-amd64.iso
-rw-r--r--  1 root   root          109 Nov 29 20:10 THADD-OS-2026.11.29-nebula-prime-amd64.iso.sha256
-rw-r--r--  1 root   root       547652 Nov 29 20:10 build.log
-rw-r--r--  1 runner runner     591956 Nov 29 20:10 desktop-build-trace.log
== ls iso ==
total 79648
drwxr-xr-x 10 runner runner     4096 Nov 29 20:10 .
drwxr-xr-x 19 runner runner     4096 Nov 29 19:25 ..
drwxr-xr-x  2 root   root       4096 Nov 29 20:10 .build
-rw-r--r--  1 root   root      18067 Nov 29 20:09 THADD-OS-2026.11.29-amd64.contents
-rw-r--r--  1 root   root   40587827 Nov 29 19:39 THADD-OS-2026.11.29-amd64.files
-rw-r--r--  1 root   root     109798 Nov 29 19:38 THADD-OS-2026.11.29-amd64.packages
drwxr-xr-x  2 runner runner     4096 Nov 29 19:25 auto
drwxr-xr-x  7 root   root       4096 Nov 29 19:25 binary
-rw-r--r--  1 root   root       1023 Nov 29 20:10 binary.modified_timestamps
-rwxr-xr-x  1 runner runner    25127 Nov 29 19:25 build.sh
drwxr-xr-x  7 root   root       4096 Nov 29 20:09 cache
drwxr-xr-x 17 root   root       4096 Nov 29 20:10 chroot
-rw-r--r--  1 root   root   40587827 Nov 29 19:39 chroot.files
-rw-r--r--  1 root   root      28103 Nov 29 19:28 chroot.packages.install
-rw-r--r--  1 root   root     109798 Nov 29 19:38 chroot.packages.live
drwxr-xr-x 21 runner runner     4096 Nov 29 19:25 config
drwxr-xr-x  3 root   root       4096 Nov 29 19:25 local
drwxr-xr-x  2 runner runner     4096 Nov 29 19:25 tests
-rwxr-xr-x  1 runner runner    28502 Nov 29 19:25 verify.sh

== verification (iso/verify.sh) ==
(no verify log written)

== what the image ended up containing (if it got that far) ==

== iso/config/common ==
LB_CONFIGURATION_VERSION="20230502"
LB_APT="apt"
LB_APT_HTTP_PROXY=""
LB_APT_PIPELINE=""
LB_APT_RECOMMENDS="false"
LB_APT_SECURE="true"
LB_APT_SOURCE_ARCHIVES="true"
LB_CACHE="true"
LB_CACHE_INDICES="false"
LB_CACHE_PACKAGES="true"
LB_CACHE_STAGES="bootstrap"
LB_DEBCONF_FRONTEND="noninteractive"
LB_DEBCONF_PRIORITY="critical"
LB_INITRAMFS="live-boot"
LB_INITRAMFS_COMPRESSION="gzip"
LB_INITSYSTEM="systemd"
LB_MODE="debian"
LB_SYSTEM="live"
LB_IMAGE_NAME="THADD-OS-2026.11.29"
APT_OPTIONS="--yes --no-install-recommends -o Acquire::Retries=5"
APTITUDE_OPTIONS="--assume-yes -o Acquire::Retries=5"
DEBOOTSTRAP_OPTIONS="--variant=minbase --include=ca-certificates,apt-transport-https,gnupg"
DEBOOTSTRAP_SCRIPT=""
GZIP_OPTIONS="-6 --rsyncable"
LB_UTC_TIME="false"
== iso/config/bootstrap ==
LB_ARCHITECTURE="amd64"
LB_DISTRIBUTION="bookworm"
LB_PARENT_DISTRIBUTION="bookworm"
LB_DISTRIBUTION_CHROOT="bookworm"
LB_PARENT_DISTRIBUTION_CHROOT="bookworm"
LB_DISTRIBUTION_BINARY="bookworm"
LB_PARENT_DISTRIBUTION_BINARY="bookworm"
LB_PARENT_DEBIAN_INSTALLER_DISTRIBUTION="bookworm"
LB_ARCHIVE_AREAS="main contrib non-free non-free-firmware"
LB_PARENT_ARCHIVE_AREAS="main contrib non-free non-free-firmware"
LB_PARENT_MIRROR_BOOTSTRAP="http://deb.debian.org/debian/"
LB_PARENT_MIRROR_CHROOT="http://deb.debian.org/debian/"
LB_PARENT_MIRROR_CHROOT_SECURITY="http://security.debian.org/debian-security/"
LB_PARENT_MIRROR_BINARY="http://deb.debian.org/debian/"
LB_PARENT_MIRROR_BINARY_SECURITY="http://security.debian.org/debian-security/"
LB_PARENT_MIRROR_DEBIAN_INSTALLER="http://deb.debian.org/debian/"
LB_MIRROR_BOOTSTRAP="http://deb.debian.org/debian/"
LB_MIRROR_CHROOT="http://deb.debian.org/debian/"
LB_MIRROR_CHROOT_SECURITY="http://security.debian.org/debian-security/"
LB_MIRROR_BINARY="http://deb.debian.org/debian/"
LB_MIRROR_BINARY_SECURITY="http://security.debian.org/debian-security/"
LB_MIRROR_DEBIAN_INSTALLER="http://deb.debian.org/debian/"
LB_BOOTSTRAP_QEMU_ARCHITECTURE=""
LB_BOOTSTRAP_QEMU_EXCLUDE=""
LB_BOOTSTRAP_QEMU_STATIC=""
== iso/config/chroot ==
LB_CHROOT_FILESYSTEM="squashfs"
LB_CHROOT_SQUASHFS_COMPRESSION_LEVEL="19"
LB_CHROOT_SQUASHFS_COMPRESSION_TYPE="zstd"
LB_UNION_FILESYSTEM="overlay"
LB_INTERACTIVE="false"
LB_KEYRING_PACKAGES="debian-archive-keyring"
LB_LINUX_FLAVOURS_WITH_ARCH="amd64"
LB_LINUX_PACKAGES="linux-image"
LB_SECURITY="true"
LB_UPDATES="true"
LB_BACKPORTS="false"
== iso/config/binary ==
LB_IMAGE_TYPE="iso-hybrid"
LB_BINARY_FILESYSTEM="fat32"
LB_APT_INDICES="false"
LB_BOOTAPPEND_LIVE="boot=live components quiet noswap username=thadd user-fullname=THADD hostname=thadd-os locales=en_US.UTF-8 keyboard-layouts=us timezone=UTC persistence persistence-label=THADD-PERSISTENCE"
LB_BOOTAPPEND_INSTALL=""
LB_BOOTAPPEND_LIVE_FAILSAFE="boot=live components username=thadd hostname=thadd-os locales=en_US.UTF-8 keyboard-layouts=us timezone=UTC nox11"
LB_BOOTLOADER_BIOS="syslinux"
LB_BOOTLOADER_EFI="grub-efi"
LB_BOOTLOADERS="syslinux grub-efi"
LB_CHECKSUMS="sha256"
LB_COMPRESSION="none"
LB_DM_VERITY=""
LB_DM_VERITY_FEC_ROOTS=""
LB_DM_VERITY_SIGN=""
LB_ZSYNC="false"
LB_BUILD_WITH_CHROOT="true"
LB_DEBIAN_INSTALLER="none"
LB_DEBIAN_INSTALLER_DISTRIBUTION="bookworm"
LB_DEBIAN_INSTALLER_PRESEEDFILE=""
LB_DEBIAN_INSTALLER_GUI="true"
LB_HDD_LABEL="DEBIAN_LIVE"
LB_HDD_SIZE="auto"
LB_HDD_PARTITION_START=""
LB_ISO_APPLICATION="THADD OS 2026.11.29 — One OS. Every Capability."
LB_ISO_PREPARER="THADD OS build system <noreply@thadd.os>"
LB_ISO_PUBLISHER="THADD OS Project — https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-"
LB_ISO_VOLUME="THADD_OS"
LB_MEMTEST="none"
LB_LOADLIN="false"
LB_NET_TARBALL="true"
LB_ONIE="false"
LB_ONIE_KERNEL_CMDLINE=""
LB_FIRMWARE_BINARY="true"
LB_FIRMWARE_CHROOT="true"
LB_SWAP_FILE_PATH=""
LB_SWAP_FILE_SIZE="512"
LB_UEFI_SECURE_BOOT="disable"
== iso/config/source ==
LB_SOURCE="false"
LB_SOURCE_IMAGES="tar"
== did iso/auto/config run? ==
312:+ [[ -f auto/config ]]
313:+ chmod +x auto/config
334:+ ./auto/config
337:P: Updating config tree for a debian/bookworm/amd64 system
339:+ ok 'iso/auto/config applied (every flag on the lb config command line)'
340:+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'iso/auto/config applied (every flag on the lb config command line)'
342:[38;5;42m  ✓[0m iso/auto/config applied (every flag on the lb config command line)
== what the staged lists ask for ==
   68 iso/config/package-lists/00-core.list.chroot
   88 iso/config/package-lists/10-desktop.list.chroot
    4 iso/config/package-lists/live.list.chroot
   25 iso/config/packages/optional-browsers.txt
   67 iso/config/packages/optional-desktop.txt
  205 iso/config/packages/optional-dev.txt
  102 iso/config/packages/optional-extras.txt
   21 iso/config/packages/optional-firmware.txt
  180 iso/config/packages/optional-forensics.txt
  168 iso/config/packages/optional-security.txt
  928 total
iso/config/package-lists/00-core.list.chroot:68:firmware-linux-free
iso/config/packages/optional-firmware.txt:12:firmware-linux-free
iso/config/packages/optional-firmware.txt:13:firmware-linux-nonfree
iso/config/packages/optional-firmware.txt:14:firmware-misc-nonfree
iso/config/packages/optional-firmware.txt:15:firmware-realtek
iso/config/packages/optional-firmware.txt:16:firmware-iwlwifi
iso/config/packages/optional-firmware.txt:17:firmware-atheros
iso/config/packages/optional-firmware.txt:18:firmware-brcm80211
iso/config/packages/optional-firmware.txt:19:firmware-amd-graphics

===== dist/build.log (first 40 lines) =====
[2026-11-29 19:25:19] lb build 
P: live-build 20230502
P: Building for a debian/bookworm/amd64 system
[2026-11-29 19:25:19] lb bootstrap 
P: Setting up clean exit handler
[2026-11-29 19:25:19] lb bootstrap_cache restore
[2026-11-29 19:25:19] lb bootstrap_debootstrap 
P: Begin bootstrapping system...
P: If the following stage fails, the most likely cause of the problem is with your mirror configuration or a caching proxy.
P: Running debootstrap (download-only)...
I: Retrieving InRelease 
I: Checking Release signature
I: Valid Release signature (key id 4D64FEC119C2029067D6E791F8D2585B8783D481)
I: Retrieving Packages 
I: Validating Packages 
I: Retrieving Packages 
I: Validating Packages 
I: Retrieving Packages 
I: Validating Packages 
I: Retrieving Packages 
I: Validating Packages 
I: Resolving dependencies of required packages...
I: Resolving dependencies of base packages...
I: Checking component main on http://deb.debian.org/debian...
I: Retrieving adduser 3.134
I: Validating adduser 3.134
I: Retrieving apt 2.6.1
I: Validating apt 2.6.1
I: Retrieving apt-transport-https 2.6.1
I: Validating apt-transport-https 2.6.1
I: Retrieving base-files 12.4+deb12u15
I: Validating base-files 12.4+deb12u15
I: Retrieving base-passwd 3.6.1
I: Validating base-passwd 3.6.1
I: Retrieving bash 5.2.15-2+b13
I: Validating bash 5.2.15-2+b13
I: Retrieving bsdutils 1:2.38.1-5+deb12u3
I: Validating bsdutils 1:2.38.1-5+deb12u3
I: Retrieving ca-certificates 20230311+deb12u1
I: Validating ca-certificates 20230311+deb12u1

===== dist/build.log (last 120 lines) =====
After this operation, 53.8 MB disk space will be freed.
(Reading database ... (Reading database ... 5%(Reading database ... 10%(Reading database ... 15%(Reading database ... 20%(Reading database ... 25%(Reading database ... 30%(Reading database ... 35%(Reading database ... 40%(Reading database ... 45%(Reading database ... 50%(Reading database ... 55%(Reading database ... 60%(Reading database ... 65%(Reading database ... 70%(Reading database ... 75%(Reading database ... 80%(Reading database ... 85%(Reading database ... 90%(Reading database ... 95%(Reading database ... 100%(Reading database ... 562907 files and directories currently installed.)
Removing grub-efi-ia32-bin (2.06-13+deb12u2) ...
Removing grub-efi-amd64-bin (2.06-13+deb12u2) ...
Removing grub-common (2.06-13+deb12u2) ...
Removing libefiboot1:amd64 (37-6) ...
Removing libefivar1:amd64 (37-6) ...
Removing mtools (4.0.33-1+really4.0.32-1) ...
Processing triggers for man-db (2.11.2-2) ...
Processing triggers for install-info (6.8-6+b1) ...
Processing triggers for libc-bin (2.36-9+deb12u14) ...
(Reading database ... (Reading database ... 5%(Reading database ... 10%(Reading database ... 15%(Reading database ... 20%(Reading database ... 25%(Reading database ... 30%(Reading database ... 35%(Reading database ... 40%(Reading database ... 45%(Reading database ... 50%(Reading database ... 55%(Reading database ... 60%(Reading database ... 65%(Reading database ... 70%(Reading database ... 75%(Reading database ... 80%(Reading database ... 85%(Reading database ... 90%(Reading database ... 95%(Reading database ... 100%(Reading database ... 562108 files and directories currently installed.)
Purging configuration files for mtools (4.0.33-1+really4.0.32-1) ...
Purging configuration files for grub-common (2.06-13+deb12u2) ...
[2026-11-29 20:09:29] lb binary_hooks 
P: Begin executing hooks...
[2026-11-29 20:09:29] lb binary_checksums 
P: Begin creating binary sha256sum.txt...
[2026-11-29 20:09:47] lb binary_iso 
P: Begin building binary iso image...
Reading package lists...
Building dependency tree...
Reading state information...
Recommended packages:
  syslinux-common
The following NEW packages will be installed:
  isolinux
0 upgraded, 1 newly installed, 0 to remove and 0 not upgraded.
Need to get 0 B/108 kB of archives.
After this operation, 212 kB of additional disk space will be used.
Selecting previously unselected package isolinux.
(Reading database ... (Reading database ... 5%(Reading database ... 10%(Reading database ... 15%(Reading database ... 20%(Reading database ... 25%(Reading database ... 30%(Reading database ... 35%(Reading database ... 40%(Reading database ... 45%(Reading database ... 50%(Reading database ... 55%(Reading database ... 60%(Reading database ... 65%(Reading database ... 70%(Reading database ... 75%(Reading database ... 80%(Reading database ... 85%(Reading database ... 90%(Reading database ... 95%(Reading database ... 100%(Reading database ... 562095 files and directories currently installed.)
Preparing to unpack .../isolinux_3%3a6.04~git20190206.bf6db5b4+dfsg1-3_all.deb ...
Unpacking isolinux (3:6.04~git20190206.bf6db5b4+dfsg1-3) ...
Setting up isolinux (3:6.04~git20190206.bf6db5b4+dfsg1-3) ...
xorriso 1.5.4 : RockRidge filesystem manipulator, libburnia project.

xorriso : NOTE : Environment variable SOURCE_DATE_EPOCH encountered with value 1795980319
Drive current: -outdev 'stdio:THADD-OS-2026.11.29-amd64.hybrid.iso'
Media current: stdio file, overwriteable
Media status : is blank
Media summary: 0 sessions, 0 data blocks, 0 data, 62.8g free
xorriso : NOTE : -as mkisofs: Ignored option '-cache-inodes'
Added to ISO image: directory '/'='/binary'
xorriso : UPDATE :     564 files added in 1 seconds
xorriso : UPDATE :     564 files added in 1 seconds
xorriso : NOTE : Copying to System Area: 432 bytes from file '/usr/lib/ISOLINUX/isohdpfx.bin'
libisofs: NOTE : Automatically adjusted MBR geometry to 1007/192/63
libisofs: NOTE : Aligned image size to cylinder size by 1975 blocks
xorriso : UPDATE :  1.84% done
xorriso : UPDATE :  18.38% done
xorriso : UPDATE :  39.28% done, estimate finish Sun Nov 29 20:09:55 2026
xorriso : UPDATE :  44.86% done, estimate finish Sun Nov 29 20:09:56 2026
xorriso : UPDATE :  48.43% done, estimate finish Sun Nov 29 20:09:58 2026
xorriso : UPDATE :  52.04% done, estimate finish Sun Nov 29 20:09:59 2026
xorriso : UPDATE :  55.84% done, estimate finish Sun Nov 29 20:10:00 2026
xorriso : UPDATE :  59.75% done, estimate finish Sun Nov 29 20:10:01 2026
xorriso : UPDATE :  63.69% done, estimate finish Sun Nov 29 20:10:02 2026
xorriso : UPDATE :  67.57% done, estimate finish Sun Nov 29 20:10:03 2026
xorriso : UPDATE :  71.25% done, estimate finish Sun Nov 29 20:10:04 2026
xorriso : UPDATE :  75.08% done, estimate finish Sun Nov 29 20:10:04 2026
xorriso : UPDATE :  79.00% done, estimate finish Sun Nov 29 20:10:06 2026
xorriso : UPDATE :  82.68% done, estimate finish Sun Nov 29 20:10:06 2026
xorriso : UPDATE :  86.28% done, estimate finish Sun Nov 29 20:10:06 2026
xorriso : UPDATE :  89.88% done, estimate finish Sun Nov 29 20:10:06 2026
xorriso : UPDATE :  93.54% done
xorriso : UPDATE :  97.30% done
ISO image produced: 3045168 sectors
Written to medium : 3045168 sectors at LBA 0
Writing to 'stdio:THADD-OS-2026.11.29-amd64.hybrid.iso' completed successfully.

Reading package lists...
Building dependency tree...
Reading state information...
Reading package lists...
Building dependency tree...
Reading state information...
The following packages will be REMOVED:
  isolinux*
0 upgraded, 0 newly installed, 1 to remove and 0 not upgraded.
After this operation, 212 kB disk space will be freed.
(Reading database ... (Reading database ... 5%(Reading database ... 10%(Reading database ... 15%(Reading database ... 20%(Reading database ... 25%(Reading database ... 30%(Reading database ... 35%(Reading database ... 40%(Reading database ... 45%(Reading database ... 50%(Reading database ... 55%(Reading database ... 60%(Reading database ... 65%(Reading database ... 70%(Reading database ... 75%(Reading database ... 80%(Reading database ... 85%(Reading database ... 90%(Reading database ... 95%(Reading database ... 100%(Reading database ... 562112 files and directories currently installed.)
Removing isolinux (3:6.04~git20190206.bf6db5b4+dfsg1-3) ...
[2026-11-29 20:10:09] lb binary_onie 
[2026-11-29 20:10:09] lb binary_netboot 
[2026-11-29 20:10:09] lb binary_tar 
[2026-11-29 20:10:09] lb binary_hdd 
[2026-11-29 20:10:09] lb binary_zsync 
[2026-11-29 20:10:09] lb chroot_prep remove dpkg tmpfs sysv-rc hosts resolv hostname apt
[2026-11-29 20:10:09] lb chroot_apt remove
P: Deconfiguring file /etc/apt/apt.conf
[2026-11-29 20:10:09] lb chroot_hostname remove
P: Deconfiguring file /etc/hostname
P: Deconfiguring file /bin/hostname
[2026-11-29 20:10:09] lb chroot_resolv remove
P: Deconfiguring file /etc/resolv.conf
[2026-11-29 20:10:09] lb chroot_hosts remove
P: Deconfiguring file /etc/hosts
[2026-11-29 20:10:09] lb chroot_sysv-rc remove
P: Deconfiguring file /usr/sbin/policy-rc.d
[2026-11-29 20:10:09] lb chroot_tmpfs remove
[2026-11-29 20:10:09] lb chroot_dpkg remove
P: Deconfiguring file /sbin/start-stop-daemon
[2026-11-29 20:10:09] lb chroot_prep remove devpts proc selinuxfs sysfs
[2026-11-29 20:10:09] lb chroot_sysfs remove
P: Begin unmounting /sys...
[2026-11-29 20:10:09] lb chroot_selinuxfs remove
[2026-11-29 20:10:09] lb chroot_proc remove
P: Begin unmounting /proc...
[2026-11-29 20:10:09] lb chroot_devpts remove
P: Begin unmounting /dev/pts...
P: Binary stage completed
P: Begin unmounting filesystems...
P: Saving caches...
Reading package lists...
Building dependency tree...
Reading state information...
[2026-11-29 20:10:09] lb source 
P: Source stage disabled, skipping
P: Build completed successfully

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
Selecting previously unselected package isolinux.
(Reading database ... (Reading database ... 5%(Reading database ... 10%(Reading database ... 15%(Reading database ... 20%(Reading database ... 25%(Reading database ... 30%(Reading database ... 35%(Reading database ... 40%(Reading database ... 45%(Reading database ... 50%(Reading database ... 55%(Reading database ... 60%(Reading database ... 65%(Reading database ... 70%(Reading database ... 75%(Reading database ... 80%(Reading database ... 85%(Reading database ... 90%(Reading database ... 95%(Reading database ... 100%(Reading database ... 562095 files and directories currently installed.)
Preparing to unpack .../isolinux_3%3a6.04~git20190206.bf6db5b4+dfsg1-3_all.deb ...
Unpacking isolinux (3:6.04~git20190206.bf6db5b4+dfsg1-3) ...
Setting up isolinux (3:6.04~git20190206.bf6db5b4+dfsg1-3) ...
xorriso 1.5.4 : RockRidge filesystem manipulator, libburnia project.

xorriso : NOTE : Environment variable SOURCE_DATE_EPOCH encountered with value 1795980319
Drive current: -outdev 'stdio:THADD-OS-2026.11.29-amd64.hybrid.iso'
Media current: stdio file, overwriteable
Media status : is blank
Media summary: 0 sessions, 0 data blocks, 0 data, 62.8g free
xorriso : NOTE : -as mkisofs: Ignored option '-cache-inodes'
Added to ISO image: directory '/'='/binary'
xorriso : UPDATE :     564 files added in 1 seconds
xorriso : UPDATE :     564 files added in 1 seconds
xorriso : NOTE : Copying to System Area: 432 bytes from file '/usr/lib/ISOLINUX/isohdpfx.bin'
libisofs: NOTE : Automatically adjusted MBR geometry to 1007/192/63
libisofs: NOTE : Aligned image size to cylinder size by 1975 blocks
xorriso : UPDATE :  1.84% done
xorriso : UPDATE :  18.38% done
xorriso : UPDATE :  39.28% done, estimate finish Sun Nov 29 20:09:55 2026
xorriso : UPDATE :  44.86% done, estimate finish Sun Nov 29 20:09:56 2026
xorriso : UPDATE :  48.43% done, estimate finish Sun Nov 29 20:09:58 2026
xorriso : UPDATE :  52.04% done, estimate finish Sun Nov 29 20:09:59 2026
xorriso : UPDATE :  55.84% done, estimate finish Sun Nov 29 20:10:00 2026
xorriso : UPDATE :  59.75% done, estimate finish Sun Nov 29 20:10:01 2026
xorriso : UPDATE :  63.69% done, estimate finish Sun Nov 29 20:10:02 2026
xorriso : UPDATE :  67.57% done, estimate finish Sun Nov 29 20:10:03 2026
xorriso : UPDATE :  71.25% done, estimate finish Sun Nov 29 20:10:04 2026
xorriso : UPDATE :  75.08% done, estimate finish Sun Nov 29 20:10:04 2026
xorriso : UPDATE :  79.00% done, estimate finish Sun Nov 29 20:10:06 2026
xorriso : UPDATE :  82.68% done, estimate finish Sun Nov 29 20:10:06 2026
xorriso : UPDATE :  86.28% done, estimate finish Sun Nov 29 20:10:06 2026
xorriso : UPDATE :  89.88% done, estimate finish Sun Nov 29 20:10:06 2026
xorriso : UPDATE :  93.54% done
xorriso : UPDATE :  97.30% done
ISO image produced: 3045168 sectors
Written to medium : 3045168 sectors at LBA 0
Writing to 'stdio:THADD-OS-2026.11.29-amd64.hybrid.iso' completed successfully.

Reading package lists...
Building dependency tree...
Reading state information...
Reading package lists...
Building dependency tree...
Reading state information...
The following packages will be REMOVED:
  isolinux*
0 upgraded, 0 newly installed, 1 to remove and 0 not upgraded.
After this operation, 212 kB disk space will be freed.
(Reading database ... (Reading database ... 5%(Reading database ... 10%(Reading database ... 15%(Reading database ... 20%(Reading database ... 25%(Reading database ... 30%(Reading database ... 35%(Reading database ... 40%(Reading database ... 45%(Reading database ... 50%(Reading database ... 55%(Reading database ... 60%(Reading database ... 65%(Reading database ... 70%(Reading database ... 75%(Reading database ... 80%(Reading database ... 85%(Reading database ... 90%(Reading database ... 95%(Reading database ... 100%(Reading database ... 562112 files and directories currently installed.)
Removing isolinux (3:6.04~git20190206.bf6db5b4+dfsg1-3) ...
[2026-11-29 20:10:09] lb binary_onie 
[2026-11-29 20:10:09] lb binary_netboot 
[2026-11-29 20:10:09] lb binary_tar 
[2026-11-29 20:10:09] lb binary_hdd 
[2026-11-29 20:10:09] lb binary_zsync 
[2026-11-29 20:10:09] lb chroot_prep remove dpkg tmpfs sysv-rc hosts resolv hostname apt
[2026-11-29 20:10:09] lb chroot_apt remove
P: Deconfiguring file /etc/apt/apt.conf
[2026-11-29 20:10:09] lb chroot_hostname remove
P: Deconfiguring file /etc/hostname
P: Deconfiguring file /bin/hostname
[2026-11-29 20:10:09] lb chroot_resolv remove
P: Deconfiguring file /etc/resolv.conf
[2026-11-29 20:10:09] lb chroot_hosts remove
P: Deconfiguring file /etc/hosts
[2026-11-29 20:10:09] lb chroot_sysv-rc remove
P: Deconfiguring file /usr/sbin/policy-rc.d
[2026-11-29 20:10:09] lb chroot_tmpfs remove
[2026-11-29 20:10:09] lb chroot_dpkg remove
P: Deconfiguring file /sbin/start-stop-daemon
[2026-11-29 20:10:09] lb chroot_prep remove devpts proc selinuxfs sysfs
[2026-11-29 20:10:09] lb chroot_sysfs remove
P: Begin unmounting /sys...
[2026-11-29 20:10:09] lb chroot_selinuxfs remove
[2026-11-29 20:10:09] lb chroot_proc remove
P: Begin unmounting /proc...
[2026-11-29 20:10:09] lb chroot_devpts remove
P: Begin unmounting /dev/pts...
P: Binary stage completed
P: Begin unmounting filesystems...
P: Saving caches...
Reading package lists...
Building dependency tree...
Reading state information...
[2026-11-29 20:10:09] lb source 
P: Source stage disabled, skipping
P: Build completed successfully
++ ls -1 /work/iso/THADD-OS-2026.11.29-amd64.hybrid.iso /work/iso/THADD-OS-2026.11.29-amd64.hybrid.iso
++ head -1
+ ISO_SRC=/work/iso/THADD-OS-2026.11.29-amd64.hybrid.iso
+ [[ -f /work/iso/THADD-OS-2026.11.29-amd64.hybrid.iso ]]
+ ISO_OUT=/work/dist/THADD-OS-2026.11.29-nebula-prime-amd64.iso
+ mv -f /work/iso/THADD-OS-2026.11.29-amd64.hybrid.iso /work/dist/THADD-OS-2026.11.29-nebula-prime-amd64.iso
++ stat -c%s /work/dist/THADD-OS-2026.11.29-nebula-prime-amd64.iso
+ SIZE_MB=5947
++ basename /work/dist/THADD-OS-2026.11.29-nebula-prime-amd64.iso
+ ok 'ISO: THADD-OS-2026.11.29-nebula-prime-amd64.iso  (5947 MiB)'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'ISO: THADD-OS-2026.11.29-nebula-prime-amd64.iso  (5947 MiB)'
[38;5;42m  ✓[0m ISO: THADD-OS-2026.11.29-nebula-prime-amd64.iso  (5947 MiB)
+ cd /work/dist
++ basename /work/dist/THADD-OS-2026.11.29-nebula-prime-amd64.iso
+ sha256sum THADD-OS-2026.11.29-nebula-prime-amd64.iso
++ basename /work/dist/THADD-OS-2026.11.29-nebula-prime-amd64.iso
[38;5;42m  ✓[0m sha256 written
[38;5;214m  ![0m THADD_SKIP_VERIFY=1 — not verifying the ISO
+ ok 'sha256 written'
+ printf '%s  ✓%s %s\n' '[38;5;42m' '[0m' 'sha256 written'
+ [[ 1 == \1 ]]
+ warn 'THADD_SKIP_VERIFY=1 — not verifying the ISO'
+ printf '%s  !%s %s\n' '[38;5;214m' '[0m' 'THADD_SKIP_VERIFY=1 — not verifying the ISO'
+ SINGLE_ISO_MAX_MB=4480
+ ((  SIZE_MB > SINGLE_ISO_MAX_MB  ))
+ [[ 0 == \1 ]]
+ die 'ISO is 5947 MiB — over the 4480 MiB single-ISO budget. THADD OS 4.0 ships as ONE file: trim packages (iso/config/package-lists) or raise THADD_SINGLE_ISO_MAX_MB / set THADD_ALLOW_OVERSIZE=1 for a local-only build.'
+ printf '%s  ✗ %s%s\n' '[38;5;203m' 'ISO is 5947 MiB — over the 4480 MiB single-ISO budget. THADD OS 4.0 ships as ONE file: trim packages (iso/config/package-lists) or raise THADD_SINGLE_ISO_MAX_MB / set THADD_ALLOW_OVERSIZE=1 for a local-only build.' '[0m'
[38;5;203m  ✗ ISO is 5947 MiB — over the 4480 MiB single-ISO budget. THADD OS 4.0 ships as ONE file: trim packages (iso/config/package-lists) or raise THADD_SINGLE_ISO_MAX_MB / set THADD_ALLOW_OVERSIZE=1 for a local-only build.[0m
+ exit 1

===== suites and mirrors the build actually contacted =====
http://deb.debian.org/debian bookworm
http://deb.debian.org/debian bookworm-updates
http://deb.debian.org/debian bookworm-updates/main
http://deb.debian.org/debian bookworm/contrib
http://deb.debian.org/debian bookworm/main
http://deb.debian.org/debian bookworm/non-free
http://deb.debian.org/debian bookworm/non-free-firmware
http://security.debian.org/debian-security bookworm-security
http://security.debian.org/debian-security bookworm-security/contrib
http://security.debian.org/debian-security bookworm-security/main
http://security.debian.org/debian-security bookworm-security/non-free
http://security.debian.org/debian-security bookworm-security/non-free-firmware
```
