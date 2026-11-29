# THADD OS desktop ISO - verification report

- run: [46288712260](https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-/actions/runs/46288712260)
- commit: `91438067778e1d1f764bc5a00f882f766a93b495`
- verify step: **failure**
- full log: artifact `THADD-OS-desktop-verify-log` (30 days) and `dist/verify.log`

`iso/verify.sh` read the built ISO back: boot records, ISO layout, and the contents
of the shipped squashfs (identity, desktop profile, session, assistant, scanner, toolchain).

```

── artefact ──
  ✗ FAIL no ISO found (build it first: sudo ./iso/build.sh)
```
