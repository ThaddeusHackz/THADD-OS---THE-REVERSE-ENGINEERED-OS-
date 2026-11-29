/* =============================================================================
 * THADD OS 4.0 "Nebula Prime" — apps/flowos.js  ·  FLOW OS + Trinity-120
 *
 * FLOW OS (v4): chained automations called Flows.  A Flow is a small,
 * inspectable list of steps (open an app, ask QODER, run a terminal command,
 * set a Fusion mode) that run in order with the Dynamic Island narrating.
 * Flows are stored locally; QODER can run any of them by name.
 *
 * Trinity-120 (website edition): the web OS carries three virtual layers —
 * Golden Gate (38 GB catalogue), Windows 11 (40 GB) and Parrot/HackTheBox
 * (42 GB) — 120 GB of streamed app/tool surface.  The ISO keeps the same
 * shell and QODER in under 5 GB; the heavy catalogues stream on the web.
 * ========================================================================== */

import { $, el, store, toast, bus, sleep } from "../core.js";

export const FLOWS = [
  { id: "morning", name: "☀ Morning Flow", desc: "QODER briefing, calendar, mail, weather",
    steps: [["app", "qoder"], ["app", "calendar"], ["app", "mail"], ["app", "weather"]] },
  { id: "lab", name: "🦜 Lab Flow", desc: "Parrot arsenal, packet lab, terminal, forensics",
    steps: [["app", "parrot"], ["app", "packetlab"], ["app", "terminal"], ["app", "forensics"]] },
  { id: "focusflow", name: "🎯 Deep Work Flow", desc: "Focus Mode on, editor + notes, music low",
    steps: [["mode", "focus"], ["app", "editor"], ["app", "notes"], ["app", "music"]] },
  { id: "audit", name: "🛡 Audit Flow", desc: "Shield scan, DFIR triage, console, QODER report",
    steps: [["app", "shield"], ["app", "forensics"], ["app", "logs"], ["app", "qoder"]] },
  { id: "creator", name: "🎬 Creator Flow", desc: "Screen recorder, photos, videos, presenter",
    steps: [["app", "screenrec"], ["app", "photos"], ["app", "videos"], ["app", "presenter"]] },
];

export async function runFlow(id) {
  const flow = FLOWS.find((f) => f.id === id) || FLOWS[0];
  bus.emit("notification", { title: "FLOW OS", msg: `${flow.name} started`, icon: "🌊" });
  for (const [kind, target] of flow.steps) {
    if (kind === "app") bus.emit("open-app", { app: target });
    if (kind === "mode" && target === "focus")
      await import("../fusion.js").then((m) => m.toggleFocusMode(true));
    await sleep(650);
  }
  toast("FLOW OS", `${flow.name} complete — ${flow.steps.length} steps`, { icon: "🌊" });
  const done = store.get("flows.done", []); done.push({ id, at: Date.now() });
  store.set("flows.done", done.slice(-30));
  return flow;
}

const TRINITY = [
  { id: "goldengate", name: "Golden Gate Layer", gb: 38, icon: "🌉",
    desc: "macOS-class creative surface: Finder-class files, Photos, Music, Final-cut style editing, Logic-style audio, Xcode-class dev, Safari-class web.",
    apps: ["Finder Pro", "Photos Studio", "Music", "Video Editor Pro", "Audio Workstation", "Code Studio X", "Safari-class Browser", "Mail", "Messages", "Keynotes"] },
  { id: "windows11", name: "Windows 11 Layer", gb: 40, icon: "🪟",
    desc: "Fluent productivity + gaming surface: Office-class suite, Teams-class chat, DirectX-class game library, PowerShell-class automation, .NET tooling.",
    apps: ["Office Suite", "Teams Chat", "Game Library", "PowerShell Pro", ".NET Studio", "Edge-class Browser", "Outlook-class Mail", "OneDrive-class Files", "Clipchamp-class Video", "Store"] },
  { id: "parrot", name: "Parrot / HackTheBox Layer", gb: 42, icon: "🦜",
    desc: "Offensive-security surface: 600+ tools, HTB lab VPN, packet analysis, DFIR, reverse engineering, CTF workspaces.",
    apps: ["Parrot Arsenal", "HTB Labs VPN", "Packet Lab", "DFIR Triage", "REA Reverse Engineering", "CTF Workspace", "Password Lab", "Wireless Lab", "Forensics Lab", "Exploit DB"] },
];

export function build(args = {}, win, meta) {
  return win._app === "trinity" ? trinityUI() : flowUI();
}

function flowUI() {
  const w = el("div", { class: "pad" });
  w.append(el("div", { class: "st-h", text: "FLOW OS" }),
    el("div", { class: "st-sub", text: "Chained automations for THADD OS 4.0 — one tap, the whole routine runs. QODER can run any Flow by name (\"QODER, run Lab Flow\")." }));
  const grid = el("div", { class: "pkg-grid" });
  for (const f of FLOWS) {
    const card = el("div", { class: "pkg", style: { cursor: "pointer" } },
      el("div", { class: "nm", text: f.name }), el("div", { class: "dl", text: f.desc }),
      el("div", { class: "dl", text: f.steps.map((s) => s[1]).join(" → ") }));
    card.addEventListener("click", () => runFlow(f.id));
    grid.append(card);
  }
  w.append(grid);
  const done = store.get("flows.done", []);
  w.append(el("div", { class: "st-card", style: { marginTop: "12px" } },
    el("div", { text: `Flows completed on this device: ${done.length}` }),
    el("div", { class: "dim", text: "Flows run locally, are inspectable before they run, and respect QODER's autonomy dial for anything destructive." })));
  return w;
}

function trinityUI() {
  const w = el("div", { class: "pad" });
  const total = TRINITY.reduce((a, l) => a + l.gb, 0);
  w.append(el("div", { class: "st-h", text: "Trinity-120 — Web Edition" }),
    el("div", { class: "st-sub", text: `${total} GB of combined operating-system surface, streamed on the website. The downloadable ISO carries the same shell + QODER in under 5 GB.` }));
  for (const layer of TRINITY) {
    const card = el("div", { class: "st-card", style: { marginBottom: "12px" } },
      el("div", { style: { fontSize: "17px", fontWeight: "700" }, text: `${layer.icon} ${layer.name} · ${layer.gb} GB` }),
      el("div", { class: "dim", style: { margin: "6px 0 10px" }, text: layer.desc }));
    const grid = el("div", { class: "pkg-grid" });
    for (const name of layer.apps) {
      const tile = el("div", { class: "pkg" }, el("div", { class: "nm", text: name }),
        el("div", { class: "dl", text: "streams on web edition" }));
      tile.addEventListener("click", () =>
        toast(layer.name, `${name} streams in the Trinity-120 web edition — no 40 GB install.`, { icon: layer.icon }));
      grid.append(tile);
    }
    card.append(grid); w.append(card);
  }
  return w;
}
