# THADD OS desktop ISO - verification report

- run: [46265361589](https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-/actions/runs/46265361589)
- commit: `617dff54b52a10083ec11e0d4649980773ffff8c`
- verify step: **failure**
- full log: artifact `THADD-OS-desktop-verify-log` (30 days) and `dist/verify.log`

`iso/verify.sh` read the built ISO back: boot records, ISO layout, and the contents
of the shipped squashfs (identity, desktop profile, session, assistant, scanner, toolchain).

```

── artefact ──
  ✗ FAIL no ISO found (build it first: sudo ./iso/build.sh)
```
