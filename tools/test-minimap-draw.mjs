// How often the minimap is really drawn: moving, group moving, standing still. Outside the screen. Usage: node test-minimap-draw.mjs [folder with out/]
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const src = process.argv[2] || "src", D = path.resolve("tmp/mdtest"), P = path.resolve("tmp/prof-md"); for (const d of [D, P]) fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync(src + "/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
if (process.argv[3]) fs.copyFileSync(process.argv[3], D + "/out/renderer/assets/SocialHub-Bs_qHbVL.js");
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"); const w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.setFocusable = () => {}; globalThis.fetch = async () => { throw new Error("offline"); };
  gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; localPosition.look = () => {}; localPosition.supervise = () => {}; if (typeof mouseSteps !== "undefined") mouseSteps.failed = true; settings.patch("overlay", { minimapRangeMeters: 1200, minimapSize: 235, minimapRotate: false }); syncOverlay();
  const js = (c) => overlayWin.webContents.executeJavaScript(c); let x = 0, yaw = 0, gx = 5000;
  const send = (mv, turn, grp) => { x += mv; yaw += turn; gx += grp; live.self = { online: true, steamId: "1", serverName: "NA #1", position: { x, y: 0, z: 0 }, yaw, seenAt: Date.now() }; live.allies = { allies: [], group: grp || gx > 5000 ? [{ steamId: "2", name: "Bob", position: { x: gx, y: 9000 }, yaw: 0, seenAt: Date.now() }] : [], groupId: 1, clan: null }; sendAll("live:self", selfPayload()); sendAll("live:allies", groupStats.allies()); };
  send(0, 0, 0); await w(2500);
  await js("(()=>{const c=document.querySelector('[data-widget=minimap] canvas'),g=c.getContext('2d'),o=g.clearRect.bind(g);window.__n=0;window.__ms=0;g.clearRect=(...a)=>{window.__n++;return o(...a)};return true})()");
  for (const [name, mv, turn, grp] of [["running", 1250, 0, 0], ["running and turning", 1250, 30, 0], ["group mate runs", 0, 0, 1250], ["standing still", 0, 0, 0]]) { for (let i = 0; i < 4; i++) { send(mv, turn, grp); const e = Date.now() + 1250; while (Date.now() < e) { await overlayWin.webContents.capturePage({ x: 0, y: 0, width: 8, height: 8 }); await w(8); } } await js("window.__n=0"); const t0 = Date.now(); for (let i = 0; i < 6; i++) { send(mv, turn, grp); const e = Date.now() + 1250; while (Date.now() < e) { await overlayWin.webContents.capturePage({ x: 0, y: 0, width: 8, height: 8 }); await w(8); } } say(name.padEnd(20), (await js("window.__n") / (Date.now() - t0) * 1000).toFixed(1), "drawings a second"); }
  // The mouse alone: no message from the server in between.
  if (typeof mouseSteps !== "undefined" && mouseSteps.cursorShown) for (const rotate of [false, true]) {
    await js("localStorage.setItem('cc:mouse-turn-5', JSON.stringify({ k: 0.00222, lag: 4 }))"); settings.patch("overlay", { minimapRotate: rotate, showMinimap: false }); await w(400); settings.patch("overlay", { showMinimap: true }); await w(900);
    mouseSteps.cursorShown = () => false; send(0, 0, 0); live.allies = { allies: [], group: [], clan: null }; sendAll("live:allies", live.allies);
    await js("(()=>{const c=document.querySelector('[data-widget=minimap] canvas'),g=c.getContext('2d'),r=g.rotate.bind(g),d=g.clearRect.bind(g);window.__n=0;window.__a=[];g.clearRect=(...a)=>{window.__n++;return d(...a)};g.rotate=(a)=>{if(a)window.__a.push([performance.timeOrigin+performance.now(),a]);return r(a)};return true})()");
    for (let i = 0; i < 40; i++) { await overlayWin.webContents.capturePage({ x: 0, y: 0, width: 8, height: 8 }); await w(8); }
    await js("window.__n=0;window.__a=[]"); const t0 = Date.now(), at0 = performance.timeOrigin + performance.now(); let n = 0;
    while (Date.now() - t0 < 2000) { mouseSteps.add(3); n += 3; await Promise.race([overlayWin.webContents.capturePage({ x: 0, y: 0, width: 8, height: 8 }), w(8)]); await w(4); }
    const view = await js("(()=>{const v=document.querySelector('[data-widget=minimap] canvas').ccView;return v&&Object.values(v).every(Number.isFinite)})()"), drawn = await js("window.__n"), took = Date.now() - t0; for (let i = 0; i < 20; i++) { await overlayWin.webContents.capturePage({ x: 0, y: 0, width: 8, height: 8 }); await w(8); }
    const a = await js("window.__a"), turned = Math.abs(a.at(-1)[1] - a[0][1]); say(rotate ? "map turns with mouse" : "arrow with mouse", (drawn / took * 1000).toFixed(1), "drawings a second; first after", (a[0][0] - at0).toFixed(0), "ms; turned", (turned * 57.3).toFixed(0), "of", (n * 0.00222 * 57.3).toFixed(0), "degrees; for mods", view, "; biggest step", (57.3 * Math.max(...a.slice(1).map((q, i) => Math.abs(q[1] - a[i][1])))).toFixed(1));
    await w(500); await js("window.__n=0"); for (let i = 0; i < 60; i++) { await overlayWin.webContents.capturePage({ x: 0, y: 0, width: 8, height: 8 }); await w(8); } say("  still again:", await js("window.__n"), "drawings");
  }
  // The keys reach the minimap, and carry the own place on between two messages.
  if (typeof mouseSteps !== "undefined" && mouseSteps.keys) {
    await js("window.__k=[];crackedClient.overlay.onViewKeys((m)=>window.__k.push(m));1"); mouseSteps.on = true; mouseSteps.stop = () => {}; ensureNative(); const at = () => js("(()=>{const v=document.querySelector('[data-widget=minimap] canvas').ccView;return [v.x,v.y]})()"), tick = async (ms) => { const e = Date.now() + ms; while (Date.now() < e) { await overlayWin.webContents.capturePage({ x: 0, y: 0, width: 8, height: 8 }); await w(8); } };
    hotkeys.pressed.add("key:" + UiohookKey.W); hotkeys.pressed.add("key:" + UiohookKey.Shift); mouseSteps.keys();
    const v = 600, r = (yaw + 0) * Math.PI / 180; for (let i = 0; i < 9; i++) { x += Math.cos(r) * v * 1.25; live.self = { ...live.self, yaw, position: { x, y: (live.self.position.y || 0) + Math.sin(r) * v * 1.25, z: 0 }, seenAt: Date.now() }; sendAll("live:self", selfPayload()); await tick(1250); }
    const p = []; for (let i = 0; i < 6; i++) { p.push(await at()); await tick(300); } hotkeys.pressed.clear(); mouseSteps.keys(); await tick(1200); const s0 = await at(); await tick(600); const s1 = await at();
    say("keys", JSON.stringify(await js("window.__k")), "; meters every 300 ms without a message", p.slice(1).map((q, i) => (Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) / 100).toFixed(1)).join(" "), "; after letting go", (Math.hypot(s1[0] - s0[0], s1[1] - s0[1]) / 100).toFixed(2));
  }
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--disable-features=CalculateNativeWinOcclusion", "--user-data-dir=" + P], { env: { ...process.env, CRACKED_HEADLESS: "1" } });
const k = setTimeout(() => c.kill(), 120e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => clearTimeout(k));
