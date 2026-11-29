# THADD OS desktop ISO - verification report

- run: [46295172565](https://github.com/ThaddeusHackz/THADD-OS---THE-REVERSE-ENGINEERED-OS-/actions/runs/46295172565)
- commit: `8abd7476b4649df5510ba3cf8a5a81bff492023d`
- verify step: **failure**
- full log: artifact `THADD-OS-desktop-verify-log` (30 days) and `dist/verify.log`

`iso/verify.sh` read the built ISO back: boot records, ISO layout, and the contents
of the shipped squashfs (identity, desktop profile, session, assistant, scanner, toolchain).

```

── artefact ──
  ✗ FAIL no ISO found (build it first: sudo ./iso/build.sh)
```
