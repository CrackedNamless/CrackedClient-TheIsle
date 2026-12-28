// Yellowtones: a marker placed on its map becomes the waypoint of the minimap (line, arrow, distance); Prime Elder asked more often; one waypoint per server. Usage: node ytping.mjs <src> (after perserver.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", pre: "out/preload/index.js", site: "out/preload/site.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
/* page: the site keeps its markers in localStorage; its card shows the place of the marker that was clicked */
T.site += `
// Yellowtones map: tells the client which marker was placed, clicked or deleted.
if (location.origin === "https://yellowtones.com" && location.pathname.startsWith("/map")) {
  const read = () => {
    try {
      const l = JSON.parse(localStorage.getItem("yt-map-markers") || "[]");
      return Array.isArray(l) ? l.filter((m) => m && Number.isFinite(m.x) && Number.isFinite(m.y)) : [];
    } catch {
      return [];
    }
  };
  let known = read();
  const send = (op, m) => ipcRenderer.send("site:waypoint", op, m ? { x: m.x, y: m.y } : null);
  // One click on the map is enough, like on the client's own map (a drag is not a click).
  let down = null, clicked = false;
  const onMap = (e) => e.isTrusted && e.button === 0 && !!e.target?.matches?.("canvas[data-map]");
  window.addEventListener("pointerdown", (e) => {
    down = onMap(e) ? { x: e.clientX, y: e.clientY } : null;
    // With a card open the page would only close it: closed first, so every click counts.
    const card = down && document.querySelector("[data-card]");
    if (card && !card.hidden) [...card.querySelectorAll("button")].find((b) => b.textContent.trim() === "\\u00d7")?.click();
  }, true);
  window.addEventListener("click", (e) => {
    clicked = onMap(e) && !!down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6;
  }, true);
  const check = () => {
    const spot = clicked;
    clicked = false;
    const now = read(), added = now.filter((m) => !known.some((k) => k.id === m.id)), gone = known.filter((k) => !now.some((m) => m.id === k.id));
    known = now;
    for (const m of gone) send("remove", m);
    if (added.length) return send("set", added[added.length - 1]);
    // A place on the map or an existing marker (its card has a Delete button) was clicked.
    const card = document.querySelector("[data-card]");
    if (!card || card.hidden || !spot && !card.querySelector(".card-actions .btn--light")) return;
    const at = /Lat (-?[\\d,]+) \\u00b7 Long (-?[\\d,]+)/.exec(card.querySelector(".card-where")?.textContent || "");
    if (!at) return;
    const [y, x] = at.slice(1).map((v) => Number(v.replace(/,/g, "")));
    const m = now.find((k) => Math.round(k.x) === x && Math.round(k.y) === y);
    if (m || spot) send("set", m || { x, y });
  };
  const later = () => setTimeout(check, 60);
  for (const e of ["click", "pointerup", "keyup"]) window.addEventListener(e, later, true);
  window.addEventListener("contextmenu", (e) => {
    if (!e.target?.matches?.("canvas[data-map]")) return;
    e.preventDefault();
    send("clear");
  }, true);
}
`;
rep("main", `  electron.ipcMain.on("site:typing", (_e, v) => {`, `  electron.ipcMain.on("site:waypoint", (e, op, m) => {
    if (e.sender !== yellowtonesLive.view?.webContents || !["set", "remove", "clear"].includes(op)) return;
    if (op !== "clear" && !(Number.isFinite(m?.x) && Number.isFinite(m?.y))) return;
    overlayWin?.webContents.send("overlay:waypoint", { op, x: Number(m?.x) || 0, y: Number(m?.y) || 0 });
  });
  electron.ipcMain.on("site:typing", (_e, v) => {`);
rep("pre", `    onRuntime: (cb) => on("overlay:runtime", cb)
  },`, `    onRuntime: (cb) => on("overlay:runtime", cb),
    onWaypoint: (cb) => on("overlay:waypoint", cb)
  },`);
