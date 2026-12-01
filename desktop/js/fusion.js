/* =============================================================================
 * THADD OS 2.0 "Nebula Prime" — fusion.js  ·  WacOS Fusion (Golden Gate)
 *
 * The v2 shell layer inspired by WacOS's desktop ideas, re-implemented from
 * scratch for THADD's own web shell (no WacOS code is used — it is Windows
 * C++ under a source-available licence; this is an original JS/CSS take):
 *
 *   • Liquid Glass themes — Golden Gate / Tahoe / Sequoia / Leopard Aqua
 *   • Dynamic Island — a living pill in the menu bar (AI, music, timers…)
 *   • Stage Manager — window groups on a left rail, one stage at a time
 *   • Hot Corners — screen corners trigger Mission/Spotlight/Lock/QODER
 *   • Dock magnification + smart-hide, App Nap + memory-pressure dimming
 *   • Game Mode — calms effects, pins the front app, frees the stage
 *   • Haptics — subtle scale-feedback on interactive shell surfaces
 * ========================================================================== */

import { $, $$, el, bus, store, toast } from "./core.js";
import { windows, focus, minimise } from "./wm.js";

export const FUSION_THEMES = [
  { id: "flowgate", name: "Flow Gate", desc: "THADD OS 4.0 — flowing gradient glass, FLOW OS surfaces, Trinity layers" },
  { id: "auroragate", name: "Aurora Gate", desc: "THADD OS 3.0 — living aurora glass that breathes with the time of day" },
  { id: "goldengate", name: "Golden Gate", desc: "macOS 27 glass — warm refraction, gold-hour tint" },
  { id: "tahoe", name: "Tahoe Liquid Glass", desc: "Deep blur, chromatic edge, floating surfaces" },
  { id: "sequoia", name: "Sequoia", desc: "The classic THADD hybrid glass" },
  { id: "leopard", name: "Leopard Aqua", desc: "Glossy Aqua nostalgia — pinstripes & shine" },
];

/* ------------------------------ theme ---------------------------------- */
export function setFusionTheme(id) {
  const t = FUSION_THEMES.find((x) => x.id === id) || FUSION_THEMES[0];
  document.documentElement.dataset.fusion = t.id;
  store.set("fusionTheme", t.id);
  toast("WacOS Fusion", `${t.name} theme applied`, { icon: "🌉" });
  return t;
}
export function fusionTheme() {
  return document.documentElement.dataset.fusion || store.get("fusionTheme", "flowgate");
}

/* --------------------------- Dynamic Island ----------------------------- */
let islandTimer = null;
export function buildDynamicIsland() {
  if ($("#island")) return;
  const island = el("div", { id: "island", title: "QODER — tap to talk" },
    el("span", { class: "island-dot" }),
    el("span", { class: "island-text", text: "QODER ready" }));
  island.addEventListener("click", () => bus.emit("open-app", { app: "qoder" }));
  document.body.append(island);
  bus.on("notification", (n) => islandPulse(`${n.icon || "✦"} ${n.title}`));
  bus.on("app-launched", ({ id }) => islandPulse(`Opening ${id}…`, 1400));
  bus.on("qoder-thinking", () => islandPulse("QODER is thinking…", 2600, true));
  bus.on("win-focus", () => islandPulse(appTitle(), 900));
}
function appTitle() {
  const w = [...windows.values()].filter((x) => !x._state.min)
    .sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
  return w ? `${w._icon || "🗔"} ${w._title}` : "Desktop";
}
export function islandPulse(text, ms = 2200, live = false) {
  const island = $("#island"); if (!island) return;
  $(".island-text", island).textContent = text;
  island.classList.add("live"); if (live) island.classList.add("thinking");
  clearTimeout(islandTimer);
  islandTimer = setTimeout(() => {
    island.classList.remove("live", "thinking");
    $(".island-text", island).textContent = "QODER ready";
  }, ms);
}

