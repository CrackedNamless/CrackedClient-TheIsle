// Time of the server in the Server info widget: made-up Status Reports, learning of the lengths, every kind of server. Outside the screen.
import fs from "node:fs"; import path from "node:path"; import { spawn, execFileSync } from "node:child_process";
const D = path.resolve("tmp/sttest"), P = path.resolve("tmp/prof-st"); for (const d of [D, P]) fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync("src/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"), fsx = require("fs"), out = ${JSON.stringify(path.resolve("shots"))} + "/"; const w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
let bad = 0; const ok = (n, v, got) => { if (!v) bad++; say(v ? "ok  " : "FAIL", n, got === undefined ? "" : JSON.stringify(got)); };
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.setFocusable = () => {};
  globalThis.fetch = async (u) => { if (String(u).includes("/api/status")) return new Response(JSON.stringify({ isle: { players: 661, max: 1000, uptimeS: up } })); throw new Error("offline"); }; let up = 1e5;
  const txt = () => overlayWin.webContents.executeJavaScript("(document.querySelector('[data-widget=server]')?.innerText||'(hidden)').replace(/\\\\s+/g,' ').trim()");
  const until = async (n, f) => { let v; for (let i = 0; i < 60; i++) { await overlayWin.webContents.capturePage({ x: 0, y: 0, width: 10, height: 10 }); v = await txt(); if (f(v)) return ok(n, true, v); await w(150); } ok(n, false, v); };
  const shot = async (n) => fsx.writeFileSync(out + n, (await overlayWin.webContents.capturePage({ x: 0, y: 0, width: 900, height: 130 })).toPNG());
  const words = (tm, extra = []) => [{ s: "Time:", x: 542, y: 118 }, { s: tm, x: 624, y: 119 }, ...extra], panel = (a, b = a) => ({ t: "panel", growth: -1, reads: [{ w: words(a) }, { w: words(b) }] });
  ok("reads 17:30", panelTime(panel("17:30")) === 1050); ok("reads 6:39", panelTime(panel("6:39")) === 399); ok("glued label", panelTime(panel("Time:6:39")) === 399);
  ok("passes disagree", panelTime(panel("17:30", "17:36")) === null); ok("nonsense", panelTime(panel("27:61")) === null); ok("nothing", panelTime({ reads: [] }) === null);
  // Learning: a server with its own lengths, read now and then, whole minutes only.
  for (const [d, n] of [[45, 20], [45, 5], [60, 30], [48, 12], [120, 10], [31.4, 20.4]]) {
    const c = new ServerClock(); c.all = {}; c.save = () => {}; c.key = "x"; let at = 1e12, real = 0; const t0 = 700, steps = [0.5, 3, 7, 4, 9, 2, 11, 5, 6, 8, 1, 10, 3, 6, 4, 9, 12, 5, 3, 3, 2, 2, 2, 6, 7, 4, 2, 3, 3, 9, 4], t1 = Date.now();
    for (const s of steps) { real += s; c.read(Math.floor(advanceClock(t0, real, d, n)), at + real * 6e4); }
    const x = c.all.x; ok("learns " + d + "/" + n, Math.abs(x.day - d) <= Math.max(1, d * 0.02) && Math.abs(x.night - n) <= 1 && x.dayKnown, [x.day, x.night, x.dayKnown, x.nightKnown, Date.now() - t1 + " ms"]);
    const in20 = clockDiff(c.now(x, at + (real + 20) * 6e4), advanceClock(t0, real + 20, d, n)); ok("  20 minutes later within 6 game minutes", Math.abs(in20) <= 6 * (n < 10 ? 3 : 1), Math.round(in20 * 10) / 10);
  }
  { // Real readings of EU #2: what the clock would have said at 21:41, learning only from the earlier ones.
    const at = (h, m, s) => Date.UTC(2026, 11, 29, h, m, s), R = [[at(18,7,14), 503], [at(18,8,10), 525], [at(18,17,0), 727], [at(18,17,20), 735], [at(18,17,59), 750], [at(18,38,35), 1301]];
    const c = new ServerClock(); c.all = {}; c.save = () => {}; c.key = "eu"; R.slice(0, 5).forEach(([a, m]) => c.read(m, a)); const x = c.all.eu, off = clockDiff(c.now(x, R[5][0]), 1301.5); say("EU #2 before 21:41:", x.day, x.night, "off by", Math.round(off * 10) / 10, "game minutes");
    c.read(R[5][1], R[5][0]); say("EU #2 after:", x.day, x.night); let worst = 0; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) worst = Math.max(worst, Math.abs(clockDiff(advanceClock(R[i][1] + 0.5, (R[j][0] - R[i][0]) / 6e4, x.day, x.night), R[j][1] + 0.5))); ok("EU #2: every reading explained within 2 minutes", worst <= 2, Math.round(worst * 10) / 10); }
  // The widget.
  serverClock.all = {}; gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; localPosition.look = () => {}; localPosition.supervise = () => {}; localPosition.start(); yellowtonesPlayers.start(); syncOverlay();
  await until("menus: hidden", (v) => v === "(hidden)");
  localPosition.serverName = "Some Other Server"; localPosition.setWorld(true); await until("other server, not read yet", (v) => /^press Tab for the time$/i.test(v)); await shot("time-ask.png");
  localPosition.onMessage(panel("17:30")); await until("other server, day", (v) => /^17:30 night in ~2 min$/i.test(v)); await shot("time-soon.png");
  localPosition.onMessage(panel("12:00")); await until("noon", (v) => /^12:0\\d night in ~2[23] min$/i.test(v)); await shot("time-day.png");
  localPosition.onMessage(panel("22:10")); await until("night", (v) => /^22:1\\d day in ~13 min$/i.test(v)); await shot("time-night.png");
  Object.assign(serverClock.all[serverClock.key], { dayKnown: true, nightKnown: true }); localPosition.emit("change"); await until("known lengths: no ~", (v) => /day in 1[23] min$/i.test(v));
  const k1 = serverClock.key; localPosition.setWorld(false); localPosition.serverName = ""; await until("menus again: hidden", (v) => v === "(hidden)");  await w(1000);
  localPosition.serverName = "Yellowtones Survival - Dino AI"; localPosition.setWorld(true); yellowtonesPlayers.askedAt = 0; await until("Yellowtones, not read", (v) => /661 \\/ 1000 online press Tab/i.test(v));
  yellowtonesPlayers.info = null; localPosition.emit("change"); await until("Yellowtones, count lost", (v) => /^press Tab/i.test(v)); yellowtonesPlayers.info = { players: 662, max: 1000 }; localPosition.emit("change"); await until("count back", (v) => /^662 \\/ 1000/.test(v)); yellowtonesPlayers.info = { players: 661, max: 1000 };
  localPosition.onMessage(panel("6:39")); await until("Yellowtones", (v) => /661 \\/ 1000 online 0?6:[34]\\d night in ~4\\d min/i.test(v)); await shot("time-yt.png");
  ok("own clock per server", serverClock.key === "yellowtones" && k1.startsWith("server:"), [k1, serverClock.key]);
  serverClock.all.yellowtones.at -= 3e5; up = 60; yellowtonesPlayers.askedAt = 0; await until("restarted: asks again", (v) => /press Tab/i.test(v));
  localPosition.setWorld(false); localPosition.serverName = ""; await w(900);
  live.server = { players: 90, staff: 2, name: "TDD" }; live.self = { ...live.self, online: true, serverName: "NA #1" }; sendAll("live:self", selfPayload()); sendAll("live:server", live.server);
  await until("den, not read", (v) => /^90 online 2 staff press Tab/i.test(v)); localPosition.onMessage(panel("5:20")); await until("den NA #1", (v) => /^90 online 2 staff 0?5:2\\d day in ~1 min/i.test(v)); await shot("time-den.png");
  live.self = { ...live.self, serverName: "NA #2" }; serverClock.last = null; serverClock.all[serverClock.key].at -= 3e5; await until("den NA #2 has its own", (v) => /press Tab/i.test(v));
  live.self = { ...live.self, serverName: "NA #1" }; await until("back on NA #1: carried on", (v) => /0?\\d:\\d\\d (day|night) in/i.test(v));
  const box = await overlayWin.webContents.executeJavaScript("(()=>{const e=document.querySelector('[data-widget=server] [title]');return [e.scrollWidth,e.clientWidth]})()"); ok("nothing cut", box[0] <= box[1], box);
  settings.patch("overlay", { showServer: false }); await until("switched off", (v) => v === "(hidden)"); settings.patch("overlay", { showServer: true });
  serverClock.save(); const again = new ServerClock(); ok("saved and read back", Object.keys(again.all).length >= 3, Object.keys(again.all));
  const o = { placements: { wallet: { corner: "top-left", x: 232, y: 24 } } }; makeRoom(o); ok("wallet makes room", o.placements.wallet.x === 392);
  say(bad ? "FAILED " + bad : "ALL PASS");
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
execFileSync(process.execPath, ["--check", D + "/out/main/index.js"], { stdio: "inherit" });
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--disable-features=CalculateNativeWinOcclusion", "--user-data-dir=" + P], { env: { ...process.env, CRACKED_HEADLESS: "1" } });
const k = setTimeout(() => c.kill(), 150e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => clearTimeout(k));
