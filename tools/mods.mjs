// Adds the mods folder: every folder in <client>/mods is a mod, followed while the client runs. Usage: node mods.mjs <src>
import fs from "node:fs"; import path from "node:path";
const f = path.join(process.argv[2], "out/main/index.js"); let t = fs.readFileSync(f, "utf8");
const rep = (a, b) => { const c = t.split(a).length - 1; if (c !== 1) throw new Error(`mods: expected 1, found ${c}: ${a.slice(0, 80)}`); t = t.replace(a, () => b); };
rep('const PRELOAD = path.join(__dirname, "../preload/index.js");', String.raw`const MOD_MAX = 512 * 1024;
/** Scripts of mods (.js next to the .css). They run with the rights of the page they are put in. */
const MOD_CODE = true;
const MOD_PARTS = ["app", "overlay", "map", "ytmap"];
/** Mods of the user: <client>/mods/<name>/ with app, overlay, map (The Dino Den) or ytmap (Yellowtones) .css and .js. None comes with the client. A folder starting with "_" is off. New, changed and removed mods are noticed while running. */
const mods = {
  dir: () => path.join(path.dirname(process.execPath), "mods"),
  told: new Set(),
  /** Open pages: web contents -> what is in them now. */
  pages: new Map(),
  known: new WeakSet(),
  seen: null,
  applied: null,
  restart: false,
  idleAt: 0,
  note(text) {
    if (this.told.has(text)) return;
    this.told.add(text);
    console.log("[Mods]", text);
  },
  names() {
    try {
      return fs.readdirSync(this.dir(), { withFileTypes: true }).filter((d) => d.isDirectory() && !/^[_.]/.test(d.name)).map((d) => d.name).sort();
    } catch {
      return [];
    }
  },
  /** Why a file is not used, or "". */
  refuse(css) {
    // Written with escapes or comments in between it is still the same.
    const s = css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\\([0-9a-f]{1,6})\s?/gi, (_m, h) => String.fromCodePoint(Math.min(parseInt(h, 16), 0x10ffff))).replace(/\\/g, "").toLowerCase();
    if (/@import|image-set\s*\(|\bsrc\s*\(/.test(s) || /url\s*\(\s*["']?\s*(?!data:|["'\s])/.test(s)) return "it loads something from outside";
    return "";
  },
  broken(js) {
    try {
      new (require("node:vm").Script)("(mod) => {" + js + "\n}");
      return "";
    } catch (e) {
      return e.message;
    }
  },
  /** Files of one kind for one part: [{ name, text }]. */
  read(part, ext = "css") {
    const out = [];
    for (const name of this.names()) {
      const file = path.join(this.dir(), name, part + "." + ext), label = name + "/" + part + "." + ext;
      try {
        if (!fs.existsSync(file)) continue;
        let text = "", no = fs.statSync(file).size > MOD_MAX ? "it is too big" : "";
        if (!no) {
          text = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "");
          no = ext === "css" ? this.refuse(text) : MOD_CODE ? this.broken(text) : "this client only takes style sheets";
        }
        this.note(label + (no ? " not used: " + no : " loaded"));
        if (!no) out.push({ name, text });
      } catch (e) {
        this.note(label + " not used: " + e.message);
      }
    }
    return out;
  },
  /** A page was loaded. */
  async put(wc, part, first) {
    if (!this.known.has(wc)) {
      this.known.add(wc);
      wc.on("did-start-navigation", (d) => {
        if (d.isMainFrame && !d.isSameDocument) this.pages.delete(wc);
      });
      wc.once("destroyed", () => this.pages.delete(wc));
    }
    const page = { part, css: [], js: new Map(), work: Promise.resolve(first) };
    this.pages.set(wc, page);
    await page.work;
    await this.sync(wc, page);
  },
  /** Brings a page in line with the folder, one change after the other. */
  sync(wc, page) {
    return page.work = page.work.catch(() => {
    }).then(() => this.change(wc, page)).catch((e) => this.note(page.part + ": " + e.message));
  },
  async change(wc, page) {
    const gone = () => wc.isDestroyed() || this.pages.get(wc) !== page;
    if (gone()) return;
    const css = this.read(page.part), same = css.length === page.css.length && css.every((c, i) => c.text === page.css[i].text);
    if (!same) {
      const old = page.css;
      page.css = [];
      // One by one: a mistake in a mod does not spoil the next.
      for (const c of css) {
        if (gone()) return;
        const key = await wc.insertCSS(c.text).catch((e) => this.note(c.name + "/" + page.part + ".css: " + e.message));
        page.css.push({ text: c.text, key });
      }
      for (const c of old) if (c.key && !gone()) await wc.removeInsertedCSS(c.key).catch(() => {
      });
    }
    const js = new Map(this.read(page.part, "js").map((s) => [s.name, s.text]));
    for (const [name, text] of [...page.js]) {
      if (js.get(name) === text) continue;
      if (gone()) return;
      const clean = await wc.executeJavaScript("window.__ccMods?.[" + JSON.stringify(name) + "]?.() ?? false").catch(() => false);
      page.js.delete(name);
      if (clean) continue;
      // It did not say how to stop: only a fresh start gets rid of it.
      this.note(name + " needs a restart of the client");
      this.restart = true;
    }
    if (this.restart) return;
    for (const [name, text] of js) {
      if (page.js.has(name)) continue;
      if (gone()) return;
      page.js.set(name, text);
      const n = JSON.stringify(name), bad = await wc.executeJavaScript("(() => { const stops = []; (window.__ccMods ||= {})[" + n + "] = () => { const had = stops.length > 0; for (const f of stops.splice(0)) f(); return had; }; try { ((mod) => {" + text + "\n})({ name: " + n + ", onStop: (f) => { stops.push(f); } }); return \"\"; } catch (e) { return String(e); } })()").catch((e) => e.message);
      if (bad) this.note(name + "/" + page.part + ".js: " + bad);
    }
  },
  state() {
    const out = [];
    for (const name of this.names()) {
      out.push(name);
      for (const part of MOD_PARTS) for (const ext of ["css", "js"]) {
        try {
          const s = fs.statSync(path.join(this.dir(), name, part + "." + ext));
          out.push(part + ext + s.size + "," + s.mtimeMs + "," + s.ctimeMs);
        } catch {
        }
      }
    }
    return out.join("|");
  },
  start() {
    try {
      fs.mkdirSync(this.dir(), { recursive: true });
    } catch (e) {
      this.note("folder: " + e.message);
    }
    setInterval(() => this.check(), 1500);
  },
  check() {
    const now = this.state();
    if (now !== this.seen) this.seen = now;
    else if (now !== this.applied) {
      // The same twice in a row: nothing is being copied any more.
      if (this.applied !== null) this.told.clear();
      this.applied = now;
      for (const [wc, page] of this.pages) void this.sync(wc, page);
      refreshTrayMenu();
    }
    if (this.restart) this.again();
  },
  /** Like after an update: not while a map, chat or sign-in is open. */
  again() {
    if (quitting || selfUpdate.busy || selfUpdate.installing || overlayMode !== "none" || denSite.signingIn || denHub.signingIn || yellowtonesLive.signingIn) return void (this.idleAt = 0);
    this.idleAt ||= Date.now();
    if (Date.now() - this.idleAt < UPDATE_IDLE_MS) return;
    const args = process.argv.slice(1).filter((a) => !/^--(updated|in-tray|hidden|quiet|at=.*)$/.test(a));
    const at = mainWin && !mainWin.isDestroyed() && mainWin.isVisible() && !mainWin.isMinimized() ? mainWin.getBounds() : null;
    // The game keeps the keyboard, and no window comes up in front of it.
    const game = gameWindow.state.found && !mainWin?.isFocused(), screenOf = (b) => electron.screen.getDisplayMatching(b).id;
    if (!at || game && overlayWin && !overlayWin.isDestroyed() && screenOf(at) === screenOf(overlayWin.getBounds())) args.push("--in-tray");
    else {
      args.push("--at=" + [at.x, at.y, at.width, at.height].join());
      if (game) args.push("--quiet");
    }
    console.log("[Mods] restarting the client");
    electron.app.relaunch({ args });
    quitting = true;
    electron.app.quit();
  },
  open() {
    try {
      fs.mkdirSync(this.dir(), { recursive: true });
    } catch (e) {
      this.note("folder: " + e.message);
    }
    void electron.shell.openPath(this.dir());
  }
};
const PRELOAD = path.join(__dirname, "../preload/index.js");`);
rep("function load(win, page) {\n", 'function load(win, page) {\n  win.webContents.on("did-finish-load", () => void mods.put(win.webContents, page === "index" ? "app" : "overlay"));\n');
rep("wc.insertCSS(HUB_MAP_CSS).catch(", 'mods.put(wc, "map", wc.insertCSS(HUB_MAP_CSS)).catch(');
rep("this.view.webContents.insertCSS(YT_MAP_CSS + GROUP_CSS).catch(", 'mods.put(this.view.webContents, "ytmap", this.view.webContents.insertCSS(YT_MAP_CSS + GROUP_CSS)).catch(');
rep('    { label: "Check for updates", click: () => void selfUpdate.check(true) },\n', '    { label: "Check for updates", click: () => void selfUpdate.check(true) },\n    { label: "Open mods folder" + (mods.names().length ? " (" + mods.names().join(", ").slice(0, 60) + ")" : ""), click: () => mods.open() },\n');
rep("  wireEvents();\n  if (!process.env.CRACKED_HEADLESS) {\n", "  wireEvents();\n  mods.start();\n  if (!process.env.CRACKED_HEADLESS) {\n");
rep('startMinimized || process.argv.includes("--updated")) {', 'startMinimized || process.argv.some((a) => a === "--updated" || a.startsWith("--at="))) {');
rep("function registerIpc() {\n", String.raw`function registerIpc() {
  // For scripts of mods: the points of the live map of the server the user plays on. null = none to show.
  electron.ipcMain.handle("mods:points", async () => {
    const server = denHub.server();
    if (!live.self.online || !server) return null;
    const res = await electron.session.fromPartition("persist:den-site").fetch(HUB_ORIGIN + "/map/page.json?server=" + server, { credentials: "include", cache: "no-store", signal: AbortSignal.timeout(1e4) });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const j = await res.json();
    return Array.isArray(j?.points) ? j.points : null;
  });
`);
fs.writeFileSync(f, t);
const pre = path.join(process.argv[2], "out/preload/index.js"), expose = 'electron.contextBridge.exposeInMainWorld("crackedClient", api);'; let p = fs.readFileSync(pre, "utf8");
if (p.split(expose).length !== 2) throw new Error("mods: preload not found once");
fs.writeFileSync(pre, p.replace(expose, () => 'api.mods = { points: () => electron.ipcRenderer.invoke("mods:points") };\n' + expose)); console.log("mods ok");
