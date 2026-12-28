import realFs from "node:fs"; import path from "node:path"; import assert from "node:assert"; import { EventEmitter } from "node:events";
const src = realFs.readFileSync("src/out/main/index.js", "utf8"); const cut = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i); if (i < 0 || j < 0) throw new Error(a); return src.slice(i, j); };
const dir = path.resolve("tmp/layouts-test"); realFs.rmSync(dir, { recursive: true, force: true }); realFs.mkdirSync(dir, { recursive: true });
const top = src.slice(src.indexOf("const VITAL_STEP"), src.indexOf("const settings = new SettingsStore();"));
assert.ok(src.indexOf("const VITAL_STEP") > 0);
let now = 1e12; const D = { now: () => now };
const make = () => new Function("node_events", "electron", "fs", "path", "Date", "console", "DEFAULT_BACKEND_URL", "DEFAULT_SITE_URL", "setTimeout", "clearTimeout", (/const DEFAULT_BACKEND_URL/.test(top) ? top.replace(/const DEFAULT_(BACKEND|SITE)_URL = [^\n]*\n/g, "") : top) + "return new SettingsStore();")
  ({ EventEmitter }, { app: { getPath: () => dir, isPackaged: true } }, realFs, path, D, { log() {}, error(...a) { throw new Error(a.join(" ")); } }, "b", "s", () => 1, () => {});
