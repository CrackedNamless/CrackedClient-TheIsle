// The Dino Den: den.dinoden.gg as a second tab of the F1 panel, and its live map on M (a button switches between it and the client's own map, the choice is kept). Usage: node denhub.mjs <src> (after fastvitals.mjs)
// The site runs unmodified in the user's own session (only a style sheet that leaves the map alone on screen). The user signs in there with Discord or Steam.
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", pre: "out/preload/index.js", site: "out/preload/site.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
/* page: a click on the live map is a ping, the wheel zooms */
T.site += `
/* The group, from the client's own live data. */
const ICONS = {
  health: ["#e5604f", 1, "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"],
  stamina: ["#84c46c", 1, "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"],
  growth: ["#c4b5fd", 0, "M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4M5 21h14"],
  hunger: ["#e6a551", 0, "M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23m-7.11-2.92-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59"],
  thirst: ["#5cb0ea", 0, "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05zM12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"]
};
const make = (cls, text, ...kids) => {
  const e = document.createElement("span");
  e.className = cls;
  if (text) e.textContent = text;
  e.append(...kids);
  return e;
};
const icon = (k) => {
  const NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path"), [color, fill, d] = ICONS[k];
  for (const [a, v] of Object.entries({ viewBox: "0 0 24 24", fill: fill ? color : "none", stroke: color, "stroke-width": 2.6, "stroke-linecap": "round", "stroke-linejoin": "round" })) s.setAttribute(a, v);
  p.setAttribute("d", d);
  s.append(p);
  return s;
};
const statsOf = (s, values) => {
  const bars = ["health", "stamina"].filter((k) => s[k] != null).map((k) => {
    const fill = make("");
    fill.style.cssText = "width:" + s[k] + "%;background:" + (s[k] <= 20 ? "#ff4d4d" : ICONS[k][0]);
    return make("cc-bar", "", icon(k), make("cc-track", "", fill), ...values ? [make("cc-val", String(s[k]))] : []);
  });
  const nums = ["growth", "hunger", "thirst"].filter((k) => s[k] != null).map((k) => make("cc-num" + (k !== "growth" && s[k] <= 20 ? " low" : ""), "", icon(k), make("", s[k] + "%")));
  return make("cc-stats", "", ...bars, make("cc-nums", "", ...nums));
};
let panelLook = "";
/** List of the whole group at the side of the map. */
const drawGroup = (rows) => {
  let el = document.querySelector(".cc-group");
  const look = JSON.stringify(rows || []);
  if (el?.isConnected ? look === panelLook : !rows?.length) return;
  panelLook = look;
  if (!rows?.length) return el.remove();
  if (!el) document.body.append(el = make("cc-group" + (location.origin === "https://den.dinoden.gg" ? "" : " right")));
  el.replaceChildren(make("cc-group-head", "", make("", "Group"), make("cc-count", String(rows.length))), ...rows.map((r) => {
    const row = make("cc-row" + (r.dead ? " dead" : ""), "", make("cc-row-name", "", make("", r.name || "Group member"), ...r.me && r.name !== "You" ? [make("cc-you", "you")] : [], ...r.dead ? [make("cc-you", "dead")] : []));
    if (!r.dead) row.append(r.stats ? statsOf(r.stats, true) : make("cc-none", "No stats received"));
    return row;
  }));
};
let groupRows = null;
ipcRenderer.on("site:live", (_e, d) => {
  groupRows = d?.rows || null;
  drawGroup(groupRows);
});
// The page may rebuild itself.
setInterval(() => !document.hidden && groupRows && drawGroup(groupRows), 1e3);
// The Dino Den's live map: click = waypoint of the minimap, right click = clear, wheel = zoom.
if (location.origin === "https://den.dinoden.gg") {
  const MAP = { x: -506654, y: -606540, size: 1113692 };
  const view = (e) => location.pathname.startsWith("/map") && e.target?.closest?.(".lm-viewport");
  let pin = null, down = null, fitted = null, shown = null;
  const draw = () => {
    const stage = document.querySelector(".lm-stage");
    let el = stage?.querySelector(".cc-pin");
    if (!stage || !pin) return el?.remove();
    if (!el) {
      el = document.createElement("span");
      el.className = "cc-pin";
      el.style.cssText = "position:absolute;z-index:3;width:14px;height:14px;box-sizing:border-box;border-radius:50%;background:#f59e0b;border:3px solid #1a1206;outline:2px solid #f59e0b;transform:translate(-50%,-50%);pointer-events:none";
      stage.append(el);
    }
    el.style.left = (pin.x - MAP.x) / MAP.size * 100 + "%";
    el.style.top = (pin.y - MAP.y) / MAP.size * 100 + "%";
  };
  const zoom = (v, deltaY, clientX, clientY) => v.dispatchEvent(new WheelEvent("wheel", { deltaY, clientX, clientY, ctrlKey: true, bubbles: true, cancelable: true }));
  // Own marker and group: moved by the client's live data, not by the refresh of the page.
  const pct = (v, from) => ((v - from) / MAP.size * 100).toFixed(3) + "%";
  let now = null;
  const mates = new Map();
  const drawLive = () => {
    const root = document.documentElement, stage = document.querySelector(".lm-stage"), me = now?.me;
    root.classList.toggle("cc-live", !!me);
    if (me) {
      root.style.setProperty("--cc-x", pct(me.x, MAP.x));
      root.style.setProperty("--cc-y", pct(me.y, MAP.y));
    }
    const seen = new Set();
    if (stage) for (const m of now?.mates || []) {
      seen.add(m.key);
      let q = mates.get(m.key);
      const look = JSON.stringify([m.name, m.stats, m.dead]);
      if (!q) mates.set(m.key, q = { el: make("cc-mate"), look: "" });
      if (q.look !== look) {
        q.look = look;
        q.el.replaceChildren(make("cc-label", "", ...m.stats && !m.dead ? [statsOf(m.stats)] : [], make("cc-name", m.name)));
        q.el.classList.toggle("dead", !!m.dead);
      }
      q.el.style.left = pct(m.x, MAP.x);
      q.el.style.top = pct(m.y, MAP.y);
      // Not on top of the user's own marker.
      const dx = me ? (me.x - m.x) / MAP.size * stage.offsetWidth : 1e9, dy = me ? (me.y - m.y) / MAP.size * stage.offsetHeight : 0;
      q.el.classList.toggle("below", Math.abs(dx) < 80 && dy < 4 && dy > -95);
      if (q.el.parentNode !== stage) stage.append(q.el);
    }
    for (const [k, q] of mates) if (!seen.has(k)) {
      q.el.remove();
      mates.delete(k);
    }
  };
  ipcRenderer.on("site:live", (_e, d) => {
    now = d;
    drawLive();
  });
  // Everybody else comes from the page: its own "refresh now" button, as often as the page asks for the drops.
  let next = 0, refused = 0;
  try {
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (e.name.includes("/map/page.json")) {
        refused = e.responseStatus >= 400 ? Math.min(refused + 1, 6) : 0;
        if (refused) next = Date.now() + 15e3 * 2 ** (refused - 1);
      }
    }).observe({ type: "resource" });
  } catch {
  }
  const refresh = () => {
    const ring = document.querySelector(".lm-ring:not(.paused, .uav, [disabled])");
    if (!ring || Date.now() < next || !document.documentElement.classList.contains("cc-map")) return;
    next = Date.now() + 5e3;
    ring.click();
  };
  ipcRenderer.on("site:pin", (_e, p) => {
    pin = p;
    draw();
  });
  setInterval(() => {
    if (document.hidden || !location.pathname.startsWith("/map")) return;
    draw();
    drawLive();
    if (now) refresh();
    // The server the page itself has selected.
    const name = document.querySelector(".lm-srv.on .nm")?.textContent.trim() || "";
    if (name && name !== shown) ipcRenderer.send("site:server", shown = name);
    // Starts as large as the screen allows.
    const v = document.querySelector(".lm-viewport"), s = v?.querySelector(".lm-stage");
    if (!s || !document.documentElement.classList.contains("cc-map") || fitted === v) return;
    const r = v.getBoundingClientRect();
    if (s.offsetHeight * 1.15 <= v.clientHeight && s.offsetWidth * 1.15 <= v.clientWidth) zoom(v, -1, r.x + r.width / 2, r.y + r.height / 2);
    else fitted = v;
  }, 250);
  window.addEventListener("wheel", (e) => {
    const v = view(e);
    if (!v || !e.isTrusted || e.ctrlKey || !e.deltaY) return;
    e.preventDefault();
    e.stopPropagation();
    fitted = v;
    zoom(v, e.deltaY, e.clientX, e.clientY);
  }, { capture: true, passive: false });
  window.addEventListener("pointerdown", (e) => {
    const v = view(e), r = v?.getBoundingClientRect();
    down = v && e.isTrusted && e.button === 0 && !e.target.closest("button, a") && e.clientX < r.left + v.clientLeft + v.clientWidth && e.clientY < r.top + v.clientTop + v.clientHeight ? { x: e.clientX, y: e.clientY, v } : null;
  }, true);
  window.addEventListener("pointerup", (e) => {
    const d = down, r = d?.v.querySelector(".lm-stage")?.getBoundingClientRect();
    down = null;
    if (!r || Math.hypot(e.clientX - d.x, e.clientY - d.y) >= 6) return;
    const u = (e.clientX - r.left) / r.width, w = (e.clientY - r.top) / r.height;
    if (!(u >= 0 && u <= 1 && w >= 0 && w <= 1)) return;
    pin = { x: u * MAP.size + MAP.x, y: w * MAP.size + MAP.y };
    ipcRenderer.send("site:waypoint", "set", pin);
    draw();
  }, true);
  window.addEventListener("contextmenu", (e) => {
    if (!view(e)) return;
    e.preventDefault();
    pin = null;
    ipcRenderer.send("site:waypoint", "clear", null);
    draw();
  }, true);
}
`;
/* main */
rep("main", "const denSite = new DenSite();\n", `const denSite = new DenSite();
const HUB_ORIGIN = "https://den.dinoden.gg";
/** Closed for longer than this: the page is unloaded. */
const HUB_KEEP_MS = 6e4;
/** Only the map, over the whole panel. Without the map (signed out, hidden) the page stays as it is. */
const GROUP_CSS = \`
.cc-group { position: fixed; left: 28px; top: 74px; z-index: 60; box-sizing: border-box; width: 236px; max-height: calc(100vh - 100px); overflow: hidden; pointer-events: none; display: flex; flex-direction: column; gap: 6px; padding: 10px; border-radius: 6px; background: rgba(11,9,18,.88); border: 1px solid rgba(139,92,246,.45); font: 700 13px/1.1 Rajdhani, Archivo, Inter, "Segoe UI", sans-serif; color: #fff; letter-spacing: normal; text-transform: none; text-align: left; }
.cc-group.right { left: auto; right: 14px; top: 320px; max-height: calc(100vh - 560px); }
.cc-group-head { display: flex; justify-content: space-between; align-items: center; font-size: 12px; letter-spacing: .08em; color: #c4b5fd; }
.cc-count { color: #fff; }
.cc-row { display: block; padding: 7px 8px; border-radius: 4px; background: rgba(255,255,255,.05); }
.cc-row.dead { opacity: .5; }
.cc-row-name { display: flex; align-items: baseline; gap: 6px; }
.cc-row-name > span:first-child { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.cc-you { flex: none; font-size: 11px; color: #a78bfa; }
.cc-none { display: block; margin-top: 4px; font-size: 11px; font-weight: 500; color: rgba(255,255,255,.55); }
.cc-row .cc-stats { margin-top: 6px; padding: 0; border: 0; background: none; font-size: 13px; }
.cc-row .cc-stats svg { width: 13px; height: 13px; }
.cc-row .cc-track { height: 7px; }
.cc-val { width: 22px; text-align: right; }
.cc-stats { box-sizing: border-box; min-width: 96px; padding: 5px 6px; border-radius: 4px; background: rgba(11,9,18,.92); border: 1px solid rgba(196,181,253,.25); display: flex; flex-direction: column; gap: 4px; }
.cc-stats svg { width: 10px; height: 10px; flex: none; display: block; }
.cc-bar { display: flex; align-items: center; gap: 4px; }
.cc-track { flex: 1; height: 5px; border-radius: 1px; overflow: hidden; background: rgba(255,255,255,.16); }
.cc-track > span { display: block; height: 100%; }
.cc-nums { display: flex; justify-content: space-between; gap: 6px; }
.cc-num { display: flex; align-items: center; gap: 2px; }
.cc-num.low { color: #ff7b7b; }
\`;
/** You and your group, for the list at the side of a map. Empty when alone. */
function groupRows() {
  const p = selfPayload(), local = p.local || null, me = local || p, own = String(live.self.steamId ?? auth.getUser()?.steamId ?? "-");
  const list = (live.self.online ? groupStats.allies().group || [] : local?.group || []).filter((m) => m && String(m.steamId) !== own).slice(0, 12);
  if (!me.online || !list.length) return [];
  const st = Object.fromEntries(VITAL_KEYS.map((k) => [k, typeof me[k] === "number" ? Math.round(Math.max(0, Math.min(1, me[k])) * 100) : null]));
  const name = (live.self.online ? live.self.playerName || live.self.name || auth.getUser()?.username : yellowtonesLive.myName) || "You";
  return [{ key: "me", me: true, name: String(name).slice(0, 40), stats: Object.values(st).some((v) => v != null) ? st : null }, ...list.map((m) => ({ key: String(m.steamId ?? m.name), name: String(m.name ?? "").slice(0, 40), dead: !!m.isDead, stats: m.stats || null }))];
}
const HUB_MAP_CSS = GROUP_CSS + \`
body:has(.lm-sec) :is(.hdr, .ftr, .drawer, .lm-hero, .lm-stats, .lm-foot, .lm-legend) { display: none !important; }
.lm-sec { position: fixed !important; inset: 0 !important; z-index: 40; margin: 0 !important; padding: 8px 0 !important; overflow: hidden; background: #0b0f0d; }
html:has(.lm-sec) { overflow: hidden !important; }
.lm-sec .lm-right button:has(+ .lm-ring), .lm-sec .lm-ring { display: none !important; }
html.cc-live .lm-me { left: var(--cc-x) !important; top: var(--cc-y) !important; }
.cc-mate { position: absolute; z-index: 2; width: 0; height: 0; pointer-events: none; font: 700 11px/1 Rajdhani, Archivo, Inter, sans-serif; color: #fff; }
.cc-mate::before { content: ""; position: absolute; left: -22px; top: -22px; width: 44px; height: 44px; border-radius: 50%; background: radial-gradient(circle, rgba(190,228,255,.95), rgba(90,175,255,.6) 40%, rgba(40,120,255,0) 70%); }
.cc-mate::after { content: ""; position: absolute; left: -6px; top: -6px; width: 12px; height: 12px; box-sizing: border-box; border-radius: 50%; background: #f0f9ff; border: 2px solid rgba(0,0,0,.75); }
.cc-mate.dead { opacity: .45; }
.cc-label { position: absolute; bottom: 11px; left: 0; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 3px; z-index: 1; }
.cc-mate.below .cc-label { bottom: auto; top: 11px; }
.cc-name { white-space: nowrap; font-size: 12px; text-shadow: 0 0 3px #000, 0 0 3px #000, 0 1px 2px #000; }
/* The map always follows the server the user plays on: no links to the others, no panel that only says where the drops are. */
.lm-sec :is(.lm-dp-where, .lm-dp-box:has(.lm-dp-others)), .lm-sec .lm-dp:has(.lm-dp-off), .lm-sec:has(.lm-dp-off) .lm-dropbtn { display: none !important; }
.lm-sec .lm-main:has(.lm-dp-off) { grid-template-columns: minmax(0, 1fr) !important; }
.lm-sec .lm-wrap { max-width: none !important; width: auto !important; margin: 0 !important; padding: 0 10px !important; }
.lm-sec .lm-card { padding: 8px !important; }
.lm-sec .lm-viewport { height: calc(100vh - 84px); max-height: none !important; }
.lm-sec .lm-stage { margin: 0 auto; }
.lm-sec .lm-dp { top: 0 !important; max-height: calc(100vh - 16px) !important; }
\`;
/** The Dino Den's player site: second tab of the F1 panel, and its live map on M. */
class DenHub {
  timer = null;
  win = null;
  view = null;
  /** "map" (M) or "site" (F1). */
  where = "";
  /** "" = closed, "loading", "ready" (page shown in the overlay) or "failed". */
  panel = "";
  /** What the page was opened for: "site" or "map:EU2". */
  page = "";
  /** Server the map page really shows, as it says itself. */
  shown = "";
  /** Where the user was on the site. */
  last = "/";
  /** Tab of the F1 panel. */
  tab = "crates";
  loaded = false;
  signingIn = false;
  since = 0;
  idleAt = 0;
  liveMap() {
    return settings.get().general.denLiveMap !== false;
  }
  /** "EU#2" -> "EU2", as in the address of the map. */
  server() {
    const m = /\\\\b([A-Z]{2})\\\\s*#?\\\\s*(\\\\d{1,2})\\\\b/i.exec(live.self.serverName || localPosition.server().name || "");
    return m ? m[1].toUpperCase() + Number(m[2]) : "";
  }
  runtime() {
    return { panel: this.panel, where: this.where, tab: this.tab, server: this.server(), shown: this.shown };
  }
  /** Called whenever the overlay's mode changes. */
  follow(mode) {
    const den = !!localPosition.server().den;
    if (mode === "map" && den && this.liveMap()) this.openPanel("map");
    else if (mode === "crates" && this.tab === "site") this.openPanel("site");
    else this.closePanel();
  }
  act(action) {
    if (action === "map:live" || action === "map:client") settings.patch("general", { denLiveMap: action === "map:live" });
    else if (action === "tab:site" || action === "tab:crates") this.tab = action.slice(4);
    else if (action === "retry") this.closePanel();
    else return;
    this.follow(overlayMode);
    if (overlayMode === "crates" && this.tab === "crates") denSite.openPanel();
    else denSite.closePanel();
    if (!this.panel && !denSite.panel && overlayMode !== "none") overlayWin?.webContents.focus();
    syncOverlay();
  }
  openPanel(where) {
    const page = where === "map" ? "map:" + this.server() : "site";
    if (this.panel && this.panel !== "failed" && this.page === page) return;
    this.closePanel();
    if (this.signingIn) this.close();
    this.where = where;
    this.panel = "loading";
    this.since = Date.now();
    if (!this.timer) this.timer = setInterval(() => this.supervise(), 1e3);
    if (this.win && this.page === page && this.onServer()) {
      if (this.loaded) this.attach();
      return;
    }
    this.page = page;
    this.shown = "";
    const url = HUB_ORIGIN + (where === "site" ? this.last : "/map" + (this.server() ? "?server=" + this.server() : ""));
    if (!this.win) return this.open(url);
    this.loaded = false;
    this.view.webContents.loadURL(url).catch(() => {
    });
  }
  /** The user may have picked another server on the page. */
  onServer() {
    return this.where !== "map" || !this.shown || !this.server() || this.shown === this.server();
  }
  onShown(name) {
    this.shown = String(name).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
    this.sendLive();
    if (this.where === "map") console.log("[Den hub] page shows", this.shown, "playing on", this.server() || "?");
    syncOverlay();
  }
  closePanel() {
    if (!this.panel) return;
    this.detach();
    this.panel = "";
    this.where = "";
    this.idleAt = Date.now();
    hotkeys.setTypingFocus(false);
  }
  stop() {
    clearInterval(this.timer);
    this.timer = null;
    this.close();
  }
  close() {
    const w = this.win, v = this.view;
    this.detach();
    this.win = null;
    this.view = null;
    this.page = "";
    this.loaded = false;
    this.signingIn = false;
    if (v && !v.webContents.isDestroyed()) v.webContents.close();
    if (w && !w.isDestroyed()) w.destroy();
  }
  /** The live map falls back to the client's own one, the F1 tab offers to try again. */
  fail(why) {
    console.warn("[Den hub]", why);
    if (this.panel) this.panel = "failed";
    this.close();
    syncOverlay();
  }
  attach() {
    if (!this.view || !overlayWin || overlayWin.isDestroyed()) return;
    this.win.contentView.removeChildView(this.view);
    overlayWin.contentView.addChildView(this.view);
    this.panel = "ready";
    this.layout();
    this.view.webContents.setAudioMuted(false);
    this.view.webContents.focus();
    this.sendPin();
    this.sendLive();
    if (this.where === "map") console.log("[Den hub] live map shown", this.server());
    syncOverlay();
  }
  detach() {
    if (this.panel !== "ready" || !this.view) return;
    this.panel = "loading";
    if (!this.view.webContents.isDestroyed()) this.view.webContents.send("site:live", null);
    if (overlayWin && !overlayWin.isDestroyed()) overlayWin.contentView.removeChildView(this.view);
    if (!this.view.webContents.isDestroyed()) this.view.webContents.setAudioMuted(true);
    if (this.win && !this.win.isDestroyed()) {
      this.win.contentView.addChildView(this.view);
      this.fit();
    }
  }
  layout() {
    if (this.panel !== "ready" || !overlayWin || overlayWin.isDestroyed()) return;
    const [width, height] = overlayWin.getContentSize();
    this.view.setBounds({ x: 0, y: SITE_MAP_BAR, width, height: Math.max(1, height - SITE_MAP_BAR) });
  }
  fit() {
    if (!this.win || this.win.isDestroyed() || !this.view || this.panel === "ready") return;
    const [width, height] = this.win.getContentSize();
    this.view.setBounds({ x: 0, y: 0, width, height });
  }
  /** Own place and group on the live map, as soon as the client knows them. */
  sendLive() {
    if (this.panel !== "ready" || this.where !== "map" || !this.view || this.view.webContents.isDestroyed()) return;
    const here = live.self.online && (!this.shown || !this.server() || this.shown === this.server());
    const at = (p) => p && Number.isFinite(p.x) && Number.isFinite(p.y) ? { x: p.x, y: p.y } : null, me = here ? at(live.self.position) : null, own = String(live.self.steamId ?? auth.getUser()?.steamId ?? "-");
    const mates = !here ? [] : (groupStats.allies().group || []).filter((m) => m && at(m.position) && String(m.steamId) !== own).slice(0, 20).map((m) => ({ key: String(m.steamId ?? m.name), name: String(m.name ?? "").slice(0, 40), ...at(m.position), dead: !!m.isDead, stats: m.stats || null }));
    this.view.webContents.send("site:live", { me, mates, rows: groupRows() });
  }
  /** The waypoint may come from the client's own map. */
  async sendPin() {
    const v = this.view, p = await overlayWin.webContents.executeJavaScript("window.ccmWaypointWorld?.() ?? null").catch(() => null);
    if (v && v === this.view && !v.webContents.isDestroyed()) v.webContents.send("site:pin", p);
  }
  /** Discord or Steam sign-in, in a normal window with a title bar. */
  signIn(url) {
    if (this.signingIn) return;
    const back = overlayMode;
    setOverlayMode("none");
    this.close();
    this.signingIn = true;
    this.back = back;
    this.open(url);
    this.win.setAlwaysOnTop(true);
    this.win.center();
    this.win.show();
    this.win.focus();
  }
  supervise() {
    if (this.signingIn) return;
    const now = Date.now();
    if (this.panel) {
      if (this.panel === "loading" && now - this.since > DEN_LOAD_MS) this.fail("timeout");
      // The server became known, or changed, with the map open.
      else if (this.panel === "ready" && this.where === "map" && this.server() && this.page !== "map:" + this.server()) {
        this.openPanel("map");
        syncOverlay();
      }
      return;
    }
    if (this.win && (now - this.idleAt > HUB_KEEP_MS || !gameWindow.state.found)) this.close();
  }
  open(url) {
    const win = new electron.BaseWindow({
      width: 1100,
      height: 820,
      show: false,
      title: "The Dino Den: sign in",
      icon: iconPath(),
      autoHideMenuBar: true
    });
    const view = new electron.WebContentsView({
      webPreferences: { preload: path.join(__dirname, "../preload/site.js"), partition: "persist:den-site", sandbox: true, contextIsolation: true, nodeIntegration: false }
    });
    this.win = win;
    this.view = view;
    this.loaded = false;
    win.contentView.addChildView(view);
    this.fit();
    win.on("resize", () => this.fit());
    const wc = view.webContents;
    wc.setAudioMuted(true);
    // Full screen would resize the overlay itself.
    wc.session.setPermissionRequestHandler((_wc, p, cb) => cb(p === "clipboard-sanitized-write"));
    wc.on("before-input-event", (e, input) => {
      if (!this.panel || input.type !== "keyDown" || input.key !== "Escape") return;
      e.preventDefault();
      setOverlayMode("none");
    });
    let broken = false;
    wc.on("did-start-navigation", (d) => {
      if (d.isMainFrame && !d.isSameDocument) broken = false;
    });
    const here = () => {
      try {
        const u = new URL(wc.getURL());
        return u.origin === HUB_ORIGIN && !u.pathname.startsWith("/auth/") ? u : null;
      } catch {
        return null;
      }
    };
    const seen = () => {
      const u = here();
      if (u && this.view === view && this.page === "site") this.last = u.pathname + u.search;
    };
    wc.on("did-navigate", seen);
    wc.on("did-navigate-in-page", (_e, _url, main) => main && seen());
    wc.on("dom-ready", () => {
      // Also sent for the browser's own error page.
      if (this.view !== view || broken || !here()) return;
      if (this.signingIn) {
        // Back on the site: signed in.
        console.log("[Den hub] sign-in finished");
        const back = this.back;
        this.close();
        if (back === "map" || back === "crates") setOverlayMode(back);
        return;
      }
      if (this.page.startsWith("map:")) {
        wc.insertCSS(HUB_MAP_CSS).catch(() => {
        });
        wc.executeJavaScript('document.documentElement.classList.add("cc-map")').catch(() => {
        });
      }
      this.loaded = true;
      if (this.panel === "loading") this.attach();
      else this.sendPin();
      this.sendLive();
    });
    wc.on("did-fail-load", (_e, code, text, _url, main) => {
      if (this.view !== view || !main || code === -3) return;
      broken = true;
      // While signing in the window shows the browser's own error page.
      if (!this.signingIn) this.fail(text);
    });
    wc.on("render-process-gone", (_e, d) => {
      if (this.view === view) this.fail(d.reason);
    });
    wc.setWindowOpenHandler(({ url: to }) => {
      if (to.startsWith(HUB_ORIGIN + "/") && !to.startsWith(HUB_ORIGIN + "/auth/")) void wc.loadURL(to).catch(() => {
      });
      else if (/^https:\\\\/\\\\//i.test(to)) void electron.shell.openExternal(to);
      return { action: "deny" };
    });
    const guard = (e) => {
      if (e.isMainFrame === false) return;
      let u = null;
      try {
        u = new URL(e.url);
      } catch {
      }
      if (u?.protocol === "https:") {
        if (u.origin === HUB_ORIGIN) {
          if (this.signingIn || !/^\\\\/auth\\\\/(discord|steam)/.test(u.pathname)) return;
          // "Sign in" on the page itself.
          e.preventDefault();
          return setImmediate(() => this.signIn(u.href));
        }
        if (this.signingIn && /(^|\\\\.)(dinoden\\\\.gg|discord\\\\.com|steamcommunity\\\\.com|steampowered\\\\.com)$/.test(u.hostname)) return;
        if (this.panel === "ready") void electron.shell.openExternal(u.href);
      }
      e.preventDefault();
    };
    wc.on("will-navigate", guard);
    wc.on("will-redirect", guard);
    win.on("closed", () => {
      if (this.win !== win) return;
      this.win = null;
      this.view = null;
      this.page = "";
      this.loaded = false;
      this.signingIn = false;
      if (!wc.isDestroyed()) wc.close();
    });
    wc.loadURL(url).catch(() => {
    });
  }
}
const denHub = new DenHub();
`.replaceAll("\\\\", "\\"));
rep("main", '  if (mode === "crates") denSite.openPanel();\n  else denSite.closePanel();\n', '  if (mode === "crates" && denHub.tab === "crates") denSite.openPanel();\n  else denSite.closePanel();\n  denHub.follow(mode);\n');
rep("main", '    if (denSite.panel === "ready") denSite.view.webContents.focus();\n', '    if (denSite.panel === "ready") denSite.view.webContents.focus();\n    if (denHub.panel === "ready") denHub.view.webContents.focus();\n');
rep("main", "crates: denSite.runtime(), rain:", "crates: denSite.runtime(), hub: denHub.runtime(), rain:");
rep("main", "    denSite.layout();\n", "    denSite.layout();\n    denHub.layout();\n");
rep("main", "function sendAll(channel, payload, exceptWebContentsId) {\n", `function sendAll(channel, payload, exceptWebContentsId) {
  if (channel === "live:self" || channel === "live:allies") {
    denHub.sendLive();
    yellowtonesLive.sendGroup();
  }
`);
rep("main", "  detachMap() {\n    if (this.map !== \"ready\" || !this.view) return;\n", `  /** List of the group at the side of the site's map. */
  sendGroup(off) {
    if (this.map !== "ready" || !this.view || this.view.webContents.isDestroyed()) return;
    this.view.webContents.send("site:live", off ? null : { rows: groupRows() });
  }
  detachMap() {
    if (this.map !== "ready" || !this.view) return;
    this.sendGroup(true);
`);
rep("main", '    console.log("[Yellowtones] map shown");\n', '    console.log("[Yellowtones] map shown");\n    this.sendGroup();\n');
rep("main", "insertCSS(YT_MAP_CSS", "insertCSS(YT_MAP_CSS + GROUP_CSS");
rep("main", "    denSite.stop();\n", "    denSite.stop();\n    denHub.stop();\n");
rep("main", 'if (e.sender !== yellowtonesLive.view?.webContents || !', 'if (![yellowtonesLive.view?.webContents, denHub.view?.webContents].includes(e.sender) || !');
rep("main", '  electron.ipcMain.on("site:typing",', '  electron.ipcMain.on("site:server", (e, name) => {\n    if (e.sender === denHub.view?.webContents) denHub.onShown(name);\n  });\n  electron.ipcMain.on("site:typing",');
rep("main", 'if (yellowtonesLive.map === "ready" || denSite.panel === "ready") hotkeys', 'if (yellowtonesLive.map === "ready" || denSite.panel === "ready" || denHub.panel === "ready") hotkeys');
rep("main", '  electron.ipcMain.handle("overlay:crates", (_e, action) => {\n', '  electron.ipcMain.handle("overlay:hub", (_e, action) => denHub.act(action));\n  electron.ipcMain.handle("overlay:crates", (_e, action) => {\n    if (action === "signIn") denHub.tab = "crates";\n');
rep("pre", '    crates: (action) => electron.ipcRenderer.invoke("overlay:crates", action),\n', '    crates: (action) => electron.ipcRenderer.invoke("overlay:crates", action),\n    hub: (action) => electron.ipcRenderer.invoke("overlay:hub", action),\n');
/* overlay: F1 tabs, bar above the live map, button on the client's own map */
rep("ov", "function ccmSiteWaypoint({ op, x, y }) {", `window.ccmWaypointWorld = () => ccmWaypoint ? ccmImageToWorld(ccmWaypoint.u, ccmWaypoint.v) : null;
function ccmSiteWaypoint({ op, x, y }) {`);
rep("ov", 'const CratesFrame = /* @__PURE__ */ defineComponent({\n  __name: "CratesFrame",\n  props: { crates: Object },', `const hubAct = (a) => void window.crackedClient.overlay.hub(a);
const HubTab = (label, on, action) => createVNode("button", { type: "button", class: "px-3 text-sm", style: { height: "40px", borderBottom: on ? "2px solid #a78bfa" : "2px solid transparent", color: on ? "#fff" : "rgba(255,255,255,0.55)", fontWeight: on ? 700 : 500 }, onClick: () => on || hubAct(action) }, label);
const LiveMapFrame = /* @__PURE__ */ defineComponent({
  __name: "LiveMapFrame",
  props: { hub: Object },
  emits: ["close"],
  setup(props, { emit }) {
    return () => createVNode("div", { class: "pointer-events-auto absolute inset-0 text-white", style: { background: "#0d0a16" } }, [
      createVNode("div", { class: "flex items-center justify-between px-4", style: { height: "40px", borderBottom: "1px solid rgba(139,92,246,0.45)" } }, [
        createVNode("div", { class: "flex items-center gap-2 text-sm" }, [createVNode("b", null, "Live map"), createVNode("b", { style: { color: "#a78bfa" } }, props.hub.shown || props.hub.server || ""), props.hub.shown && props.hub.server ? createVNode("span", { class: "text-xs", style: { color: props.hub.shown === props.hub.server ? "#4ade80" : "#fbbf24" } }, props.hub.shown === props.hub.server ? "your server" : \`you are on \${props.hub.server}\`) : null, createVNode("span", { class: "text-xs text-white/45" }, \`click = ping, right click = clear, wheel = zoom\`)]),
        createVNode("div", { class: "flex items-center gap-3" }, [
          createVNode("button", { type: "button", class: "btn !px-3 !py-1 text-xs", title: "M opens the client's own map from now on", onClick: () => hubAct("map:client") }, "Switch to client map"),
          createVNode("button", { type: "button", class: "btn btn-ghost !px-3 !py-1 text-xs", onClick: () => emit("close") }, [createVNode(X, { class: "h-3.5 w-3.5" }), createTextVNode(" Close (Esc)")])
        ])
      ]),
      props.hub.panel === "ready" ? null : createVNode("div", { class: "absolute inset-x-0 top-1/2 text-center text-sm text-white/60" }, "Loading the live map\\u2026")
    ]);
  }
});
const CratesFrame = /* @__PURE__ */ defineComponent({
  __name: "CratesFrame",
  props: { crates: Object, hub: Object },`);
