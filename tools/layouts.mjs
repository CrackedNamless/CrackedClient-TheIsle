// One overlay layout per server. Usage: node layouts.mjs <src> (after menu.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", idx: "out/renderer/assets/index-B4mhdEDq.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
rep("main", "class SettingsStore extends node_events.EventEmitter {", `const LAYOUTS_FILE = () => path.join(electron.app.getPath("userData"), "layouts.json");
// Overlay settings that stay the same on every server; everything else belongs to the server's layout.
const LAYOUT_SHARED = ["enabled", "otherServers", "yellowtonesLive", "yellowtonesLinked", "layoutKey", "layoutName"];
const LAYOUT_SETTLE_MS = 2e4;
const LAYOUT_MAX = 60;
const pickLayout = (o) => structuredClone(Object.fromEntries(Object.entries(o).filter(([k]) => !LAYOUT_SHARED.includes(k)).sort(([a], [b]) => a < b ? -1 : 1)));
const normName = (name) => String(name || "").toLowerCase().replace(/[^\\p{L}\\p{N}]+/gu, " ").trim();
/** Same server name, allowing for a few letters misread from the screen. Numbers must match exactly. */
function sameServerName(a, b) {
  if (a === b) return true;
  const digits = (s) => (s.match(/\\d+/g) || []).join(",");
  if (digits(a) !== digits(b)) return false;
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length] <= Math.floor(Math.max(a.length, b.length) * 0.12);
}
/** The overlay layout of each server: { key: { name, usedAt, overlay } }, kept in layouts.json. */
class LayoutStore {
  all = {};
  dirty = false;
  constructor() {
    try {
      const raw = JSON.parse(fs.readFileSync(LAYOUTS_FILE(), "utf8"));
      for (const [k, v] of Object.entries(raw || {})) if (v && typeof v.overlay === "object" && v.overlay) this.all[k] = v;
    } catch (e) {
      if (e.code !== "ENOENT") {
        console.error("[Layouts] could not read:", e.message);
        try {
          fs.copyFileSync(LAYOUTS_FILE(), LAYOUTS_FILE() + ".bad");
        } catch {
        }
      }
    }
  }
  /** { key, name } of the layout for a recognised server; null when the server is not known. */
  target(server) {
    if (server.kind === "den") return { key: "den", name: "The Dino Den" };
    if (server.kind === "yellowtones") return { key: "yellowtones", name: "Yellowtones" };
    const norm = server.kind === "other" ? normName(server.name) : "";
    if (!norm) return null;
    const key = Object.keys(this.all).find((k) => k.startsWith("server:") && sameServerName(k.slice(7), norm)) || "server:" + norm;
    return { key, name: this.all[key]?.name || server.name };
  }
  put(key, name, overlay) {
    this.all[key] = { name, usedAt: Date.now(), overlay: pickLayout(overlay) };
    const keys = Object.keys(this.all);
    if (keys.length > LAYOUT_MAX) delete this.all[keys.filter((k) => k !== key).sort((a, b) => (this.all[a].usedAt || 0) - (this.all[b].usedAt || 0))[0]];
    this.dirty = true;
  }
  flush() {
    if (!this.dirty) return;
    const file = LAYOUTS_FILE();
    fs.writeFileSync(file + ".tmp", JSON.stringify(this.all, null, 2), "utf8");
    fs.renameSync(file + ".tmp", file);
    this.dirty = false;
  }
}
class SettingsStore extends node_events.EventEmitter {
  layouts = new LayoutStore();
  /** Since when the player is on a server that is not recognised yet (0 = recognised or in the menus). */
  unsettledAt = 0;
  /** The layout was changed on a server that is not recognised yet. */
  held = false;`);
