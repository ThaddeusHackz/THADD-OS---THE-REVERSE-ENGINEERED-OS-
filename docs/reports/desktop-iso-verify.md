# THADD OS desktop ISO - verification report

- run: [46289705704](https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-/actions/runs/46289705704)
- commit: `200c85b5662a04bc339459fdcc6b1590d7cce0d9`
- verify step: **failure**
- full log: artifact `THADD-OS-desktop-verify-log` (30 days) and `dist/verify.log`

`iso/verify.sh` read the built ISO back: boot records, ISO layout, and the contents
of the shipped squashfs (identity, desktop profile, session, assistant, scanner, toolchain).

```

── artefact ──
  ✗ FAIL no ISO found (build it first: sudo ./iso/build.sh)
```
