// Stats next to the name that the game shows over a group member: the name is found in the picture of the screen (no memory of the game is read). Usage: node names.mjs <src> (after groupstats.mjs, before redesign.mjs)
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const S = process.argv[2], HERE = path.join(path.dirname(fileURLToPath(import.meta.url)), "names"), A = "out/renderer/assets/";
const F = { main: "out/main/index.js", pre: "out/preload/index.js", html: "out/renderer/overlay.html", ix: A + "index-B4mhdEDq.js", sh: A + "SocialHub-Bs_qHbVL.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 110)}`); T[k] = T[k].split(a).join(b); };

const D = path.join(S, "out/renderer/names"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
for (const f of ["find.js", "reader.js", "reader.html", "motion.js", "overlay.js", "fonts.css"]) fs.copyFileSync(path.join(HERE, f), path.join(D, f));
fs.cpSync(path.join(HERE, "fonts"), path.join(D, "fonts"), { recursive: true });
fs.copyFileSync(path.join(HERE, "preload.js"), path.join(S, "out/preload/names.js"));

for (const k of ["main", "sh"]) rep(k, "    showGroupStats: true,\n", "    showGroupStats: true,\n    showNameBars: true,\n");
rep("pre", "  overlay: {\n", "  overlay: {\n    onNames: (cb) => on(\"names:places\", cb),\n    onNamesMouse: (cb) => on(\"names:mouse\", cb),\n");
rep("html", '    <div id="app"></div>\n', '    <div id="app"></div>\n    <script src="./names/motion.js"></script>\n    <script src="./names/overlay.js"></script>\n');
rep("main", "      IsWindow: user32", `      GetClientRect: user32.func("bool __stdcall GetClientRect(void* hwnd, _Out_ RECT* rect)"),
      ClientToScreen: user32.func("bool __stdcall ClientToScreen(void* hwnd, _Inout_ POINT* p)"),
      RegisterRawInputDevices: user32.func("bool __stdcall RegisterRawInputDevices(RAWINPUTDEVICE* list, uint32 count, uint32 size)"),
      GetRawInputData: user32.func("uint32 __stdcall GetRawInputData(uintptr_t input, uint32 what, _Out_ uint8* data, _Inout_ uint32* size, uint32 header)"),
      IsWindow: user32`);
rep("main", "    fns = {\n      FindWindowExW", "    koffi.struct(\"POINT\", { x: \"long\", y: \"long\" });\n    koffi.struct(\"RAWINPUTDEVICE\", { page: \"uint16\", usage: \"uint16\", flags: \"uint32\", target: \"uintptr_t\" });\n    fns = {\n      FindWindowExW");
rep("main", "  /** Give focus back to the game window (after closing", `  /** The picture of the game without title bar and border, in pixels of the screens. */
  clientRect() {
    if (!this.hwnd || !fns) return null;
    const r = { left: 0, top: 0, right: 0, bottom: 0 }, p = { x: 0, y: 0 };
    if (!fns.GetClientRect(this.hwnd, r) || !fns.ClientToScreen(this.hwnd, p) || r.right < 320 || r.bottom < 240) return null;
    return { x: p.x, y: p.y, width: r.right, height: r.bottom };
  }
  /** Give focus back to the game window (after closing`);
rep("main", "let uIOhook = null;\n", `/** How far a group member can be for his name to be worth looking for, in units of the game (100 = 1 m). */
const NAME_RANGE = 4e4;
/** Steps of the mouse as Windows reports them to every program that asks, only while bars are shown: they tell how the view is turning. Read only, kept nowhere. */
const mouseSteps = {
  on: false,
  x: 0,
  y: 0,
  queue: [],
  timer: null,
  hooked: null,
  failed: false,
  start() {
    if (this.on || this.failed || !overlayWin || overlayWin.isDestroyed() || overlayHwnd === null || !ensureNative$1()) return;
    try {
      if (this.hooked !== overlayWin) {
        const buf = Buffer.alloc(64);
        overlayWin.hookWindowMessage(255, (_w, l) => {
          if (!this.on) return;
          const size = [64];
          if (fns.GetRawInputData(l.readBigUInt64LE(0), 268435459, buf, size, 24) < 44 || size[0] > 64 || buf.readUInt32LE(0) !== 0 || buf.readUInt16LE(24) & 1) return;
          this.add(buf.readInt32LE(36), buf.readInt32LE(40));
        });
        this.hooked = overlayWin;
      }
      this.on = this.register(256, overlayHwnd);
      if (!this.on) {
        this.failed = true;
        console.log("[Names] the mouse cannot be read");
      }
    } catch (e) {
      this.failed = true;
      console.log("[Names] mouse:", e.message);
    }
  },
  register(flags, target) {
    return fns.RegisterRawInputDevices([{ page: 1, usage: 2, flags, target }], 1, 16);
  },
  stop() {
    if (!this.on) return;
    this.on = false;
    try {
      this.register(1, 0);
    } catch {
    }
  },
  add(dx, dy) {
    if (!dx && !dy) return;
    if (!this.x && !this.y) console.log("[Names] following the view");
    this.x += dx;
    this.y += dy;
    const now = performance.timeOrigin + performance.now(), last = this.queue[this.queue.length - 1];
    // A mouse can report 8000 times a second.
    if (last && now - last[0] < 1.5) this.queue[this.queue.length - 1] = [last[0], this.x, this.y];
    else this.queue.push([now, this.x, this.y]);
    this.timer ||= setTimeout(() => {
      this.timer = null;
      const l = this.queue;
      this.queue = [];
      if (overlayWin && !overlayWin.isDestroyed()) overlayWin.webContents.send("names:mouse", l);
    }, 3);
  }
};
/** Bars over the dinosaurs of the group: the hidden window finds the names in the picture of the screen, only while a member with stats is close. */
class NameBars {
  timer = null;
  win = null;
  ready = false;
  job = "";
  idleAt = 0;
  boostUntil = 0;
  asking = false;
  foundAt = 0;
  view = null;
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
    mouseSteps.stop();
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
    this.stats = Object.fromEntries(list.map((m) => [String(m.name).slice(0, 60), m.stats]));
    if (!list.length) {
      this.idleAt ||= Date.now();
      mouseSteps.stop();
      if (this.job) {
        this.job = "";
        if (this.win && !this.win.isDestroyed() && this.ready) this.win.webContents.send("names:job", null);
      }
      if (this.win && Date.now() - this.idleAt > 6e4) this.close();
      return;
    }
    this.idleAt = 0;
    if (Date.now() - this.foundAt > 5e3) mouseSteps.stop();
    if (!this.win || this.win.isDestroyed()) return this.open();
    if (!this.ready || this.asking) return;
    const g = gameWindow.state.bounds, d = electron.screen.getDisplayMatching(g), k = d.scaleFactor;
    if (this.source?.display !== d.id) {
      this.asking = true;
      try {
        const all = await electron.desktopCapturer.getSources({ types: ["screen"], thumbnailSize: { width: 0, height: 0 } });
        const screens = electron.screen.getAllDisplays();
        // Some PCs do not say which screen is which: then the order counts.
        const s = all.find((x) => x.display_id === String(d.id)) || (all.length === 1 ? all[0] : all.length === screens.length ? all[screens.findIndex((x) => x.id === d.id)] : null);
        this.source = { display: d.id, id: s?.id || "" };
        if (!s) console.log("[Names] the game's screen is not among", all.length);
      } catch (e) {
        this.source = { display: d.id, id: "" };
        console.log("[Names] screens:", e.message);
      }
      this.asking = false;
    }
    if (!this.source.id) return;
    const px = (v) => Math.round(v * k), o = electron.screen.dipToScreenRect(null, d.bounds), w = electron.screen.dipToScreenRect(null, g), c = gameWindow.clientRect() || w;
    // Where the picture of the game is in the overlay, in its own units.
    this.view = { x: (c.x - w.x) / k, y: (c.y - w.y) / k, w: c.width / k, h: c.height / k };
    const job = JSON.stringify({ source: this.source.id, names: list.map((m) => String(m.name).slice(0, 60)), screen: { width: px(d.size.width), height: px(d.size.height) }, game: { x: c.x - o.x, y: c.y - o.y, width: c.width, height: c.height } });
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
  found(m) {
    if (!overlayWin || overlayWin.isDestroyed() || !Array.isArray(m?.list) || typeof m.at !== "number") return;
    const v = this.view, list = this.job && v ? m.list.filter((p) => p && this.stats[p.name]).map((p) => ({ name: p.name, x: v.x + p.x * v.w, y: v.y + p.y * v.h, w: p.w * v.w, h: p.h * v.h, stats: this.stats[p.name] })) : [];
    if (list.length) {
      this.foundAt = Date.now();
      mouseSteps.start();
    }
    overlayWin.webContents.send("names:places", { at: m.at, list, mark: typeof m.mark === "number" ? m.mark : null, edge: v && [v.x, v.y + v.h / 2] });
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
