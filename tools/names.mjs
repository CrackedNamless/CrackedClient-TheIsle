// Stats next to the name that the game shows over a group member: the name is found in the picture of the screen (no memory of the game is read). Usage: node names.mjs <src> (after groupstats.mjs, before redesign.mjs)
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const S = process.argv[2], HERE = path.join(path.dirname(fileURLToPath(import.meta.url)), "names"), A = "out/renderer/assets/";
const F = { main: "out/main/index.js", pre: "out/preload/index.js", html: "out/renderer/overlay.html", ix: A + "index-B4mhdEDq.js", sh: A + "SocialHub-Bs_qHbVL.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 110)}`); T[k] = T[k].split(a).join(b); };

const D = path.join(S, "out/renderer/names"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
for (const f of ["find.js", "reader.js", "reader.html", "overlay.js", "fonts.css"]) fs.copyFileSync(path.join(HERE, f), path.join(D, f));
fs.cpSync(path.join(HERE, "fonts"), path.join(D, "fonts"), { recursive: true });
fs.copyFileSync(path.join(HERE, "preload.js"), path.join(S, "out/preload/names.js"));

for (const k of ["main", "sh"]) rep(k, "    showGroupStats: true,\n", "    showGroupStats: true,\n    showNameBars: true,\n");
rep("pre", "  overlay: {\n", "  overlay: {\n    onNames: (cb) => on(\"names:places\", cb),\n");
rep("html", '    <div id="app"></div>\n', '    <div id="app"></div>\n    <script src="./names/overlay.js"></script>\n');
rep("main", "let uIOhook = null;\n", `/** How far a group member can be for his name to be worth looking for, in units of the game (100 = 1 m). */
const NAME_RANGE = 4e4;
/** Bars over the dinosaurs of the group: the hidden window finds the names in the picture of the screen, only while a member with stats is close. */
class NameBars {
  timer = null;
  win = null;
  ready = false;
  job = "";
  idleAt = 0;
  boostUntil = 0;
  asking = false;
  source = null;
  stats = {};
  start() {
    if (!this.timer) this.timer = setInterval(() => this.tick(), 500);
  }
  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.close();
  }
  close() {
    this.job = "";
    this.ready = false;
    if (this.win && !this.win.isDestroyed()) this.win.destroy();
    this.win = null;
  }
  /** The members whose name can be on the screen now. */
  members() {
    const o = settings.get().overlay;
    if (!o.enabled || o.showNameBars === false || overlayMode !== "none" || !overlayWin?.isVisible() || !gameWindow.state.foreground || !gameWindow.state.bounds) return [];
    const p = selfPayload(), me = p.local || p, list = live.self.online ? groupStats.allies().group : p.local?.group;
    if (!me.online || me.isDead) return [];
    const far = (q) => me.position && q && Number.isFinite(q.x) && Math.hypot(q.x - me.position.x, q.y - me.position.y) > NAME_RANGE;
    return (list || []).filter((m) => m && m.stats && m.name && !m.isDead && !far(m.position)).slice(0, 10);
  }
  /** The key that shows the names was pressed: look at once. */
  boost() {
    if (Date.now() < this.boostUntil) return;
    this.boostUntil = Date.now() + 1200;
    if (this.job) this.send(true);
  }
  send(boost = false) {
    if (this.win && !this.win.isDestroyed() && this.ready && this.job) this.win.webContents.send("names:job", { ...JSON.parse(this.job), boost });
  }
  async tick() {
    const list = this.members();
    this.stats = Object.fromEntries(list.map((m) => [m.name, m.stats]));
    if (!list.length) {
      this.idleAt ||= Date.now();
      if (this.job) {
        this.job = "";
        if (this.win && !this.win.isDestroyed() && this.ready) this.win.webContents.send("names:job", null);
      }
      if (this.win && Date.now() - this.idleAt > 6e4) this.close();
      return;
    }
    this.idleAt = 0;
    if (!this.win || this.win.isDestroyed()) return this.open();
    if (!this.ready || this.asking) return;
    const g = gameWindow.state.bounds, d = electron.screen.getDisplayMatching(g), k = d.scaleFactor;
    if (this.source?.display !== d.id) {
      this.asking = true;
      try {
        const all = await electron.desktopCapturer.getSources({ types: ["screen"], thumbnailSize: { width: 0, height: 0 } });
        const s = all.find((x) => x.display_id === String(d.id)) || (all.length === 1 ? all[0] : null);
        this.source = { display: d.id, id: s?.id || "" };
        if (!s) console.log("[Names] the game's screen is not among", all.length);
      } catch (e) {
        this.source = { display: d.id, id: "" };
        console.log("[Names] screens:", e.message);
      }
      this.asking = false;
    }
    if (!this.source.id) return;
    const px = (v) => Math.round(v * k), job = JSON.stringify({ source: this.source.id, names: list.map((m) => String(m.name).slice(0, 40)), screen: { width: px(d.bounds.width), height: px(d.bounds.height) }, game: { x: px(g.x - d.bounds.x), y: px(g.y - d.bounds.y), width: px(g.width), height: px(g.height) } });
    if (job === this.job) return;
    this.job = job;
    this.send();
  }
  open() {
    this.ready = false;
    this.job = "";
    const win = this.win = new electron.BrowserWindow({ show: false, width: 200, height: 100, skipTaskbar: true, focusable: false, webPreferences: { preload: path.join(__dirname, "../preload/names.js"), contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false, partition: "names" } });
    win.webContents.session.setPermissionRequestHandler((_wc, p, cb) => cb(p === "media" || p === "display-capture"));
    win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    win.webContents.on("render-process-gone", () => this.win === win && this.close());
    win.webContents.once("did-finish-load", () => {
      if (this.win === win) this.ready = true;
    });
    void win.loadFile(rendererUrl("names/reader").file);
  }
  from(e) {
    return !!this.win && !this.win.isDestroyed() && e.sender === this.win.webContents;
  }
  found(list) {
    if (!overlayWin || overlayWin.isDestroyed() || !Array.isArray(list)) return;
    overlayWin.webContents.send("names:places", this.job ? list.filter((p) => p && this.stats[p.name]).map((p) => ({ ...p, stats: this.stats[p.name] })) : []);
  }
}
const nameBars = new NameBars();
electron.ipcMain.on("names:found", (e, list) => nameBars.from(e) && nameBars.found(list));
electron.ipcMain.on("names:note", (e, text) => nameBars.from(e) && console.log("[Names]", String(text).slice(0, 200)));
let uIOhook = null;
`);
rep("main", "    groupStats.start();\n", "    groupStats.start();\n    nameBars.start();\n");
rep("main", "    groupStats.stop();\n", "    groupStats.stop();\n    nameBars.stop();\n");
rep("main", "    const wasTyping = this.isTyping(now);\n", "    const wasTyping = this.isTyping(now);\n    if (e.down && e.type === \"key\" && e.code === UiohookKey.Q && !wasTyping) nameBars.boost();\n");
rep("ix", `              hint: "The same stats in their own widget. Move and size it under Arrange widgets."
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
`, `              hint: "The same stats in their own widget. Move and size it under Arrange widgets."
            }, null, 8, ["modelValue", "onUpdate:modelValue"]),
            createVNode(_sfc_main$h, {
              modelValue: unref(st).s.overlay.showNameBars !== false,
              "onUpdate:modelValue": ($event) => unref(st).s.overlay.showNameBars = $event,
              label: "Bars over dinosaurs",
              hint: "The same stats over the dinosaur, next to the name the game shows. The client finds the name in the picture of your screen, only while a member who shares stats is close. Turn off if it costs too many FPS."
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
`);
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("names ok");
