// Time of the server in the Server info widget, on every server: read from the game's own Status Report (Tab), then carried on by the client, which learns how long day and night last there. Usage: node servertime.mjs <src>
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2]; let f, t;
const open = (n) => { f = path.join(S, n); t = fs.readFileSync(f, "utf8"); }, save = () => fs.writeFileSync(f, t);
const rep = (a, b) => { const c = t.split(a).length - 1; if (c !== 1) throw new Error(`servertime: expected 1, found ${c}: ${a.slice(0, 90)}`); t = t.replace(a, () => b); };

// Same in main and overlay. The game's day goes from 6:00 to 18:00; day and night have their own length in real minutes.
const ADVANCE = `const DAWN = 360, DUSK = 1080;
/** Time of day (minutes) after \`real\` more minutes on a server where day and night last \`day\` and \`night\` real minutes. */
function advanceClock(min, real, day, night) {
  real %= day + night;
  for (; ; ) {
    const light = min >= DAWN && min < DUSK, rate = 720 / (light ? day : night), left = light ? DUSK - min : min < DAWN ? DAWN - min : 1440 + DAWN - min;
    if (real * rate < left) return (min + real * rate) % 1440;
    real -= left / rate;
    min = light ? DUSK : DAWN;
  }
}
`;

/* ---- screen reader: the Status Report on The Dino Den too ---- */
open("out/main/screenreader.ps1");
rep("    if (-not $HudOnly -and $now -ge $nextPanel -and $ocr -and [SR]::PanelOpen()) { Emit (PanelMessage); $nextPanel = $clock.ElapsedMilliseconds + 500 }",
  "    if ((-not $HudOnly -or $p -eq 2) -and $now -ge $nextPanel -and $ocr -and [SR]::PanelOpen()) { Emit (PanelMessage); $nextPanel = $clock.ElapsedMilliseconds + 500 }");
save();