/* ---------------------------- Stage Manager ----------------------------- */
export function buildStageManager() {
  if ($("#stageRail")) return;
  const rail = el("div", { id: "stageRail" });
  document.body.append(rail);
  const paint = () => {
    rail.innerHTML = "";
    const groups = new Map();
    for (const w of windows.values()) {
      if (!groups.has(w._app)) groups.set(w._app, []);
      groups.get(w._app).push(w);
    }
    rail.classList.toggle("on", store.get("stageManager", false) && groups.size > 1);
    for (const [app, wins] of groups) {
      const front = wins.some((w) => !w._state.min);
      const card = el("button", { class: "stage-card" + (front ? " front" : ""),
        title: `${app} — ${wins.length} window${wins.length > 1 ? "s" : ""}` },
        el("span", { text: wins[0]._icon || "🗔" }),
        el("span", { class: "stage-name", text: app }));
      card.addEventListener("click", () => stageFocus(app));
      rail.append(card);
    }
  };
  for (const ev of ["win-open", "win-close", "win-min", "win-focus"]) bus.on(ev, paint);
  setInterval(paint, 1600); paint();
}
export function stageFocus(app) {
  for (const w of windows.values()) {
    if (w._app === app) { w._state.min = false; w.classList.remove("min"); focus(w); }
    else if (store.get("stageManager", false)) minimise(w);
  }
  islandPulse(`Stage: ${app}`, 1200);
}
export function toggleStageManager(force) {
  const on = force ?? !store.get("stageManager", false);
  store.set("stageManager", on);
  document.body.classList.toggle("stage-on", on);
  $("#stageRail")?.classList.toggle("on", on);
  toast("Stage Manager", on ? "Window groups on the left rail" : "Off — every window shares the stage", { icon: "🎭" });
  if (!on) for (const w of windows.values()) { w._state.min = false; w.classList.remove("min"); }
  return on;
}

/* ----------------------------- Hot Corners ------------------------------ */
export function installHotCorners() {
  const corners = [
    { id: "tl", label: "Mission Control" }, { id: "tr", label: "Notification Centre" },
    { id: "bl", label: "Spotlight" }, { id: "br", label: "QODER" },
  ];
  for (const c of corners) {
    if ($("#hc-" + c.id)) continue;
    const zone = el("div", { id: "hc-" + c.id, class: "hotcorner", title: c.label });
    let t = null;
    zone.addEventListener("mouseenter", () => {
      zone.classList.add("armed");
      t = setTimeout(() => fireCorner(c.id), 260);
    });
    zone.addEventListener("mouseleave", () => { zone.classList.remove("armed"); clearTimeout(t); });
    document.body.append(zone);
  }
}
function fireCorner(id) {
  if (id === "tl") bus.emit("hotcorner", { action: "mission" });
  if (id === "tr") bus.emit("hotcorner", { action: "notifications" });
  if (id === "bl") bus.emit("hotcorner", { action: "spotlight" });
  if (id === "br") bus.emit("open-app", { app: "qoder" });
  islandPulse("Hot corner", 800);
}

/* --------------------- Dock magnification + smart-hide ------------------ */
export function enhanceDock() {
  const dock = $("#dock"); if (!dock || dock._fusion) return; dock._fusion = true;
  dock.addEventListener("mousemove", (e) => {
    for (const item of $$(".dock-item", dock)) {
      const r = item.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      const s = Math.max(1, 1.34 - d / 190);
      item.style.transform = `translateY(${-(s - 1) * 22}px) scale(${s.toFixed(3)})`;
      item.style.margin = `0 ${((s - 1) * 7).toFixed(1)}px`;
      item.style.zIndex = String(Math.round(s * 10));
    }
  });
  dock.addEventListener("mouseleave", () => $$(".dock-item", dock)
    .forEach((i) => { i.style.transform = ""; i.style.margin = ""; }));
  // smart-hide: slide away when a maximised window wants the space
  setInterval(() => {
    const maxed = [...windows.values()].some((w) => w._state?.max && !w._state.min);
    dock.classList.toggle("smart-hidden", maxed && !dock.matches(":hover")
      && store.get("dockSmartHide", true));
  }, 900);
}

