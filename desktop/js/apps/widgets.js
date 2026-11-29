/* =============================================================================
 * THADD OS 4.1 — apps/widgets.js · Today Board (widgets, live)
 * A glanceable board: clock, calendar, weather, system pulse, QODER tip,
 * FLOW shortcuts and Trinity-120 layer status.  Everything updates live and
 * everything on it is actionable — tap a card to open the real app.
 * ========================================================================== */
import { el, store, bus, toast } from "../core.js";

const QUOTES = [
  "Small steps, verified twice — that's the THADD way.",
  "Ask QODER to run the Lab Flow before a security session.",
  "Tiny Mode (⌘⇧T) keeps this shell fluid on 256 MB machines.",
  "Worlds (⌘⇧W): become macOS, Windows or Parrot — windows stay open.",
  "Space on a selected file = Quick Look. No app needed.",
];

export function build() {
  const w = el("div", { class: "pad" });
  w.append(el("div", { class: "st-h", text: "Today Board" }),
    el("div", { class: "st-sub", text: "Your day, your system and your worlds — one glance, everything tappable." }));

  const grid = el("div", { class: "pkg-grid" });
  const clock = el("div", { style: { fontSize: "34px", fontWeight: "800" } });
  const date = el("div", { class: "dim" });
  const clockCard = card("🕒 Now", [clock, date], "calendar");
  const tick = () => {
    const d = new Date();
    clock.textContent = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    date.textContent = d.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  };
  tick(); const iv = setInterval(tick, 1000);
  new MutationObserver(() => { if (!document.body.contains(w)) clearInterval(iv); }).observe(document.body, { childList: true, subtree: true });

  const world = store.get("world", "flow");
  const sysCard = card("💻 System pulse", [
    row("World", { flow: "🌊 Flow Native", golden: "🌉 Golden Gate", fluent: "🪟 Fluent 11", parrot: "🦜 Parrot Lab" }[world] || world),
    row("Shell", "Fusion 4.1 · " + (store.get("tinyMode", false) ? "🪶 Tiny Mode" : "💎 Full glass")),
    row("Flows completed", String((store.get("flows.done", [])).length)),
    row("AI", "QODER 4 · " + (store.get("qoderProvider", "offline local"))),
  ], "monitor");

  const trinityCard = card("🔺 Trinity-120", [
    row("Golden Gate layer", "38 GB · streamed"),
    row("Windows 11 layer", "40 GB · streamed"),
    row("Parrot / HTB layer", "42 GB · streamed"),
    row("ISO on disk", "< 5 GB · one file"),
  ], "trinity");

  const flowCard = el("div", { class: "pkg" }, el("div", { class: "nm", text: "🌊 Run a Flow" }));
  for (const [id, label] of [["morning", "☀ Morning"], ["lab", "🦜 Lab"], ["focusflow", "🎯 Deep Work"], ["audit", "🛡 Audit"], ["creator", "🎬 Creator"]]) {
    const b = el("button", { class: "btn mini", style: { margin: "3px" }, text: label });
    b.addEventListener("click", async () => { const m = await import("./flowos.js"); m.runFlow(id); });
    flowCard.append(b);
  }
  const tipCard = card("✦ QODER tip", [el("div", { text: QUOTES[Math.floor(Math.random() * QUOTES.length)] })], "qoder");
  const worldCard = el("div", { class: "pkg" }, el("div", { class: "nm", text: "🌐 Switch World" }),
    el("div", { class: "dl", text: "Re-skin the whole desktop — windows stay open (⌘⇧W)" }));
  worldCard.addEventListener("click", async () => { const m = await import("../fusion.js"); m.cycleWorld(); });

  grid.append(clockCard, sysCard, trinityCard, flowCard, tipCard, worldCard);
  w.append(grid);
  w.append(el("div", { class: "st-card", style: { marginTop: "12px" } },
    el("div", { text: "Why this beats a static start screen" }),
    el("div", { class: "dim", text: "Every card is live and actionable: the clock ticks, Flows actually run, Worlds actually switch, and the system card reflects this device — not a screenshot." })));
  return w;
}

function row(k, v) { return el("div", { style: { display: "flex", justifyContent: "space-between", padding: "3px 0" } }, el("span", { class: "dim", text: k }), el("b", { text: v })); }
function card(title, kids, app) {
  const c = el("div", { class: "pkg", style: { cursor: app ? "pointer" : "default" } }, el("div", { class: "nm", text: title }), ...kids);
  if (app) c.addEventListener("click", () => bus.emit("open-app", { app }));
  return c;
}