/* ---- main ---- */
open("out/main/index.js");
rep("class LocalPosition extends node_events.EventEmitter {\n", ADVANCE + `const CLOCK_FILE = () => path.join(electron.app.getPath("userData"), "server-clock.json");
/** Usual lengths of The Isle, until the server's own are known. */
const CLOCK_DAY = 45, CLOCK_NIGHT = 20;
/** A reading older than this is not carried on any more. */
const CLOCK_STALE_MS = 3 * 36e5;
/** The time in the Status Report ("Time: 17:30"), when both OCR passes agree; null otherwise. */
function panelTime(msg) {
  const reads = (msg.reads || []).map((r) => {
    const w = (Array.isArray(r?.w) ? r.w : []).find((w2) => w2 && w2.y >= 100 && w2.y <= 138 && w2.x >= 480 && /^\\D{0,8}\\d{1,2}[:.;]\\d\\d$/.test(w2.s));
    const m = w && /(\\d{1,2})[:.;](\\d\\d)$/.exec(w.s);
    return m && +m[1] < 24 && +m[2] < 60 ? +m[1] * 60 + +m[2] : null;
  });
  return reads.length >= 2 && reads[0] !== null && reads.every((v) => v === reads[0]) ? reads[0] : null;
}
/** Shortest way from b to a on the clock. */
const clockDiff = (a, b) => ((a - b) % 1440 + 2160) % 1440 - 720;
/** Clock of each server: { at, min } = the last reading, \`reads\` = earlier ones, from which the lengths of day and night are worked out. */
class ServerClock {
  all = {};
  key = "";
  last = null;
  saveTimer = null;
  constructor() {
    try {
      const raw = JSON.parse(fs.readFileSync(CLOCK_FILE(), "utf8"));
      for (const [k, v] of Object.entries(raw || {})) if (v && Array.isArray(v.reads) && v.reads.every((r) => Number.isFinite(r?.at) && Number.isFinite(r?.min))) this.all[k] = v;
    } catch (e) {
      if (e.code !== "ENOENT") console.warn("[Clock] could not read:", e.message);
    }
    // Readings of earlier versions: worked out again.
    for (const [k, v] of Object.entries(this.all)) this.learn(v, k);
  }
  /** Every server of The Dino Den has its own time. */
  keyOf(server) {
    if (server.kind === "yellowtones") return "yellowtones";
    if (server.kind !== "den" && server.kind !== "other") return "";
    const norm = normName(server.kind === "den" && live.self.online ? live.self.serverName || live.server?.name || localPosition.serverName : server.name);
    if (!norm) return server.kind === "den" ? "den" : "";
    return Object.keys(this.all).find((k) => k.startsWith("server:") && sameServerName(k.slice(7), norm)) || "server:" + norm;
  }
  /** Called all the time with the server the player is on. */
  follow(server) {
    if (server.kind === "none") {
      this.key = "";
      return;
    }
    const key = this.keyOf(server);
    if (!key || key === this.key) return;
    const old = this.all[this.key], now = Date.now();
    // Same server, now known by its real name: keep what was just read.
    if (old?.at && now - old.at < 12e4 && !this.all[key]?.at) this.all[key] = { ...this.all[key], at: old.at, min: old.min, reads: [...this.all[key]?.reads || [], { at: old.at, min: old.min }] };
    this.key = key;
    localPosition.emit("change");
  }
  panel(msg) {
    const min = panelTime(msg);
    if (min === null) return;
    this.follow(localPosition.server());
    if (this.key) this.read(min, Date.now());
  }
  read(min, now) {
    const c = this.all[this.key] ||= { reads: [] }, seen = this.last;
    this.last = { min, at: now, key: this.key };
    // The minute just changed before our eyes: exact. Otherwise it is somewhere within the minute.
    const flip = seen && seen.key === this.key && now - seen.at < 1500 && clockDiff(min, seen.min) === 1;
    const fits = c.at && now - c.at < CLOCK_STALE_MS && Math.abs(clockDiff(this.now(c, now), min + 0.5)) <= 0.5;
    if (flip || !fits) {
      const had = c.at && now - c.at < CLOCK_STALE_MS ? clockDiff(this.now(c, now), min + 0.5) : null;
      c.at = now;
      c.min = flip ? min : min + 0.5;
      if (had === null || Math.abs(had) > 3) console.log(\`[Clock] \${this.key}: \${String(Math.floor(min / 60)).padStart(2, "0")}:\${String(min % 60).padStart(2, "0")}\${had === null ? "" : \`, was \${Math.round(had)} min off\`}\`);
    }
    const prev = c.reads[c.reads.length - 1];
    if (!prev || now - prev.at >= 2e4) {
      c.reads.push({ at: now, min: flip ? min : min + 0.5 });
      if (c.reads.length > 60) c.reads.shift();
      this.learn(c);
    }
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.save(), 3e3);
    localPosition.emit("change");
  }
  now(c, now) {
    return advanceClock(c.min, Math.max(0, now - c.at) / 6e4, c.day || CLOCK_DAY, c.night || CLOCK_NIGHT);
  }
  /** The pair of lengths that explains the readings best; near the usual ones where they say nothing. First in whole minutes, then in tenths over all longer stretches. */
  learn(c, key = this.key) {
    const pairs = [];
    for (let i = 1; i < c.reads.length; i++) {
      const a = c.reads[i - 1], b = c.reads[i], real = (b.at - a.at) / 6e4;
      if (real >= 0.3 && real <= 40) pairs.push([a.min, b.min, real]);
    }
    if (!pairs.length) return;
    let best = Infinity, day = CLOCK_DAY, night = CLOCK_NIGHT;
    for (let d = 5; d <= 240; d++) for (let n = 1; n <= 180; n++) {
      let bad = 2 * (Math.log(d / CLOCK_DAY) ** 2 + Math.log(n / CLOCK_NIGHT) ** 2);
      for (let i = 0; i < pairs.length && bad < best; i++) {
        const off = Math.max(0, Math.abs(clockDiff(advanceClock(pairs[i][0], pairs[i][2], d, n), pairs[i][1])) - 0.6);
        bad += Math.min(off, 20) ** 2;
      }
      if (bad < best) best = bad, day = d, night = n;
    }
    const long = [];
    for (let i = 0; i < c.reads.length; i++) for (let j = i + 1; j < c.reads.length && c.reads[j].at - c.reads[i].at <= 24e5; j++) {
      const real = (c.reads[j].at - c.reads[i].at) / 6e4;
      if (real >= 0.3 && Math.abs(clockDiff(advanceClock(c.reads[i].min, real, day, night), c.reads[j].min)) < 25) long.push([c.reads[i].min, c.reads[j].min, real]);
    }
    if (long.length) {
      const d0 = day, n0 = night;
      best = Infinity;
      for (let i = -20; i <= 20; i++) for (let j = -20; j <= 20; j++) {
        const d = d0 + i / 10, n = n0 + j / 10;
        if (n < 0.5) continue;
        let bad = 0.5 * (Math.log(d / d0) ** 2 + Math.log(n / n0) ** 2);
        for (let k = 0; k < long.length && bad < best; k++) bad += clockDiff(advanceClock(long[k][0], long[k][2], d, n), long[k][1]) ** 2;
        if (bad < best) best = bad, day = Math.round(d * 10) / 10, night = Math.round(n * 10) / 10;
      }
    }
    // Known once the readings cover half an hour of the clock in that part of the day.
    let light = 0, dark = 0;
    for (const [a, b, real] of pairs) {
      if (Math.abs(clockDiff(advanceClock(a, real, day, night), b)) > 3) continue;
      const inDay = (m) => m >= DAWN && m < DUSK, run = ((b - a) % 1440 + 1440) % 1440;
      if (inDay(a) && inDay(b) && b >= a) light += run;
      else if (!inDay(a) && !inDay(b) && run < 720) dark += run;
    }
    const was = \`\${c.day} \${c.night} \${c.dayKnown} \${c.nightKnown}\`;
    Object.assign(c, { day, night, dayKnown: light >= 30, nightKnown: dark >= 30 });
    if (was !== \`\${day} \${night} \${c.dayKnown} \${c.nightKnown}\`) console.log(\`[Clock] \${key}: day \${day} min\${c.dayKnown ? "" : " (guess)"}, night \${night} min\${c.nightKnown ? "" : " (guess)"}, \${pairs.length} readings\`);
  }
  /** The server was started at \`since\`: a time read before that is worth nothing. */
  started(key, since) {
    const c = this.all[key];
    if (!c?.at || c.at > since - 6e4) return;
    c.at = 0;
    c.reads = [];
    localPosition.emit("change");
  }
  save() {
    const keys = Object.keys(this.all), at = (k) => this.all[k].reads[this.all[k].reads.length - 1]?.at || 0;
    for (const k of keys.sort((a, b) => at(b) - at(a)).slice(60)) delete this.all[k];
    try {
      fs.writeFileSync(CLOCK_FILE() + ".tmp", JSON.stringify(this.all));
      fs.renameSync(CLOCK_FILE() + ".tmp", CLOCK_FILE());
    } catch (e) {
      console.warn("[Clock] could not save:", e.message);
    }
  }
  /** For the widget; null = not read yet on this server. */
  payload() {
    const c = this.all[this.key];
    if (!c?.at || Date.now() - c.at > CLOCK_STALE_MS) return null;
    return { at: c.at, min: c.min, day: c.day || CLOCK_DAY, night: c.night || CLOCK_NIGHT, dayKnown: !!c.dayKnown, nightKnown: !!c.nightKnown };
  }
}
class LocalPosition extends node_events.EventEmitter {
`);
rep("const localPosition = new LocalPosition();\n", "const localPosition = new LocalPosition();\nconst serverClock = new ServerClock();\n");
rep("      settings.followServer(this.server());\n", "      settings.followServer(this.server());\n      serverClock.follow(this.server());\n");
rep('      if (m.t === "hud" && this.readerDen) this.onDenHud(m);\n', '      if (m.t === "hud" && this.readerDen) this.onDenHud(m);\n      else if (m.t === "panel") serverClock.panel(m);\n');
rep("      const p = parsePanel(m);\n      if (!p) return;\n      if (p.name) {\n        this.serverName = p.name;\n        this.nameAt = Date.now();\n      }\n",
  "      const p = parsePanel(m);\n      if (p?.name) {\n        this.serverName = p.name;\n        this.nameAt = Date.now();\n      }\n      serverClock.panel(m);\n      if (!p) return;\n");