/* --------------------- App Nap + memory pressure ------------------------ */
export function installAppNap() {
  setInterval(() => {
    if (!store.get("appNap", true)) return;
    const front = [...windows.values()].filter((w) => !w._state.min)
      .sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
    for (const w of windows.values()) {
      const nap = w !== front && !w.classList.contains("focused");
      w.classList.toggle("napping", nap);            // CSS pauses its effects
      if ("_nap" in w) w._nap = nap;
    }
    // memory pressure: lots of windows -> calm the aurora + grain
    document.body.classList.toggle("pressure", windows.size >= 7);
  }, 2400);
}

/* ------------------------------- Game Mode ------------------------------ */
export function toggleGameMode(force) {
  const on = force ?? !store.get("gameMode", false);
  store.set("gameMode", on);
  document.body.classList.toggle("game-mode", on);
  if (on) { toggleStageManager(true); islandPulse("🎮 Game Mode — stage pinned, effects calmed", 2600); }
  toast("Game Mode", on ? "On — front app pinned, effects calmed" : "Off", { icon: "🎮" });
  return on;
}

/* -------------------------------- Haptics ------------------------------- */
export function installHaptics() {
  document.addEventListener("pointerdown", (e) => {
    const t = e.target.closest(".dock-item, .light, .chip, .btn, .stage-card, #island");
    if (!t || !store.get("haptics", true)) return;
    t.classList.remove("haptic"); void t.offsetWidth; t.classList.add("haptic");
    setTimeout(() => t.classList.remove("haptic"), 190);
  });
}

/* ------------------------------ boot glue ------------------------------- */
export function initFusion() {
  document.documentElement.dataset.fusion = store.get("fusionTheme", "flowgate");
  buildDynamicIsland();
  buildStageManager();
  installHotCorners();
  installAppNap();
  installHaptics();
  installQuickLook();
  installAuroraLive();
  buildWorldSwitcher();
  if (store.get("tinyMode", false)) document.body.classList.add("tiny-mode");
  requestAnimationFrame(enhanceDock);
  bus.on("hotcorner", ({ action }) => {
    if (action === "mission") import("./wm.js").then((m) => m.toggleMission());
    if (action === "spotlight") import("./shell.js").then((m) => m.openSpotlight());
    if (action === "notifications") import("./shell.js").then((m) => m.openNotificationCenter());
  });
}

/* ═══════════════════════ Fusion 3 · Aurora Gate ═══════════════════════ */

/* Quick Look — select a desktop/file item, press Space, preview instantly. */
export function installQuickLook() {
  if ($("#quicklook")) return;
  const ql = el("div", { id: "quicklook", class: "hidden" },
    el("div", { class: "ql-card" },
      el("div", { class: "ql-head" }, el("span", { class: "ql-title", text: "Quick Look" }),
        el("button", { class: "ql-x", text: "✕" })),
      el("div", { class: "ql-body" })));
  ql.addEventListener("click", (e) => { if (e.target === ql) hideQuickLook(); });
  $(".ql-x", ql).addEventListener("click", hideQuickLook);
  document.body.append(ql);
  document.addEventListener("keydown", (e) => {
    if (e.key === " " && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || "")) {
      const sel = $(".fm-cell.sel, .desk-icon.sel");
      if (sel) { e.preventDefault(); showQuickLook(sel); }
    }
    if (e.key === "Escape") hideQuickLook();
  });
}
function showQuickLook(node) {
  const ql = $("#quicklook"); if (!ql) return;
  $(".ql-title", ql).textContent = node.textContent.trim().slice(0, 60) || "Quick Look";
  $(".ql-body", ql).textContent =
    "Preview — in the live ISO this renders the real file (image, PDF, text or media) without opening its app. Press Space again or Esc to close.";
  ql.classList.remove("hidden");
  islandPulse("Quick Look", 900);
}
function hideQuickLook() { $("#quicklook")?.classList.add("hidden"); }