/* overlay: same waypoint as the client's own map */
rep("ov", `const _sfc_main$a = /* @__PURE__ */ defineComponent({
  __name: "FullMap",`, `function ccmSetWaypoint(wp) {
  ccmWaypoint = wp;
  ccmSavePrefs({ ...ccmLoadPrefs(), waypoint: wp });
  window.dispatchEvent(new CustomEvent("ccm:waypoint", { detail: wp }));
}
function ccmSiteWaypoint({ op, x, y }) {
  if (op === "clear") return ccmSetWaypoint(null);
  const p = worldToImage(x, y), at = { u: p.u, v: p.v };
  if (op === "set") return ccmSetWaypoint(at);
  if (ccmWaypoint && Math.abs(ccmWaypoint.u - at.u) < 1e-5 && Math.abs(ccmWaypoint.v - at.v) < 1e-5) ccmSetWaypoint(null);
}
/** Each server keeps its own waypoint. */
const CCM_WAYPOINTS_KEY = "ccm:waypoints";
function ccmSwitchWaypoint(from, to) {
  let all = {};
  try {
    all = JSON.parse(localStorage.getItem(CCM_WAYPOINTS_KEY) || "{}") || {};
  } catch {
  }
  if (ccmWaypoint) all[from] = ccmWaypoint;
  else delete all[from];
  try {
    localStorage.setItem(CCM_WAYPOINTS_KEY, JSON.stringify(all));
  } catch {
  }
  const next = all[to];
  ccmSetWaypoint(next && typeof next.u === "number" && typeof next.v === "number" ? next : null);
}
const _sfc_main$a = /* @__PURE__ */ defineComponent({
  __name: "FullMap",`);
rep("ov", `    onMounted(async () => {
      runtime.value = await window.crackedClient.overlay.runtime();
      window.crackedClient.overlay.onRuntime((r) => {
        runtime.value = r;
      });
      voice.value`, `    watch(() => st.s.overlay.layoutKey, (to, from) => {
      if (from && to) ccmSwitchWaypoint(from, to);
    });
    onMounted(async () => {
      window.crackedClient.overlay.onWaypoint(ccmSiteWaypoint);
      runtime.value = await window.crackedClient.overlay.runtime();
      window.crackedClient.overlay.onRuntime((r) => {
        runtime.value = r;
      });
      voice.value`);
/* Prime Elder, growth and mutations: the page itself asks once a minute */
rep("main", "const YT_JOIN_MS = 6e5;", "const YT_JOIN_MS = 6e5;\n/** How often to ask for the dinosaur (Prime Elder, growth, mutations) while playing there. */\nconst YT_DINO_MS = 15e3;\nconst YT_DINO_PAUSE_MS = 12e4;");
rep("main", "  wasInWorld = false;\n  enteredAt = 0;\n", "  wasInWorld = false;\n  enteredAt = 0;\n  dinoAt = 0;\n");
rep("main", `  /** Field names only (no values), once per kind`, `  /** Through the page, so with its sign-in; the answer arrives in onAnswer like the page's own. */
  askDino() {
    const now = Date.now();
    if (!this.isOn() || !this.view || !this.proven || this.signingIn || !this.loaded || now - this.dinoAt < YT_DINO_MS) return;
    if (!gameWindow.state.found || !localPosition.inWorld || !localPosition.tracking()) return;
    this.dinoAt = now;
    this.view.webContents.executeJavaScript('fetch("/api/dino", { cache: "no-store" }).then(() => true, () => false)').catch(() => {
    });
  }
  /** Field names only (no values), once per kind`);
rep("main", "    if (!this.isOn()) return;\n    if (kind === \"me\") {", "    if (!this.isOn()) return;\n    if (kind === \"dino\") {\n      this.dinoAt = Date.now();\n      if (status !== 200 && status !== 401) {\n        // Too many requests or a fault of the site: leave it alone for a while.\n        this.dinoAt += YT_DINO_PAUSE_MS;\n        console.warn(\"[Yellowtones] dino: HTTP\", status);\n      }\n    }\n    if (kind === \"me\") {");
rep("main", "    this.wasOn = on;\n    if (this.map) {", "    this.wasOn = on;\n    this.askDino();\n    if (this.map) {");
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("ytping ok");