rep("  const server = localPosition.server();\n  if (server.kind === \"yellowtones\" && localPosition.inWorld", "  const server = localPosition.server();\n  if (localPosition.present()) server.clock = serverClock.payload();\n  if (server.kind === \"yellowtones\" && localPosition.inWorld");
rep('      if (typeof isle?.players !== "number") throw new Error("no player count");\n', '      if (typeof isle?.players !== "number") throw new Error("no player count");\n      if (isle.uptimeS > 0) serverClock.started("yellowtones", Date.now() - isle.uptimeS * 1e3);\n');
// The widget is wider now: the wallet makes room, where it was never moved.
rep('      wallet: { corner: "top-left", x: 232, y: 24 },\n', '      wallet: { corner: "top-left", x: 392, y: 24 },\n');
rep("const mergeLayout = (overlay, hotkeys2) => {\n", `const makeRoom = (o) => {
  const w = o?.placements?.wallet;
  if (w && w.corner === "top-left" && w.x === 232 && w.y === 24) w.x = 392;
};
const mergeLayout = (overlay, hotkeys2) => {
  makeRoom(overlay);
`);
rep("      const pl = raw?.overlay?.placements;\n", "      makeRoom(raw?.overlay);\n      const pl = raw?.overlay?.placements;\n");
save();

