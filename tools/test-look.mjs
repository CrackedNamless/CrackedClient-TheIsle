// Pictures of every page of the main window on the different servers, with made-up data and no real server. Opens on the second screen.
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const D = path.resolve("tmp/looktest"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true }); fs.mkdirSync("shots/look", { recursive: true });
fs.cpSync("src/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"), fsx = require("fs"), out = ${JSON.stringify(path.resolve("shots/look"))} + "/"; const w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
try { await el.app.whenReady(); await w(700); const errs = []; mainWin.webContents.on("console-message", (e) => { if (e.level === "error" || e.level === "warning") errs.push(e.message.slice(0, 300)); });
  const js = (c) => mainWin.webContents.executeJavaScript(c), shot = async (n) => fsx.writeFileSync(out + n + ".png", (await mainWin.webContents.capturePage()).toPNG()); await w(500); await shot("0-start"); await w(2800); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.setFocusable = () => {}; localPosition.look = () => {};
  const go = async (n) => { await js("[...document.querySelectorAll('.nav-item')].find(x=>x.innerText.trim()===" + JSON.stringify(n) + ").click()"); await w(600); };
  const over = () => js("JSON.stringify([...document.querySelectorAll('main *, .rail *, .foot *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth+1)&&!e.closest('svg')}).slice(0,4).map(e=>e.tagName+'.'+e.className))+' scroll '+(document.querySelector('main').scrollWidth-document.querySelector('main').clientWidth)");
  const all = async (p, l) => { for (const n of l) { await go(n); await shot(p + "-" + n.toLowerCase().replace(/ .*/, "")); say(p, n, "| too wide:", await over()); } };
  await all("menu", ["Dashboard", "Overlay", "Hotkeys", "Settings"]);
  gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; localPosition.setWorld(true); localPosition.stats = { stamina: 0.5, hunger: 0.6, thirst: 0.7 }; localPosition.reader = { kill() {} }; await w(50); localPosition.serverName = "Yellowtones Survival"; localPosition.nameAt = Date.now() + 1; localPosition.worldAt = Date.now() - 60e3; localPosition.pushLive({ x: 1000, y: 2000, yaw: 5 }); sendAll("live:self", selfPayload()); await w(400); await all("yellow", ["Dashboard", "Overlay", "Hotkeys", "Settings"]);
  localPosition.serverName = ""; auth.stored = { token: "x", user: { username: "Test" } }; auth.setState({ status: "signed-in", user: { username: "Test" } });
  live.self = { ...live.self, online: true, serverName: "The Dino Den EU#3", dinoClass: "BP_Tyrannosaurus_C", health: 0.9, stamina: 0.5, hunger: 0.55, thirst: 0.7, growth: 0.82, yaw: 40, position: { x: 40800, y: -283600, z: 3 } }; const keep = JSON.parse(JSON.stringify(live.self)); const hold = setInterval(() => { live.self = keep; sendAll("live:self", selfPayload()); }, 300); await w(1200);
  await all("den", ["Dashboard", "Voice", "Friends", "Quests", "News", "Overlay", "Hotkeys", "Settings"]);
  await go("Settings"); await js("document.querySelector('main').scrollTo(0,9999)"); await w(200); await shot("den-settings-end");
  mainWin.setSize(960, 620); await w(500); await all("small", ["Dashboard", "Overlay", "Voice", "Settings"]);
  mainWin.setSize(1700, 1000); await w(500); await all("large", ["Dashboard", "Overlay"]);
  mainWin.setSize(1180, 760); await go("Voice"); auth.stored = null; auth.setState({ status: "signed-out" }); await w(700); await shot("signin");
  say("page errors:", errs.length ? [...new Set(errs)].slice(0, 8).join(" / ") : "none");
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
fs.rmSync("tmp/prof14", { recursive: true, force: true });
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--disable-features=CalculateNativeWinOcclusion", "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--user-data-dir=" + path.resolve("tmp/prof14")], { env: { ...process.env, CRACKED_HEADLESS: "1", CRACKED_BACKEND_URL: "http://127.0.0.1:1" } });
const k = setTimeout(() => c.kill(), 90e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => clearTimeout(k));