let s = make(); const NONE = { kind: "none", name: "" }, DEN = { kind: "den", name: "EU#2", den: true }, YT = { kind: "yellowtones", name: "Yellowtones Survival" }, UNK = { kind: "unknown", name: "" }, O = (name) => ({ kind: "other", name });
const o = () => s.get().overlay, mv = (x) => s.patch("overlay", { placements: { ...o().placements, minimap: { corner: "top-left", x, y: 1 } } }), x = () => o().placements.minimap.x;
const ui = (f) => { const t = JSON.parse(JSON.stringify(s.get())); f(t); return t; };
mv(5); s.followServer(NONE); assert.equal(o().layoutKey, undefined);
s.followServer(DEN); assert.equal(x(), 5, "first server starts from the current layout"); mv(10); s.set(ui((t) => { t.overlay.scale = 1.5; t.overlay.showMinimap = false; t.overlay.colors = { minimap: "#ffffff" }; }), 1);
s.followServer(NONE); assert.equal(x(), 10); s.followServer(UNK); s.followServer(YT); assert.equal(x(), 10); mv(20); s.set(ui((t) => { t.overlay.scale = 0.8; t.overlay.showMinimap = true; t.overlay.colors = {}; t.overlay.sizes = { vital: { w: 300, h: 40 } }; }), 1);
s.followServer(DEN); assert.equal(x(), 10); assert.equal(o().scale, 1.5); assert.equal(o().showMinimap, false); assert.deepEqual(o().colors, { minimap: "#ffffff" }); assert.deepEqual(o().sizes, {});
s.patch("overlay", { yellowtonesLive: true, enabled: false }); s.followServer(YT); assert.equal(x(), 20); assert.equal(o().scale, 0.8); assert.deepEqual(o().colors, {}); assert.equal(o().yellowtonesLive, true); assert.equal(o().enabled, false, "on/off is shared");
// restart
s.flush(); s = make(); assert.equal(o().layoutKey, "yellowtones"); assert.equal(x(), 20); s.followServer(DEN); assert.equal(x(), 10); assert.equal(o().scale, 1.5);
// late write from a window that still shows the previous server
let ev; s.on("change", (v, origin) => { ev = origin; }); const late = ui((t) => { t.overlay.scale = 1.1; t.voice.mode = "vad"; }); s.followServer(YT); s.set(late, 7); assert.equal(ev, undefined, "sent back to every window"); assert.equal(o().layoutKey, "yellowtones"); assert.equal(o().scale, 0.8); assert.equal(s.get().voice.mode, "vad"); s.followServer(DEN); assert.equal(o().scale, 1.1); assert.equal(x(), 10);
// edit before the server is recognised goes to that server, not to the previous one
s.followServer(NONE); s.followServer(UNK); mv(33); s.followServer(YT); assert.equal(x(), 33); s.followServer(DEN); assert.equal(x(), 10);
// short gap in the live data does not change the layout
s.followServer(O("")); now += 5000; s.followServer(O("")); assert.equal(o().layoutKey, "den"); s.followServer(DEN); now += 60e3; s.followServer(O("")); assert.equal(o().layoutKey, "den");
// server without a name, then recognised with the Status Report
now += 21e3; s.followServer(O("")); assert.equal(o().layoutKey, "other"); mv(44); s.followServer(O("Isle Of Beasts #1")); assert.equal(x(), 44); assert.equal(o().layoutName, "Isle Of Beasts #1");
s.followServer(O("Isle Of Beasts #2")); mv(55); s.followServer(O("lsle Of Beasts #1")); assert.equal(x(), 44, "one misread letter"); s.followServer(O("Isle Of Beasts #2")); assert.equal(x(), 55); s.followServer(NONE); s.followServer(DEN); assert.equal(x(), 10);
// hotkeys of each server
const hk = () => s.get().hotkeys, K = (code) => ({ type: "key", code, label: "k" + code }), bind = (n, k) => s.set(ui((t) => { t.hotkeys[n] = k; }), 1);
assert.equal(hk().crates.label, "F1"); bind("toggleMap", K(20)); bind("toggleMute", K(21)); s.followServer(O("Fresh")); assert.deepEqual(hk().toggleMap, K(20), "new server starts from the current keys"); s.followServer(YT); assert.equal(hk().toggleMap.label, "M", "known server keeps its own"); bind("toggleMap", K(30)); bind("toggleMute", null); bind("inventory", null);
s.followServer(DEN); assert.deepEqual(hk().toggleMap, K(20)); assert.deepEqual(hk().toggleMute, K(21)); assert.equal(hk().inventory.label, "F7"); assert.equal(x(), 10, "layout untouched"); s.followServer(YT); assert.deepEqual(hk().toggleMap, K(30)); assert.equal(hk().toggleMute, null); assert.equal(hk().inventory, null);
s.flush(); s = make(); assert.deepEqual(hk().toggleMap, K(30)); s.followServer(DEN); assert.deepEqual(hk().toggleMap, K(20));
const late2 = ui((t) => { t.hotkeys.toggleMap = K(22); }); s.followServer(YT); s.set(late2, 7); assert.deepEqual(hk().toggleMap, K(30), "late write does not reach the new server"); s.followServer(DEN); assert.deepEqual(hk().toggleMap, K(22));
s.followServer(NONE); s.followServer(UNK); mv(70); s.followServer(YT); assert.equal(x(), 70); assert.deepEqual(hk().toggleMap, K(30), "moving a widget early does not copy the keys"); const yx = x(); s.followServer(DEN); s.followServer(NONE); s.followServer(UNK); bind("toggleMap", K(40)); s.followServer(YT); assert.deepEqual(hk().toggleMap, K(40)); assert.equal(x(), yx, "changing a key early does not copy the layout"); s.followServer(DEN); assert.deepEqual(hk().toggleMap, K(22)); assert.equal(x(), 10);
// layouts saved before hotkeys were per server; keys added later get their default
delete s.layouts.all.yellowtones.hotkeys; s.followServer(YT); assert.deepEqual(hk().toggleMap, K(22)); delete s.layouts.all.den.hotkeys.crates; s.followServer(DEN); assert.equal(hk().crates.label, "F1");
// old settings keep working, limit on the number of servers
for (let i = 0; i < 80; i++) { now += 1000; s.followServer(O("Server " + i)); } assert.equal(Object.keys(s.layouts.all).length, 60); assert.equal(o().layoutKey, "server:server 79");
s.flush(); assert.equal(JSON.parse(realFs.readFileSync(path.join(dir, "layouts.json"), "utf8"))["server:server 79"].overlay.layoutKey, undefined);
console.log("layout and hotkeys per server: all passed");