/* ---- overlay ---- */
open("out/renderer/assets/overlay-R-SB6i0q.js");
rep('const _sfc_main$b = /* @__PURE__ */ defineComponent({\n  __name: "ServerInfoWidget",\n', ADVANCE + `const SunIcon = createLucideIcon("sun", [["circle", { cx: "12", cy: "12", r: "4", key: "a" }], ...["M12 2v2", "M12 20v2", "m4.93 4.93 1.41 1.41", "m17.66 17.66 1.41 1.41", "M2 12h2", "M20 12h2", "m6.34 17.66-1.41 1.41", "m19.07 4.93-1.41 1.41"].map((d) => ["path", { d, key: d }])]);
const MoonIcon = createLucideIcon("moon", [["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a" }]]);
/** What the widget shows now: { time, night, left (real minutes to dusk or dawn), about }. */
function clockNow(c, now) {
  const min = advanceClock(c.min, Math.max(0, now - c.at) / 6e4, c.day, c.night), night = min < DAWN || min >= DUSK, m = Math.floor(min);
  const left = (night ? min < DAWN ? DAWN - min : 1440 + DAWN - min : DUSK - min) * (night ? c.night : c.day) / 720;
  return { time: String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"), night, left, about: night ? !c.nightKnown : !c.dayKnown };
}
/** Drawn by hand, so it is a component of its own: the parent only tells it when the clock changes. */
const ServerClockPart = _export_sfc(defineComponent({
  __name: "ServerClockPart",
  props: { clock: {} },
  setup(__props) {
    const props = __props, nowMs = ref(Date.now());
    const clockTimer = setInterval(() => {
      if (props.clock) nowMs.value = Date.now();
    }, 1e3);
    onBeforeUnmount(() => clearInterval(clockTimer));
    const shown = computed(() => props.clock ? clockNow(props.clock, Math.max(nowMs.value, props.clock.at)) : null);
    return () => {
      const s = shown.value;
      if (!s) return createBaseVNode("span", { key: "clock", "data-clock": "ask", class: "stat", style: { color: "rgba(255,255,255,.55)" }, title: "The time is read from the game's Status Report" }, [
        createVNode(SunIcon, { class: "h-3.5 w-3.5 shrink-0", style: { color: "rgba(255,255,255,.4)" } }),
        createBaseVNode("span", { class: "lbl" }, "press Tab for the time")
      ]);
      const soon = s.left <= 5, tint = s.night ? "#a5b4fc" : "#fcd34d", left = s.left < 1 ? "<1" : String(Math.round(s.left));
      return createBaseVNode("span", {
        key: "clock",
        "data-clock": s.night ? "night" : "day",
        class: "stat", style: { color: "rgba(255,255,255,.7)" },
        title: s.about ? "Estimated: the length of day and night on this server is still being learned. Open Tab now and then." : "Time on this server"
      }, [
        createVNode(s.night ? MoonIcon : SunIcon, { class: "h-3.5 w-3.5 shrink-0", style: { color: tint } }),
        createBaseVNode("b", { class: "num", style: { color: "#fff" } }, toDisplayString(s.time)),
        createBaseVNode("span", { class: "lbl", style: soon ? { color: s.night ? "#fcd34d" : "#a5b4fc", opacity: 1, fontWeight: 700 } : {} }, (s.night ? "day in " : "night in ") + (s.about && s.left >= 1 ? "~" : "") + left + " min")
      ]);
    };
  }
}), [["__scopeId", "data-v-58e29727"]]);
const _sfc_main$b = /* @__PURE__ */ defineComponent({
  __name: "ServerInfoWidget",
`);
rep(`  props: {
    server: {}
  },
  setup(__props) {
    return (_ctx2, _cache2) => {
      return openBlock(), createElementBlock("div", {
        class: "box-border flex h-full w-full items-center gap-4 bg-steel-950/80 px-3 leading-none",
        style: { "border"`, `  props: {
    server: {},
    clock: {}
  },
  setup(__props) {
    return (_ctx2, _cache2) => {
      return openBlock(), createElementBlock("div", {
        class: "box-border flex h-full w-full items-center gap-4 bg-steel-950/80 px-3 leading-none",
        style: { "white-space": "nowrap", "border"`);
