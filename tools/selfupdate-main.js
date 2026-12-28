const UPDATE_REPO = "@REPO@";
/** Releases are signed: whoever only controls the download cannot install anything. */
const UPDATE_KEY = "@KEY@";
const UPDATE_HELPER = "@HELPER@";
const UPDATE_FIRST_MS = 12e3;
const UPDATE_EVERY_MS = 5 * 6e4;
/** With the game running: no panel of ours open for this long before the client restarts by itself. */
const UPDATE_IDLE_MS = 3e3;
const UPDATE_TRIES = 3;
const newerVersion = (a, b) => {
  const [x, y] = [a, b].map((v) => v.split(".").map(Number));
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
};
/** Downloads the newest release, swaps the files with a small script after closing, and starts again. */
class SelfUpdate extends node_events.EventEmitter {
  state = { status: "idle" };
  timer = null;
  busy = false;
  ready = null;
  idleAt = 0;
  installing = false;
  retried = false;
  dir = () => path.join(electron.app.getPath("userData"), "updates");
  home = () => path.dirname(process.execPath);
  /** Another address only in the tests; the signature is needed there too. */
  feed = () => process.env.CRACKED_HEADLESS ? process.env.CRACKED_UPDATE_FEED : `https://github.com/${UPDATE_REPO}/releases/latest/download/latest.json`;
  set(state) {
    this.state = state;
    this.emit("change", state);
  }
  note(name) {
    try {
      return JSON.parse(fs.readFileSync(path.join(this.dir(), name), "utf8").replace(/^\uFEFF/, ""));
    } catch {
      return {};
    }
  }
  start() {
    if (!electron.app.isPackaged || !this.feed()) return this.set({ status: "disabled", reason: "This copy does not update itself." });
    if (process.argv.includes("--updated")) {
      console.log("[Update] now on", electron.app.getVersion());
      // Tells the script that this version works; otherwise it puts the previous one back.
      const works = () => setTimeout(() => {
        try {
          fs.writeFileSync(path.join(this.dir(), "works"), electron.app.getVersion());
        } catch {
        }
      }, 4e3);
      if (mainWin?.webContents.isLoading()) mainWin.webContents.once("did-finish-load", works);
      else works();
    }
    setTimeout(() => void this.check(), UPDATE_FIRST_MS);
    this.timer = setInterval(() => void this.check(), UPDATE_EVERY_MS);
    setInterval(() => this.supervise(), 2e3);
  }
  async check(asked = false) {
    if (this.busy || this.installing || this.state.status === "disabled") return;
    this.busy = true;
    try {
      if (asked && !this.ready) this.set({ status: "checking" });
      const res = await electron.net.fetch(this.feed(), { cache: "no-store", signal: AbortSignal.timeout(2e4) });
      // No release yet.
      if (res.status === 404) return this.ready || this.set({ status: "up-to-date", version: electron.app.getVersion() });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const news = this.verified(await res.json());
      if (!newerVersion(news.version, electron.app.getVersion())) {
        this.ready = null;
        return this.set({ status: "up-to-date", version: electron.app.getVersion() });
      }
      if (this.ready?.version === news.version) return;
      const tried = this.note("tried.json");
      if (this.note("bad.json").version === news.version || tried.version === news.version && tried.times >= UPDATE_TRIES) {
        return this.set({ status: "error", message: `version ${news.version} did not start on this PC, the previous one was kept` });
      }
      await this.download(news);
    } catch (e) {
      console.warn("[Update]", e.message);
      if (!this.ready) this.set({ status: "error", message: e.message });
      // The network may not be up yet right after the PC was switched on.
      if (!this.retried) setTimeout(() => void this.check(), 3e4);
      this.retried = true;
    } finally {
      this.busy = false;
    }
  }
  verified(m) {
    const crypto = require("node:crypto"), key = crypto.createPublicKey({ key: Buffer.from(UPDATE_KEY, "base64"), format: "der", type: "spki" });
    if (typeof m?.data !== "string" || !crypto.verify(null, Buffer.from(m.data), key, Buffer.from(String(m.sig), "base64"))) throw new Error("the signature of the update is not valid");
    const d = JSON.parse(m.data);
    if (!/^\d+\.\d+\.\d+$/.test(d.version)) throw new Error("bad version");
    return d;
  }
  async download(news) {
    const crypto = require("node:crypto"), real = require("original-fs");
    const f = news.electron === process.versions.electron ? news.files.app : news.files.full;
    if (!/^[\w.-]+\.zip$/.test(f.name)) throw new Error("bad file name");
    const dir = this.dir(), zip = path.join(dir, f.name), stage = path.join(dir, "stage");
    // Fails here when the folder of the client cannot be written.
    const probe = path.join(this.home(), "update-test.tmp");
    try {
      fs.writeFileSync(probe, "");
      fs.rmSync(probe);
    } catch {
      throw new Error("the folder of the client is read-only: move it somewhere else, for example the desktop");
    }
    fs.mkdirSync(dir, { recursive: true });
    const sum = async () => {
      const h = crypto.createHash("sha512");
      for await (const part of fs.createReadStream(zip)) h.update(part);
      return h.digest("base64");
    };
    this.set({ status: "available", version: news.version });
    console.log("[Update] version", news.version, "found, downloading", f.name);
    if (!fs.existsSync(zip) || await sum() !== f.sha512) {
      const res = await electron.net.fetch(process.env.CRACKED_HEADLESS ? new URL(f.name, this.feed()).href : `https://github.com/${UPDATE_REPO}/releases/download/v${news.version}/${f.name}`);
      if (!res.ok) throw new Error(`download: HTTP ${res.status}`);
      const out = await fs.promises.open(zip, "w");
      let got = 0, shown = 0;
      try {
        for await (const part of res.body) {
          await out.write(part);
          got += part.length;
          const percent = Math.min(100, Math.floor(got / f.size * 100));
          if (percent > shown) this.set({ status: "downloading", version: news.version, percent: shown = percent });
        }
      } finally {
        await out.close();
      }
      if (await sum() !== f.sha512) {
        fs.rmSync(zip, { force: true });
        throw new Error("the downloaded file is damaged");
      }
    }
    real.rmSync(stage, { recursive: true, force: true });
    fs.mkdirSync(stage);
    await new Promise((ok, no) => node_child_process.execFile(path.join(process.env.SystemRoot || "C:\\Windows", "System32", "tar.exe"), ["-xf", zip, "-C", stage], { windowsHide: true }, (e) => e ? no(e) : ok()));
    if (!real.existsSync(path.join(stage, "resources", "app.asar"))) throw new Error("the update is not complete");
    this.ready = { version: news.version, stage };
    this.idleAt = 0;
    console.log("[Update] version", news.version, "ready");
    this.supervise();
  }
  /** Also while playing: it takes a few seconds. Only an open map, chat or sign-in is not closed under the user's hands. */
  supervise() {
    if (!this.ready || this.installing) return;
    const now = Date.now(), inUse = overlayMode !== "none" || denSite.signingIn || denHub.signingIn || yellowtonesLive.signingIn;
    if (inUse) this.idleAt = 0;
    else this.idleAt ||= now;
    if (this.state.status !== "ready" || this.state.waiting !== inUse) this.set({ status: "ready", version: this.ready.version, waiting: inUse });
    if (!inUse && now - this.idleAt >= UPDATE_IDLE_MS) void this.install();
  }
  async install() {
    if (!this.ready || this.installing) return;
    this.installing = true;
    const { version, stage } = this.ready, dir = this.dir(), script = path.join(dir, "update.ps1"), began = path.join(dir, "began");
    try {
      const tried = this.note("tried.json");
      fs.writeFileSync(path.join(dir, "tried.json"), JSON.stringify({ version, times: tried.version === version ? tried.times + 1 : 1 }));
      for (const f of ["began", "works"]) fs.rmSync(path.join(dir, f), { force: true });
      const args = process.argv.slice(1).filter((a) => !/^--(updated|in-tray|hidden|quiet|at=.*)$/.test(a));
      args.push("--updated");
      const at = mainWin && !mainWin.isDestroyed() && mainWin.isVisible() && !mainWin.isMinimized() ? mainWin.getBounds() : null;
      // The game keeps the keyboard, and no window comes up in front of it.
      const game = gameWindow.state.found && !mainWin?.isFocused(), screenOf = (b) => electron.screen.getDisplayMatching(b).id;
      if (!at || game && overlayWin && !overlayWin.isDestroyed() && screenOf(at) === screenOf(overlayWin.getBounds())) args.push("--in-tray");
      else {
        args.push("--at=" + [at.x, at.y, at.width, at.height].join());
        if (game) args.push("--quiet");
      }
      fs.writeFileSync(path.join(dir, "job.json"), JSON.stringify({ pid: process.pid, exe: process.execPath, home: this.home(), stage, version, args: args.map((a) => `"${a}"`).join(" ") }));
      fs.writeFileSync(script, "\uFEFF" + UPDATE_HELPER);
      const p = node_child_process.spawn(path.join(process.env.SystemRoot || "C:\\Windows", "System32", "WindowsPowerShell", "v1.0", "powershell.exe"), ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-WindowStyle", "Hidden", "-File", script], { cwd: dir, stdio: "ignore", windowsHide: true });
      p.on("error", () => {
      });
      p.unref();
      // The client only closes once the script that reopens it is running.
      for (let i = 0; !fs.existsSync(began); i++) {
        if (i > 150) throw new Error("the update script does not start on this PC");
        await new Promise((r) => setTimeout(r, 200));
      }
      console.log("[Update] closing to install", version);
      quitting = true;
      electron.app.quit();
    } catch (e) {
      console.warn("[Update]", e.message);
      this.installing = false;
      this.ready = null;
      this.set({ status: "error", message: e.message });
    }
  }
}
const selfUpdate = new SelfUpdate();
