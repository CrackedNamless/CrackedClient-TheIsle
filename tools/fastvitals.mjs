// The stats from The Dino Den come up to 16 s late: stamina, food and water also come from the game's own icons on screen, 4 times a second (measured: no FPS cost). Usage: node fastvitals.mjs <src> (after lighter.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", ps: "out/main/screenreader.ps1", sh: "out/renderer/assets/SocialHub-Bs_qHbVL.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
/* reader: -HudOnly looks at the three icons and nothing else */
rep("ps", "[string]$TestFiles = '')", "[string]$TestFiles = '', [int]$Every = 250, [switch]$HudOnly)");
rep("ps", "  Start-Sleep -Milliseconds 150", "  Start-Sleep -Milliseconds $(if ($HudOnly) { $Every } else { 120 })");
rep("ps", "if ($now -ge $nextPanel -and $ocr", "if (-not $HudOnly -and $now -ge $nextPanel -and $ocr");
rep("ps", "$nextHud = $now + 500;", "$nextHud = $now + $(if ($HudOnly) { 0 } else { $Every });");
/* main */
rep("main", "    const wanted = !!this.timer && gameWindow.state.found && !live.self.online && settings.get().overlay.otherServers !== false && settings.get().overlay.enabled;\n", `    const o = settings.get().overlay, den = !!live.self.online;
    const wanted = !!this.timer && gameWindow.state.found && o.enabled && (den ? o.showVitals !== false : o.otherServers !== false);
    if (this.reader && this.readerDen !== den) {
      this.stopReader();
      this.wantedSince = this.lastStart = 0;
    }
`);
rep("main", "    this.lastStart = now;\n    this.startReader();", "    this.lastStart = now;\n    this.readerDen = den;\n    this.denHud = null;\n    this.denOff = {};\n    this.denApart = {};\n    this.startReader();");
rep("main", `"-ParentPid", String(process.pid)]`, `"-ParentPid", String(process.pid), ...this.readerDen ? ["-HudOnly"] : []]`);
rep("main", "  onMessage(m) {\n    if (live.self.online) return;\n", `  denHud = null;
  denOff = {};
  denApart = {};
  /** On The Dino Den: what the icons on screen say, until the server's next message. */
  onDenHud(m) {
    const now = Date.now(), hud = { at: now, seen: {} }, old = this.denHud;
    for (const k of ["stamina", "hunger", "thirst"]) {
      let v = m[k];
      const s = live.self[k];
      if (typeof v !== "number" || typeof s !== "number") continue;
      if (v < 0) {
        // Not recognised for a moment: keep the last one a little.
        if (old?.[k] != null && now - old.seen[k] < 900) hud[k] = old[k], hud.seen[k] = old.seen[k];
        continue;
      }
      if (k !== "stamina") v = this.denLevel(k, v, s, now);
      if (this.denOff[k]) {
        // Misread before: used again as soon as it agrees with the server for a few seconds.
        if (Math.abs(v - s) > 0.15) this.denApart[k] = now;
        else if (now - this.denApart[k] > 5e3) {
          this.denOff[k] = false;
          this.denApart[k] = 0;
          console.log(\`[Vitals] \${k} on screen is right again\`);
        }
        continue;
      }
      // The server's stats are late, seen up to 20 s, and near full the icon shows up to 5% more. Only a big difference that stays means a misread icon.
      if (Math.abs(v - s) <= 0.35) this.denApart[k] = 0;
      else if (!this.denApart[k]) this.denApart[k] = now;
      else if (now - this.denApart[k] > 45e3) {
        this.denOff[k] = true;
        this.denApart[k] = now;
        console.log(\`[Vitals] \${k} on screen \${v} but \${s} from the server: using the server\`);
        continue;
      }
      hud[k] = Math.min(1, v);
      hud.seen[k] = now;
    }
    const before = JSON.stringify(this.denVitals());
    this.denHud = hud;
    if (JSON.stringify(this.denVitals()) !== before) this.emit("change");
  }
  denShift = { hunger: 0, thirst: 0 };
  denStill = {};
  /** Food or water from its icon. Measured: the stomach is full at about 87%; what is left of the difference is learned from the server while the level hardly moves. */
  denLevel(k, icon, s, now) {
    const food = k === "hunger", v = food ? (6.6 + 67 * icon) / 83.8 : icon;
    // Under the outline of the icon the level cannot be seen.
    if (icon >= 0.985) return Math.max(s, food ? 0.88 : 0.96);
    if (icon <= 0.02) return Math.min(s, 0.08);
    const q = this.denStill[k];
    if (!q || Math.abs(q.v - v) > 0.03) this.denStill[k] = { v, at: now };
    else if (now - q.at > 25e3 && Math.abs(s - v) < 0.12) this.denShift[k] += (s - v - this.denShift[k]) * 0.01;
    return Math.max(0, Math.min(1, v + this.denShift[k]));
  }
  denVitals() {
    const h = this.denHud, out = denStats.values();
    if (!h || !live.self.online || Date.now() - h.at > 1500) return out;
    if (h.stamina != null) out.stamina = Math.round(h.stamina * 100) / 100;
    for (const k of ["hunger", "thirst"]) if (h[k] != null) out[k] = Math.round(h[k] * 100) / 100;
    return out;
  }
  onMessage(m) {
    if (live.self.online) {
      if (m.t === "hud" && this.readerDen) this.onDenHud(m);
      else if (m.t === "ready") {
        this.failures = 0;
        console.log("[ScreenReader] ready, stats only");
      }
      return;
    }
`);
rep("main", "return local ? { ...live.self, local, server } : { ...live.self, server };", "return local ? { ...live.self, local, server } : { ...live.self, ...localPosition.denVitals(), server };");
/* health and growth: The Dino Den's live message brings new ones only every ~20 s. Its "live dinosaur" answer (the one of the quick actions) is asked too, and used only while it proves to be ahead. */
rep("main", "const denRain = new DenRain();\n", `const denRain = new DenRain();
const DEN_STATS_MS = 4e3;
const DEN_STATS_TRIES = 45;
class DenStats {
  timer = null;
  busy = false;
  off = false;
  last = {};
  before = {};
  changes = 0;
  fresh = {};
  asked = 0;
  ahead = 0;
  behind = 0;
  since = 0;
  start() {
    if (this.timer) return;
    this.timer = setInterval(() => void this.tick(), DEN_STATS_MS);
    live.on("self", () => this.onSelf());
  }
  onSelf() {
    if (!live.self.online) {
      this.last = {};
      this.before = {};
      this.fresh = {};
      return;
    }
    for (const k of ["health", "growth"]) {
      const v = live.self[k];
      if (typeof v !== "number" || v === this.last[k]) continue;
      if (this.last[k] != null) {
        this.before[k] = this.last[k];
        if (k === "health") this.changes++;
      }
      this.last[k] = v;
      // The live message has moved on: it counts until the next answer.
      delete this.fresh[k];
    }
  }
  async tick() {
    const o = settings.get().overlay;
    if (this.busy || this.off || !live.self.online || !o.enabled || o.showVitals === false || !gameWindow.state.foreground) return;
    this.busy = true;
    try {
      const d = await auth.apiFetch("/me/live-dino");
      if (!live.self.online || !d?.online) return;
      if (!this.since) this.since = Date.now();
      this.asked++;
      const old = JSON.stringify(this.values());
      for (const k of ["health", "growth"]) {
        const v = d[k];
        delete this.fresh[k];
        if (typeof v !== "number" || v < 0 || v > 1 || typeof this.last[k] !== "number" || Math.abs(v - this.last[k]) < 6e-3) continue;
        // The value before the current one: this answer is the older of the two.
        if (this.before[k] != null && Math.abs(v - this.before[k]) < 6e-3) {
          if (k === "health") this.behind++;
          continue;
        }
        if (k === "health") this.ahead++;
        this.fresh[k] = { v, at: Date.now() };
      }
      if (JSON.stringify(this.values()) !== old) localPosition.emit("change");
      if (this.asked % DEN_STATS_TRIES === 0) {
        console.log(\`[Stats] in \${Math.round((Date.now() - this.since) / 1e3)} s: health changed \${this.changes} times in the live message; \${this.asked} questions, ahead \${this.ahead}, behind \${this.behind}\`);
        if (this.changes >= 5 && this.ahead === 0) {
          this.off = true;
          console.log("[Stats] asking does not help, stopped");
        }
      }
    } catch {
      // A server that does not answer: the live message goes on.
    } finally {
      this.busy = false;
    }
  }
  values() {
    const out = {};
    if (live.self.online) for (const k in this.fresh) if (Date.now() - this.fresh[k].at < 15e3) out[k] = this.fresh[k].v;
    return out;
  }
}
const denStats = new DenStats();
`);
rep("main", '  live.on("self", () => sendAll("live:self", selfPayload()));', '  denStats.start();\n  live.on("self", () => sendAll("live:self", selfPayload()));');
/* growth with a decimal, when the server gives one */
rep("ov", "    const critical = computed(() => props.meta.key !== \"growth\"", `    const shown = computed(() => {
      const v = Math.max(0, Math.min(1, props.value));
      if (props.meta.key !== "growth" || v >= 1 || Math.abs(v * 100 - Math.round(v * 100)) < 1e-3) return pct.value;
      return (Math.floor(v * 1e3) / 10).toFixed(1);
    });
    const critical = computed(() => props.meta.key !== "growth"`);
rep("ov", 'createBaseVNode("span", _hoisted_4$a, toDisplayString(pct.value), 1)', 'createBaseVNode("span", _hoisted_4$a, toDisplayString(shown.value), 1)');
/* map that does not turn: only the small arrow does, fewer drawings are enough */
rep("sh", "      if (!turning && now - lastPaint < MM_SLOW_MS) return;", "      if (!(turning && props.rotate) && now - lastPaint < (turning ? 60 : MM_SLOW_MS)) return;");
rep("sh", "      painted = turning;", "      painted = turning && props.rotate;");
for (const k in T) fs.writeFileSync(path.join(S, F[k]), T[k]);
console.log("fast vitals ok");