rep(`        createBaseVNode("span", _hoisted_2$b, [`, `        __props.server.players === null ? (openBlock(), createElementBlock("i", { key: "p0", style: { display: "none" } })) : (openBlock(), createElementBlock("span", { key: "p1", ..._hoisted_2$b }, [`);
rep(`{ class: "lbl" }, "online", -1))
        ]),`, `{ class: "lbl" }, "online", -1))
        ])),`);
rep(`createBaseVNode("span", { class: "lbl" }, "staff", -1))
        ], 2))
      ], 8, _hoisted_1$b);`, `createBaseVNode("span", { class: "lbl" }, "staff", -1))
        ], 2)),
        __props.clock === void 0 ? createCommentVNode("", true) : (openBlock(), createBlock(ServerClockPart, { key: "clock", clock: __props.clock }, null, 8, ["clock"]))
      ], 8, _hoisted_1$b);`);
// Never cut: as wide as chosen, or as its text needs.
rep("      const st = { width: `${b.width}px`, zoom: String(b.zoom), overflow: \"hidden\" };\n", "      const st = { width: `${b.width}px`, zoom: String(b.zoom), overflow: \"hidden\" };\n      if (props.id === \"server\") Object.assign(st, { width: \"max-content\", minWidth: `${b.width}px` });\n");
rep('  return key === "minimap" || key === "vitals" || server?.kind === "yellowtones" && (key === "server" || key === "prime" || key === "group");', '  return key === "minimap" || key === "vitals" || key === "server" && !!server && server.kind !== "none" || server?.kind === "yellowtones" && (key === "prime" || key === "group");');
rep("(live.self.online || onYellowtones.value && live.self.server.players != null || edit.value && (live.self.server?.den || onYellowtones.value)));", "(live.self.online || live.self.server?.clock !== void 0 || onYellowtones.value && live.self.server.players != null || edit.value && serverOffers(live.self.server, \"server\")));");
rep('staff: null } : live.server);\n', 'staff: null } : live.self.online || live.self.server?.den && edit.value ? live.server : { name: live.self.server?.name, players: null, staff: null });\n    const serverTime = computed(() => live.self.server?.clock !== void 0 ? live.self.server.clock : edit.value ? null : void 0);\n');
rep('players: live.self.server.players ?? "\\u2013", max', 'players: live.self.server.players ?? (edit.value ? "\\u2013" : null), max');
rep('                  server: serverInfo.value\n                }, null, 8, ["server"])', '                  server: serverInfo.value,\n                  clock: serverTime.value\n                }, null, 8, ["server", "clock"])');
save();

/* ---- client window ---- */
open("out/renderer/assets/SocialHub-Bs_qHbVL.js");
rep('      wallet: { corner: "top-left", x: 232, y: 24 },\n', '      wallet: { corner: "top-left", x: 392, y: 24 },\n');
save();
open("out/renderer/assets/index-B4mhdEDq.js");
rep('  return key === "minimap" || key === "vitals" || server?.kind === "yellowtones" && (key === "server" || key === "prime" || key === "group");', '  return key === "minimap" || key === "vitals" || key === "server" && !!server && server.kind !== "none" || server?.kind === "yellowtones" && (key === "prime" || key === "group");');
rep(`          unref(live).self.server?.den || unref(live).self.server?.kind === "yellowtones" ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showServer",`, `          unref(live).self.server && unref(live).self.server.kind !== "none" ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showServer",`);
rep('hint: unref(live).self.server?.den ? "Players online and staff online on your current server." : "Players online on your current server."', 'hint: (unref(live).self.server?.den ? "Players, staff and " : unref(live).self.server?.kind === "yellowtones" ? "Players and " : "The ") + "time of day on your server, with the minutes left to night or day. Open the game\'s Tab page once to read the time; the more often you open it, the better it knows how long day and night last there."');
save();
console.log("servertime ok");
