// Opens the Yellowtones map in a throwaway copy, outside the screen, without touching the game, the keyboard or the focus.
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const D = path.resolve("tmp/maptest"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync("src/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"), fsx = require("fs"), out = ${JSON.stringify(path.resolve("shots"))} + "/"; const w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.setFocusable = () => {};
  settings.patch("overlay", { yellowtonesLive: false }); gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } };
  localPosition.inWorld = true; localPosition.serverName = "Yellowtones Survival"; localPosition.liveAt = Date.now(); say("server", localPosition.server().kind); yellowtonesLive.start();
  const vis = () => yellowtonesLive.view.webContents.executeJavaScript("[document.visibilityState, innerWidth, innerHeight, location.pathname, document.querySelector('canvas[data-map]').width].join(' ')");
  const text = () => overlayWin.webContents.executeJavaScript("document.body.innerText.slice(0,120)");
  const t0 = Date.now(); setOverlayMode("map"); say("state", yellowtonesLive.map); await w(150); say("overlay:", JSON.stringify(await text()));
  while (yellowtonesLive.map === "loading" && Date.now() - t0 < 20000) await w(50); say("state", yellowtonesLive.map, Date.now() - t0, "ms"); await w(6000); const wc = yellowtonesLive.view.webContents; wc.focus = () => {}; say("page", await vis(), JSON.stringify(yellowtonesLive.view.getBounds())); say("overlay:", JSON.stringify(await text()));
  fsx.writeFileSync(out + "sitemap-view.png", (await wc.capturePage()).toPNG()); fsx.writeFileSync(out + "sitemap-overlay.png", (await overlayWin.webContents.capturePage()).toPNG());
  const src = (await el.desktopCapturer.getSources({ types: ["window"], thumbnailSize: { width: 1920, height: 1080 } })).find((s) => s.id === overlayWin.getMediaSourceId()); say("composite", !!src); if (src) fsx.writeFileSync(out + "sitemap-composite.png", src.thumbnail.toPNG());
  wc.sendInputEvent({ type: "mouseWheel", x: 1100, y: 500, deltaY: 300, canScroll: true }); await w(1500); fsx.writeFileSync(out + "sitemap-zoom.png", (await wc.capturePage()).toPNG());
  await wc.executeJavaScript("document.querySelector('[data-paste]').dispatchEvent(new FocusEvent('focusin',{bubbles:true}))"); await w(200); say("typing after focus (window not active):", hotkeys.typingFocus);
  await wc.executeJavaScript("location.href='/#servers'"); await w(1500); say("after link to the home page:", wc.getURL());
  gameWindow.state = { ...gameWindow.state, bounds: { x: -1920, y: 0, width: 1600, height: 900 } }; syncOverlay(); await w(500); say("resized", JSON.stringify(yellowtonesLive.view.getBounds()));
  settings.patch("overlay", { yellowtonesLive: true, yellowtonesLinked: true }); yellowtonesLive.wasOn = true; await w(1500); say("live on, map open:", yellowtonesLive.map);
  wc.sendInputEvent({ type: "keyDown", keyCode: "Escape" }); await w(500); say("after Esc mode", overlayMode, "map", JSON.stringify(yellowtonesLive.map), "typing", hotkeys.typingFocus, "page kept", !!yellowtonesLive.view, "children", overlayWin.contentView.children.length);
  if (yellowtonesLive.view) say("hidden page", await vis());
  for (let i = 0; i < 5; i++) { setOverlayMode("map"); await w(200); say("reopen", yellowtonesLive.map); setOverlayMode("none"); await w(100); }
  setOverlayMode("map"); await w(300); live.self = { online: true, serverName: "EU#2" }; await w(1500); say("on The Dino Den:", JSON.stringify(yellowtonesLive.map), JSON.stringify((await text()).slice(0, 60))); setOverlayMode("none"); setOverlayMode("map"); await w(300); say("den map site:", JSON.stringify(yellowtonesLive.map)); setOverlayMode("none");
  live.self = { online: false }; localPosition.liveAt = 0; localPosition.serverName = "Some Server"; setOverlayMode("map"); await w(300); say("other server:", localPosition.server().kind, JSON.stringify(yellowtonesLive.map), JSON.stringify((await text()).slice(0, 60))); setOverlayMode("none");
  yellowtonesLive.close(); localPosition.serverName = "Yellowtones"; const ses = el.session.fromPartition("persist:yellowtones"); await ses.setProxy({ proxyRules: "http://127.0.0.1:9" }); await ses.closeAllConnections(); setOverlayMode("map"); await w(2500); say("site not reachable:", yellowtonesLive.map, JSON.stringify((await text()).slice(0, 60))); setOverlayMode("none"); await w(1500); say("closed", JSON.stringify(yellowtonesLive.map), !!yellowtonesLive.view);
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--disable-features=CalculateNativeWinOcclusion", "--user-data-dir=" + path.resolve("tmp/prof3")], { env: { ...process.env, CRACKED_HEADLESS: "1" } });
const k = setTimeout(() => c.kill(), 90e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => clearTimeout(k));