rep("main", `  set(next, origin) {
    this.current = enforceLocked(mergeSettings(next));
    this.scheduleSave();
    this.emit("change", this.current, origin);
  }`, `  set(next, origin) {
    const before = this.current.overlay;
    next = mergeSettings(next);
    const { layoutKey, layoutName } = next.overlay;
    if (layoutKey !== before.layoutKey) {
      // Sent just before the server changed: the layout in it belongs to the previous server.
      if (layoutKey) this.layouts.put(layoutKey, layoutName, next.overlay);
      Object.assign(next.overlay, pickLayout(before), { layoutKey: before.layoutKey, layoutName: before.layoutName });
      origin = void 0;
    }
    this.current = enforceLocked(next);
    this.keepLayout(before);
    this.scheduleSave();
    this.emit("change", this.current, origin);
  }
  /** Store the current layout for its server when it differs from \`before\`. */
  keepLayout(before) {
    const o = this.current.overlay;
    if (JSON.stringify(pickLayout(before)) === JSON.stringify(pickLayout(o))) return;
    if (this.unsettledAt) this.held = true;
    // Not recognised yet: do not touch the layout of the previous server.
    if (o.layoutKey && (!this.unsettledAt || o.layoutKey === "other")) this.layouts.put(o.layoutKey, o.layoutName, o);
  }
  /** Called regularly with the server the player is on: switches to that server's layout. */
  followServer(server) {
    if (server.kind === "none") {
      // In the menus keep the last one. Changes made on a server that never got a name stay in "other".
      if (this.held && this.current.overlay.layoutKey !== "other") this.useLayout("other", "Other servers", true);
      this.unsettledAt = 0;
      this.held = false;
      return;
    }
    const t = this.layouts.target(server);
    if (t) {
      const adopt = this.held;
      this.unsettledAt = 0;
      this.held = false;
      if (t.key !== this.current.overlay.layoutKey) this.useLayout(t.key, t.name, adopt);
      return;
    }
    const now = Date.now();
    if (!this.unsettledAt) this.unsettledAt = now;
    // The name may still come (live data, Status Report): wait before leaving the last layout.
    if (now - this.unsettledAt >= LAYOUT_SETTLE_MS && this.current.overlay.layoutKey !== "other") this.useLayout("other", "Other servers", this.held);
  }
  /** \`adopt\`: keep what is on screen as the layout of this server, instead of loading the saved one. */
  useLayout(key, name, adopt) {
    const saved = this.layouts.all[key];
    const load = saved && !adopt;
    const overlay = { ...this.current.overlay, ...load ? structuredClone(saved.overlay) : {}, layoutKey: key, layoutName: name };
    this.current = { ...this.current, overlay: mergeSettings({ overlay }).overlay };
    this.layouts.put(key, name, this.current.overlay);
    console.log(\`[Layouts] \${key}: \${load ? "loaded" : "saved from the current one"}\`);
    this.scheduleSave();
    this.emit("change", this.current);
  }`);
rep("main", `    this.current = enforceLocked({ ...this.current, [section]: { ...this.current[section], ...values } });
`, `    const before = this.current.overlay;
    this.current = enforceLocked({ ...this.current, [section]: { ...this.current[section], ...values } });
    this.keepLayout(before);
`);
rep("main", `      fs.writeFileSync(FILE$1(), JSON.stringify(this.current, null, 2), "utf8");
`, `      fs.writeFileSync(FILE$1(), JSON.stringify(this.current, null, 2), "utf8");
      this.layouts.flush();
`);
rep("main", "      this.tick();\n      this.checkServer();\n", "      this.tick();\n      this.checkServer();\n      settings.followServer(this.server());\n");
/* say which server the layout belongs to */
rep("idx", '{ class: "panel-title mt-1 mb-5 text-3xl" }, "Overlay", -1)),', `{ class: "panel-title mt-1 mb-5 text-3xl" }, "Overlay", -1)),
        unref(st).s.overlay.layoutName ? (openBlock(), createElementBlock("p", { key: "layout", class: "-mt-3 mb-5 text-sm text-white/60" }, [
          createTextVNode("Layout for "),
          createBaseVNode("b", { class: "text-white/85" }, toDisplayString(unref(st).s.overlay.layoutName), 1),
          createTextVNode(". Positions, sizes and widgets are saved separately for each server.")
        ])) : createCommentVNode("", true),`);
rep("ov", '_cache2[7] || (_cache2[7] = createBaseVNode("div", { class: "font-display text-xl leading-none tracking-[0.12em]" }, "ARRANGE OVERLAY", -1)),', 'createBaseVNode("div", { class: "font-display text-xl leading-none tracking-[0.12em]" }, toDisplayString("ARRANGE OVERLAY" + (unref(st).s.overlay.layoutName ? " · " + unref(st).s.overlay.layoutName.toUpperCase() : "")), 1),');
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("layouts ok");
