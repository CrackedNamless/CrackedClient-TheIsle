// Yellowtones player count in the Server info widget: real public status, then made-up answers. Outside the screen.
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const D = path.resolve("tmp/pltest"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync("src/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"), fsx = require("fs"), out = ${JSON.stringify(path.resolve("shots"))} + "/"; const w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.setFocusable = () => {};
  const real = globalThis.fetch; let calls = 0, fake = null; globalThis.fetch = (u, o) => { if (!String(u).includes("/api/status")) return real(u, o); calls++; return fake ? fake() : real(u, o); };
  const J = (o) => async () => new Response(JSON.stringify(o)), txt = () => overlayWin.webContents.executeJavaScript("(document.querySelector('[data-widget=server]')?.innerText||'(hidden)').replace(/\\\\s+/g,' ')"), again = async () => { yellowtonesPlayers.askedAt = 0; await w(2200); };
  gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; localPosition.look = () => {}; localPosition.start(); yellowtonesPlayers.start(); syncOverlay();
  await w(2500); say("menus:", await txt(), "calls", calls);
  localPosition.serverName = "Yellowtones Survival"; localPosition.setWorld(true); await w(3500); say("real status:", await txt(), "calls", calls, localPosition.server().kind);
  fsx.writeFileSync(out + "players.png", (await overlayWin.webContents.capturePage({ x: 0, y: 0, width: 700, height: 160 })).toPNG());
  await w(5000); say("calls after 5 s more:", calls);
  fake = J({ isle: { running: true, players: 12, max: 1000 } }); await again(); say("12:", await txt());
  fake = J({ isle: null }); await again(); say("no reading, keeps last:", await txt()); yellowtonesPlayers.at = Date.now() - 2e5; await w(1500); say("too old:", await txt());
  setOverlayMode("edit"); await w(800); say("edit, no number:", await txt()); setOverlayMode("none");
  fake = J({ isle: { running: true, players: 0, max: 1000 } }); await again(); say("zero:", await txt());
  settings.patch("overlay", { showServer: false }); await w(500); const c0 = calls; await again(); say("turned off:", await txt(), "asks", calls - c0); settings.patch("overlay", { showServer: true });
  localPosition.setWorld(false); await w(800); say("back to menus:", await txt());
  localPosition.serverName = "Some Other Server"; localPosition.setWorld(true); await w(1500); const c1 = calls; await again(); say("other server:", localPosition.server().kind, await txt(), "asks", calls - c1);
  live.server = { players: 90, staff: 2, name: "TDD" }; live.self = { ...live.self, online: true }; sendAll("live:self", selfPayload()); sendAll("live:server", live.server); await w(1200); say("den:", await txt());
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
fs.rmSync("tmp/prof9", { recursive: true, force: true });
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--disable-features=CalculateNativeWinOcclusion", "--user-data-dir=" + path.resolve("tmp/prof9")], { env: { ...process.env, CRACKED_HEADLESS: "1" } });
const k = setTimeout(() => c.kill(), 90e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => clearTimeout(k));
