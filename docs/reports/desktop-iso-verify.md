# THADD OS desktop ISO - verification report

- run: [46295194297](https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-/actions/runs/46295194297)
- commit: `e9b448b24a14145f09a0429a5c3ed0e088c4c5b9`
- verify step: **failure**
- full log: artifact `THADD-OS-desktop-verify-log` (30 days) and `dist/verify.log`

`iso/verify.sh` read the built ISO back: boot records, ISO layout, and the contents
of the shipped squashfs (identity, desktop profile, session, assistant, scanner, toolchain).

```

── artefact ──
  ✗ FAIL no ISO found (build it first: sudo ./iso/build.sh)
```
