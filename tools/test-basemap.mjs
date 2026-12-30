// The user's own map as background: minimap, map of the client, The Dino Den's live map (real page, made-up data). Pictures go to shots/. Usage: node tools/test-basemap.mjs <mods folder>
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const MODS = path.resolve(process.argv[2]), D = path.resolve("tmp/bmtest"), P = path.resolve("tmp/prof-bm"); for (const d of [D, P]) fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync("src/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
const denhub = fs.readFileSync("tools/test-denhub.mjs", "utf8"), a = denhub.indexOf("let asks = 0;"), fake = eval("`" + denhub.slice(a, denhub.indexOf("\n", denhub.indexOf("ses.protocol.handle", a))) + "`");
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"), fsx = require("fs"), out = ${JSON.stringify(path.resolve("shots"))} + "/bm-"; const w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
let dirNow = ${JSON.stringify(MODS)}; mods.dir = () => dirNow;
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.setFocusable = () => {}; gameWindow.tick = () => {};
  for (const m of ["show", "focus", "center"]) el.BaseWindow.prototype[m] = function () {};
  gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; localPosition.look = () => {}; localPosition.supervise = () => {}; if (typeof mouseSteps !== "undefined") mouseSteps.failed = true;
  const ov = (c) => overlayWin.webContents.executeJavaScript(c), pg = (c) => denHub.view.webContents.executeJavaScript(c), shot = async (wc, n, r) => fsx.writeFileSync(out + n + ".png", (await wc.capturePage(r)).toPNG());
  const go = async (x, y) => { live.self = { online: true, steamId: "1", serverName: "EU#2", health: 0.9, stamina: 0.5, hunger: 0.8, thirst: 0.5, growth: 0.5, position: { x, y, z: 0 }, yaw: 20, seenAt: Date.now() }; live.emit("self"); await w(1500); };
  say("own map:", JSON.stringify(mods.mapFor(true)));
  settings.patch("overlay", { minimapSize: 420, minimapRangeMeters: 1200, minimapRotate: false, showMinimap: true }); await go(-480000, -60000); syncOverlay(); await w(1500);
  const rect = async () => { const r = JSON.parse(await ov("JSON.stringify((r=>({x:Math.round(r.x),y:Math.round(r.y),width:Math.round(r.width),height:Math.round(r.height)}))(document.querySelector('[data-widget=minimap] canvas').getBoundingClientRect()))")); return r; };
  /* minimap: harbour, the rocks beyond the old edge, near and far, turned */
  for (const [n, x, y, range, rot] of [["harbour", 505000, -285000, 1200, false], ["harbour-old", 505000, -285000, 1200, false, 1], ["near", 505000, -285000, 300, false], ["turned", 505000, -285000, 300, true], ["rocks", -500000, -430000, 2500, false]]) {
    if (n.endsWith("-old")) { dirNow = "C:/none"; await w(5000); } settings.patch("overlay", { minimapRangeMeters: range, minimapRotate: rot }); await go(x, y); await w(1500); await shot(overlayWin.webContents, "mini-" + n, await rect()); if (n.endsWith("-old")) { say("taken away:", mods.mapFor(true)); dirNow = ${JSON.stringify(MODS)}; await w(5000); say("back:", !!mods.mapFor(true)); }
  }
  /* map of the client */
  settings.patch("general", { denLiveMap: false }); await go(505000, -285000); setOverlayMode("map"); await w(3500); await shot(overlayWin.webContents, "full-near"); await ov("document.querySelector('.ccm-map-layer')?.dispatchEvent(new WheelEvent('wheel',{deltaY:120,bubbles:true}))");
  for (let i = 0; i < 12; i++) { await ov("document.querySelector('.ccm-map-layer').dispatchEvent(new WheelEvent('wheel',{deltaY:240,clientX:900,clientY:500,bubbles:true}))"); await w(150); } await w(1500); await shot(overlayWin.webContents, "full-whole"); await ov("(()=>{const l=document.querySelector('.ccm-map-layer'),c=l.querySelector('.ccm-canvas-over'),m=(t,x,y,e=window)=>e.dispatchEvent(new MouseEvent(t,{clientX:x,clientY:y,button:0,bubbles:true}));m('mousedown',900,500,c);for(let i=0;i<=20;i++)m('mousemove',900+i*40,500+i*20);m('mouseup',1700,900)})()"); await w(800); await shot(overlayWin.webContents, "full-dragged"); setOverlayMode("none");
  /* live map */
  settings.patch("general", { denLiveMap: true }); const me = { x: 505000, y: -285000, z: 0 };
  setOverlayMode("map"); for (let i = 0; i < 100 && denHub.panel !== "ready"; i++) await w(250); say("live map:", denHub.panel); await w(5000);
  ${fake.replaceAll("\\", "\\\\").replaceAll("`", "\\`").replaceAll("\\\\", "\\")}
  const nav = (s) => pg("void document.querySelector('#__nuxt').__vue_app__.config.globalProperties.$router.replace('/map?server=" + s + "')"); await nav("EU1"); await w(1500); await nav("EU2"); await w(3500);
  await pg("[...document.querySelectorAll('button')].find(b=>/maybe later/i.test(b.innerText))?.click()"); await w(2500);
  const geo = () => pg("JSON.stringify({v:(v=>[v.scrollLeft,v.scrollTop,v.clientWidth,v.clientHeight,v.scrollWidth,v.scrollHeight].map(Math.round))(document.querySelector('.lm-viewport')),stage:document.querySelector('.lm-stage').offsetWidth,on:document.documentElement.classList.contains('cc-base'),tiles:document.querySelectorAll('.cc-own canvas').length,me:(e=>{if(!e)return null;const r=e.getBoundingClientRect(),v=document.querySelector('.lm-viewport').getBoundingClientRect();return [r.x+r.width/2-v.x,r.y+r.height/2-v.y].map(Math.round)})(document.querySelector('.lm-me'))})");
  const wc = denHub.view.webContents; say("whole", await geo()); await shot(wc, "den-whole");
  // The zoom stays on the pointer: the own marker under it does not move.
  const at = JSON.parse(await pg("JSON.stringify((r=>[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)])(document.querySelector('.lm-me').getBoundingClientRect()))"));
  for (let i = 0; i < 10; i++) { wc.sendInputEvent({ type: "mouseWheel", x: at[0], y: at[1], deltaX: 0, deltaY: 120 }); await w(200); } await w(1500); say("zoomed on me", JSON.stringify(at), await geo()); await shot(wc, "den-zoom");
  await pg("document.querySelector('.lm-viewport').scrollTo({left:0,top:0})"); await w(1500); const g0 = await geo(); await pg("document.querySelector('.lm-viewport').scrollLeft=0"); await w(1500); say("far left", g0, await geo()); await shot(wc, "den-left");
  await pg("window.dispatchEvent(new KeyboardEvent('keydown',{key:'m',bubbles:true}))"); await w(300); await pg("document.dispatchEvent(new KeyboardEvent('keydown',{key:'m',bubbles:true}))"); await w(2500); say("find me", await geo());
  const size = () => pg("(()=>{const v=document.querySelector('.lm-viewport'),s=v.querySelector('.lm-stage').getBoundingClientRect(),o=document.querySelector('.cc-own')?.getBoundingClientRect(),r=v.getBoundingClientRect();return JSON.stringify({stage:Math.round(s.width),view:[v.clientWidth,v.clientHeight],whole:s.left>=r.left&&s.top>=r.top&&s.right<=r.right+4&&s.bottom<=r.bottom+4&&(!o||(o.left>=r.left-2&&o.top>=r.top-2&&o.right<=r.right+4&&o.bottom<=r.bottom+4))})})()");
  for (let i = 0; i < 30; i++) { wc.sendInputEvent({ type: "mouseWheel", x: 900, y: 500, deltaX: 0, deltaY: -120 }); await w(60); } await w(800); say("wheel out to the end", await size());
  for (let i = 0; i < 6; i++) { await pg("document.querySelector('.lm-zoom button').click()"); await w(60); } await w(1500); say("button out", await size());
  for (let i = 0; i < 6; i++) { await pg("document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'-',bubbles:true,cancelable:true}))"); await w(60); } await w(1500); say("key out", await size());
  await pg("document.querySelector('.lm-zoom-v').click()"); await w(2500); say("fit button", await size()); await shot(wc, "den-end");
  dirNow = "C:/none"; await w(5000); say("old map", await size()); say("taken away", await geo()); await shot(wc, "den-old");
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--disable-features=CalculateNativeWinOcclusion", "--user-data-dir=" + P], { env: { ...process.env, CRACKED_HEADLESS: "1" } });
const k = setTimeout(() => c.kill(), 240e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => { clearTimeout(k); process.exit(0); });