/* Focus Mode — one app on stage, everything else napped & calmed. */
export function toggleFocusMode(force) {
  const on = force ?? !store.get("focusMode", false);
  store.set("focusMode", on);
  document.body.classList.toggle("focus-mode", on);
  if (on) {
    toggleStageManager(true);
    const front = [...windows.values()].filter((w) => !w._state.min)
      .sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
    if (front) stageFocus(front._app);
    islandPulse("🎯 Focus Mode — one stage, no noise", 2400);
  }
  toast("Focus Mode", on ? "On — front app only, notifications held" : "Off", { icon: "🎯" });
  return on;
}

/* Aurora Live — the wallpaper breathes with the time of day (the surprise). */
export function installAuroraLive() {
  const paint = () => {
    const h = new Date().getHours();
    const phase = h < 6 ? "night" : h < 11 ? "dawn" : h < 17 ? "day" : h < 21 ? "dusk" : "night";
    document.documentElement.dataset.auroraPhase = phase;
  };
  paint(); setInterval(paint, 60000);
}

/* ═══════════════════════ Fusion 4.1 · Worlds + Tiny Mode ═══════════════════════
 * Worlds: one desktop, four personalities — the whole shell (dock shape,
 * accent, wallpaper voice, menu behaviour) re-skins in one click.  FLOW OS
 * runs other platforms' apps side by side; THADD Worlds *becomes* each
 * platform's desktop while every app stays open.  Tiny Mode: blur, grain and
 * animation off — the shell stays fluid on 256 MB-class hardware.          */
export const WORLDS = [
  { id: "flow",    name: "Flow Native",  icon: "🌊", desc: "THADD OS as itself — Flow Gate glass, everything on" },
  { id: "golden",  name: "Golden Gate",  icon: "🌉", desc: "macOS-class: centred dock, warm gold-hour glass" },
  { id: "fluent",  name: "Fluent 11",    icon: "🪟", desc: "Windows-class: full-width taskbar, Start left, blue accent" },
  { id: "parrot",  name: "Parrot Lab",   icon: "🦜", desc: "Security lab: green-on-dark, mono type, zero decoration" },
];
export function setWorld(id) {
  const w = WORLDS.find((x) => x.id === id) || WORLDS[0];
  document.documentElement.dataset.world = w.id;
  store.set("world", w.id);
  const btn = $("#worldBtn"); if (btn) btn.textContent = `${w.icon} ${w.name}`;
  islandPulse(`${w.icon} World: ${w.name}`, 1800);
  toast("Worlds", `${w.name} — every window stayed open`, { icon: w.icon });
  return w;
}
export function cycleWorld() {
  const cur = store.get("world", "flow");
  const i = WORLDS.findIndex((x) => x.id === cur);
  return setWorld(WORLDS[(i + 1) % WORLDS.length].id);
}
export function buildWorldSwitcher() {
  if ($("#worldBtn")) return;
  const tray = $("#tbTrayIcons") || $(".tb-tray") || $("#dock"); if (!tray) return;
  const btn = el("button", { id: "worldBtn", class: "mb-item", title: "Worlds — switch desktop personality (⌘⇧W)" });
  btn.addEventListener("click", cycleWorld);
  tray.prepend(btn);
  setWorld(store.get("world", "flow"));
  btn.textContent = `${(WORLDS.find((x) => x.id === store.get("world", "flow")) || WORLDS[0]).icon} ${(WORLDS.find((x) => x.id === store.get("world", "flow")) || WORLDS[0]).name}`;
}
export function toggleTinyMode(force) {
  const on = force ?? !store.get("tinyMode", false);
  store.set("tinyMode", on);
  document.body.classList.toggle("tiny-mode", on);
  toast("Tiny Mode", on ? "On — blur & motion off, shell stays fluid on low RAM" : "Off — full Liquid Glass", { icon: "🪶" });
  islandPulse(on ? "🪶 Tiny Mode — featherweight shell" : "💎 Full glass restored", 1600);
  return on;
}