rep("ov", 'const c = props.crates || {}, known = c.cc != null;', 'const c = props.crates || {}, hub = props.hub || {}, site = hub.tab === "site", panel = site ? hub.panel : c.panel, known = c.cc != null;');
rep("ov", '          createVNode("div", { class: "flex items-center gap-2 text-sm" }, [createVNode("b", null, "Crates"), createVNode("span", { class: "text-xs text-white/45" }, "main.dinoden.gg")]),', '          createVNode("div", { class: "flex items-center gap-1" }, [HubTab("Main", !site, "tab:crates"), HubTab("The Den", site, "tab:site"), createVNode("span", { class: "ml-2 text-xs text-white/45" }, site ? "den.dinoden.gg" : "main.dinoden.gg")]),');
rep("ov", '            c.signedIn === false ? createVNode("button"', '            c.signedIn === false && !site ? createVNode("button"');
rep("ov", '        c.panel === "ready" ? null :', '        panel === "ready" ? null :');
rep("ov", 'c.panel === "failed" ? [createVNode("div", { class: "mb-3" }, "The crates page could not be loaded."), createVNode("button", { type: "button", class: "btn !px-3 !py-1 text-xs", onClick: () => act("retry") }, "Try again")] : "Loading the crates\\u2026")', 'panel === "failed" ? [createVNode("div", { class: "mb-3" }, "The page could not be loaded."), createVNode("button", { type: "button", class: "btn !px-3 !py-1 text-xs", onClick: () => site ? hubAct("retry") : act("retry") }, "Try again")] : site ? "Loading den.dinoden.gg\\u2026" : "Loading main.dinoden.gg\\u2026")');
rep("ov", '          crates: runtime.value.crates,\n          onClose: closeMode\n        }, null, 8, ["crates"])', '          crates: runtime.value.crates,\n          hub: runtime.value.hub,\n          onClose: closeMode\n        }, null, 8, ["crates", "hub"])');
rep("ov", ': mode.value === "map" ? (openBlock(), createBlock(_sfc_main$a, {', ': mode.value === "map" && runtime.value.hub?.where === "map" && ["loading", "ready"].includes(runtime.value.hub.panel) ? (openBlock(), createBlock(LiveMapFrame, { key: 11, hub: runtime.value.hub, onClose: closeMode }, null, 8, ["hub"])) : mode.value === "map" ? (openBlock(), createBlock(_sfc_main$a, {');
rep("ov", '                V("button", { type: "button", class: "ccm-map-btn-ghost ccm-btn-sm", title: "Close (Esc)"', '                props.self.server?.den ? V("button", { type: "button", class: "ccm-map-btn-ghost ccm-btn-sm", title: "The Dino Den\'s live map; M opens it from now on", onClick: () => window.crackedClient.overlay.hub("map:live") }, "Live map") : null,\n                V("button", { type: "button", class: "ccm-map-btn-ghost ccm-btn-sm", title: "Close (Esc)"');
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("den hub ok");
