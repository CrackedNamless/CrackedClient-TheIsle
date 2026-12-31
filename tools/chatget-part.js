/** The mod with the Italian chat, as files of a release: their sizes and SHA-256 come with the client. */
const CHAT_GET = __GET__;
/** Bytes per second: next to the game, and without it. */
const CHAT_GET_PLAY = 3e6;
const CHAT_GET_FREE = 1e7;
const CHAT_GET_GB = (n) => (n / 1e9).toFixed(1);
/**
 * Brings that mod to every Italian player, and to everybody who turns it on: in the background, slowly while the game is open, goes on where it stopped.
 * Not on a PC that has it, that had it and where the folder was deleted, or that could not run it.
 */
const chatGet = {
  timer: null,
  busy: false,
  now: "off",
  message: "",
  got: 0,
  speed: 0,
  rate: 15e5,
  fails: 0,
  nextAt: 0,
  gameAt: 0,
  control: null,
  total: () => CHAT_GET.files.size + CHAT_GET.model.size,
  home: () => path.join(mods.dir(), CHAT_GET.folder),
  temp: () => path.join(mods.dir(), "." + CHAT_GET.folder),
  /** Languages of this Windows and its region. */
  languages: () => [...electron.app.getPreferredSystemLanguages(), electron.app.getSystemLocale()],
  /** By itself only for Italians; for everybody else it is a choice in the menu of the mods. */
  wanted() {
    return settings.get().general.chatGet ?? this.languages().some((l) => /^it\b/i.test(l));
  },
  free: () => require("node:os").freemem(),
  /** Another address only in the tests; the sums are needed there too. */
  feed: () => process.env.CRACKED_HEADLESS ? process.env.CRACKED_MOD_FEED : `https://github.com/${UPDATE_REPO}/releases/download/${CHAT_GET.tag}/`,
  /** Is a translator for this PC in the folder, also one that is turned off? */
  have() {
    try {
      return fs.readdirSync(mods.dir(), { withFileTypes: true }).some((d) => {
        if (!d.isDirectory() || d.name.startsWith(".")) return false;
        try {
          return JSON.parse(fs.readFileSync(path.join(mods.dir(), d.name, "translate", "translate.json"), "utf8").replace(/^\uFEFF/, "")).mode !== "online";
        } catch {
          return false;
        }
      });
    } catch {
      return false;
    }
  },
  start() {
    if (this.timer || !this.feed()) return;
    this.timer = setInterval(() => void this.tick(), 1e4);
    void this.tick();
  },
  stop() {
    clearInterval(this.timer);
    this.timer = null;
    this.control?.abort();
  },
  set(now, message = "") {
    this.now = now;
    this.message = message;
  },
  tell(body) {
    console.log("[Italian chat]", body);
    sendAll("social:event", { type: "client:notice", title: "Italian chat", body });
  },
  /** For the menu of the mods; nothing when it is there. */
  view() {
    if (!this.feed() || this.have()) return null;
    const g = settings.get().general;
    return { on: this.wanted() && !g.chatGot, state: this.now, message: this.message, got: this.got, total: this.total(), speed: this.busy ? this.speed : 0 };
  },
  turn(on) {
    settings.patch("general", { chatGet: on, chatGot: false });
    console.log("[Italian chat] download", on ? "on" : "off");
    this.fails = this.nextAt = 0;
    if (on) void this.tick();
    else {
      this.control?.abort();
      this.set("off");
    }
  },
  async tick() {
    if (this.busy || quitting) return;
    const g = settings.get().general, now = Date.now();
    if (this.have()) {
      // Whoever deletes the folder later does not get it again.
      if (!g.chatGot) settings.patch("general", { chatGot: true });
      return this.set("done");
    }
    if (!this.wanted() || g.chatGot) return this.set("off");
    if (now < this.nextAt) return;
    if (!gameWindow.state.found) this.gameAt = 0;
    else this.gameAt ||= now;
    // Only next to the running game it can be seen whether the memory is enough.
    if (!g.chatFits) {
      if (!this.gameAt || now - this.gameAt < 12e4) return this.set("waiting", "Starts by itself while you play.");
      const free = this.free();
      if (free < CHAT_FREE_MIN) return this.set("waiting", `Needs ${CHAT_GET_GB(CHAT_FREE_MIN)} GB of free memory next to the game, this PC has ${CHAT_GET_GB(free)} GB now.`);
      settings.patch("general", { chatFits: true });
    }
    this.busy = true;
    try {
      await this.load();
      this.fails = 0;
    } catch (e) {
      if (this.wanted() && !quitting) {
        this.nextAt = Date.now() + Math.min(9e5, 3e4 * 2 ** this.fails++);
        this.set("waiting", e.wait || "The download was interrupted, it goes on by itself.");
        console.warn("[Italian chat]", e.message);
      }
    } finally {
      this.busy = false;
      this.control = null;
    }
  },
  async load() {
    const dir = this.temp(), model = path.join(dir, "translate", "model.gguf"), part = model + ".part", zip = path.join(dir, CHAT_GET.files.name), stand = path.join(dir, "parts.json"), size = (f) => fs.existsSync(f) ? fs.statSync(f).size : 0;
    fs.mkdirSync(path.dirname(model), { recursive: true });
    let good = 0;
    try {
      good = Number(JSON.parse(fs.readFileSync(stand, "utf8")).good) || 0;
    } catch {
    }
    const room = fs.statfsSync(dir), need = this.total() - size(part) - size(zip) + 1.5e9;
    if (room.bavail * room.bsize < need) throw Object.assign(new Error("not enough free space"), { wait: `Needs ${CHAT_GET_GB(need)} GB of free space on the drive of the client.` });
    this.control = new AbortController();
    const first = !size(part) && !size(zip);
    this.got = size(part) + size(zip);
    this.set("loading");
    const key = settings.get().hotkeys.mods?.label;
    if (first) this.tell(`Downloading in the background, ${CHAT_GET_GB(this.total())} GB.${key ? ` ${key} in the game to stop it.` : ""}`);
    else console.log("[Italian chat] download goes on at", CHAT_GET_GB(this.got), "GB");
    await this.file(CHAT_GET.files, zip, 0);
    let at = 0;
    for (const [i, p] of CHAT_GET.model.parts.entries()) {
      // Looked through already.
      if (i >= good || size(part) < at + p.size) {
        await this.file(p, part, at);
        fs.writeFileSync(stand, JSON.stringify({ good: i + 1 }));
      }
      at += p.size;
    }
    if (size(part) !== CHAT_GET.model.size) throw new Error("the model does not have the right size");
    this.set("installing");
    await new Promise((ok, no) => node_child_process.execFile(path.join(process.env.SystemRoot || "C:\\Windows", "System32", "tar.exe"), ["-xf", zip, "-C", dir], { windowsHide: true }, (e) => e ? no(e) : ok()));
    if (!fs.existsSync(path.join(dir, "translate", "translate.json"))) throw new Error("the files are not complete");
    if (!this.wanted()) throw new Error("turned off");
    fs.renameSync(part, model);
    for (const f of [zip, stand]) fs.rmSync(f, { force: true });
    fs.renameSync(dir, this.home());
    settings.patch("general", { chatGot: true });
    this.set("done");
    this.tell("Ready. Open the chat of the game: it is translated in the same place.");
    await mods.apply();
    syncOverlay();
  },
  /** One file of the release into `file` from `at` on; what is there already is kept, and checked with the rest. */
  async file(f, file, at) {
    const stream = await fs.promises.open(file, fs.existsSync(file) ? "r+" : "w+"), sum = require("node:crypto").createHash("sha256");
    let have = Math.min(f.size, Math.max(0, (await stream.stat()).size - at)), quiet = null, last = Date.now();
    try {
      if (have) for await (const b of fs.createReadStream(file, { start: at, end: at + have - 1, highWaterMark: 1 << 20 })) sum.update(b);
      if (have < f.size) {
        // A connection that says nothing any more.
        const signal = this.control.signal, dead = new AbortController();
        quiet = setInterval(() => Date.now() - last > 6e4 && dead.abort(), 5e3);
        const res = await electron.net.fetch(this.feed() + f.name, { cache: "no-store", headers: have ? { Range: `bytes=${have}-` } : {}, signal: AbortSignal.any([signal, dead.signal]) });
        if (res.status !== (have ? 206 : 200)) throw new Error(`download: HTTP ${res.status}`);
        let due = Date.now(), from = due, count = 0;
        for await (const b of res.body) {
          if (signal.aborted) throw new Error("stopped");
          if (have + b.length > f.size) throw new Error("the file is longer than expected");
          await stream.write(b, 0, b.length, at + have);
          sum.update(b);
          have += b.length;
          this.got += b.length;
          count += b.length;
          const now = last = Date.now(), play = gameWindow.state.found;
          if (now - from >= 1e4) {
            this.speed = count / (now - from) * 1e3;
            if (play) this.pace(this.speed, now);
            from = now;
            count = 0;
          }
          due = Math.max(due, now - 200) + b.length / (play ? this.rate : CHAT_GET_FREE) * 1e3;
          if (due > now + 15) await new Promise((r) => setTimeout(r, due - now));
          last = Date.now();
        }
        if (have < f.size) throw new Error("the connection was closed");
      }
      if (sum.digest("hex") !== f.sha256) {
        await stream.truncate(at);
        this.got = Math.max(0, this.got - f.size);
        throw new Error(f.name + " is damaged");
      }
    } finally {
      clearInterval(quiet);
      await stream.close();
    }
  },
  /** A line that does not manage this pace is full: the game gets a good part of it back, for a while. */
  pace(speed, now) {
    if (speed < this.rate * 0.85) {
      this.rate = Math.max(2e5, speed * 0.6);
      this.heldAt = now;
    } else if (now - (this.heldAt || 0) > 3e5) this.rate = Math.min(CHAT_GET_PLAY, this.rate * 1.25);
  }
};
