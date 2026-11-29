# THADD OS website (site/)

Static website deployed to Vercel from this repository (see ../vercel.json).

- `index.html` — landing page: live embedded OS, Trinity-120 layers, FLOW OS, ISO download.
- `live.html` — full-screen live desktop (`/live` on Vercel).
- The OS itself is `../desktop/` (served at `/desktop/`); both pages embed it, so
  visitors run THADD OS 4.0 in the browser with no download, or fetch the single
  ISO (< 5 GB) from GitHub Releases.

Backend: Supabase tables `thadd_downloads` / `thadd_feedback` (migration
`thadd_os_v4_website`). Tracking: Linear THA-14 · Notion "THADD OS 4.0 Flow Gate — Launch Notes".
