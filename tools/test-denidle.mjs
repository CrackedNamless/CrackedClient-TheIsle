// Voice and connections of The Dino Den on the different servers, with a made-up sign-in, a fake microphone and no real server. Opens on the second screen.
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const D = path.resolve("tmp/ditest"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync("src/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
{ const f = D + "/out/main/index.js"; let m = fs.readFileSync(f, "utf8"); for (const [a, b] of [["ELSEWHERE_LIVE_MS = 15e3", "ELSEWHERE_LIVE_MS = 1500"], ["ELSEWHERE_OTHER_MS = 12e4", "ELSEWHERE_OTHER_MS = 4000"]]) { if (!m.includes(a)) throw new Error(a); m = m.replace(a, b); } fs.writeFileSync(f, m); }
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"), fsx = require("fs"), out = ${JSON.stringify(path.resolve("shots"))} + "/"; const w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.setFocusable = () => {};
  const js = (c) => mainWin.webContents.executeJavaScript(c), side = () => js("document.querySelector('.foot').innerText.split('\\\\n').slice(-1)[0]");
  await js("(()=>{const g=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);window.__mics=[];window.__slow=0;navigator.mediaDevices.getUserMedia=async(c)=>{await new Promise(r=>setTimeout(r,window.__slow));const s=await g(c);window.__mics.push(...s.getTracks());return s}})()");
  const mic = () => js("window.__mics.filter(t=>t.readyState==='live').length"), voice = () => js("window.__dd.voice.status.value");
  settings.set({ ...settings.get(), backendUrl: "http://127.0.0.1:1", voice: { ...settings.get().voice, autoConnect: true } }); await w(300);
  gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; localPosition.look = () => {}; localPosition.start(); syncOverlay();
  const state = async (n) => say(n + ":", localPosition.server().kind, "| voice", await voice(), "| microphones on", await mic(), "| linked", !!live.socket, !!siteSocket.socket, "| signed in", auth.getState().status === "signed-in", "|", await side());
  const den = (on) => { live.self = { ...live.self, online: on, serverName: on ? "EU#2" : "" }; live.emit("self", live.self); };
  auth.stored = { token: "x", user: { username: "Test" } }; auth.setState({ status: "signed-in", user: { username: "Test" } }); await w(1500); await state("menus");
  localPosition.setWorld(true); den(true); await w(2500); await state("DinoDen");
  den(false); localPosition.setWorld(false); await w(1500); await state("back to menus");
  localPosition.reader = { kill() {} }; const name = (n) => { localPosition.serverName = n; localPosition.nameAt = Date.now() + 1; }; localPosition.setWorld(true); await w(50); name("Yellowtones Survival"); await w(3500); await state("Yellowtones"); fsx.writeFileSync(out + "idle-yellowtones.png", (await mainWin.webContents.capturePage()).toPNG());
  await js("window.__dd.voice.connect({backendUrl:'http://127.0.0.1:1',token:'x'})"); await w(1000); await state("connect forced on Yellowtones");
  localPosition.serverName = ""; localPosition.setWorld(false); await w(1500); await state("left Yellowtones"); localPosition.setWorld(true); den(true); await w(2500); await state("DinoDen again");
  den(false); localPosition.setWorld(false); await w(1000); localPosition.denAt = 0; localPosition.setWorld(true);
  await w(50); name("Some Other Server"); await w(1500); await state("other server, just joined"); await w(5000); await state("other server"); localPosition.setWorld(false); await w(1500); await state("menus");
  await js("window.__slow=2500"); den(true); await w(800); await state("DinoDen, microphone still starting"); den(false); await w(500); localPosition.setWorld(false); localPosition.denAt = 0; localPosition.setWorld(true); await w(50); name("Yellowtones Survival"); await w(4500); await state("moved to Yellowtones meanwhile"); await js("window.__slow=0");
  localPosition.serverName = ""; localPosition.setWorld(false); await w(1500); den(true); await w(2500); await state("DinoDen"); const inGame = setInterval(() => localPosition.setWorld(true), 200); localPosition.setWorld(true); den(false); await w(3000); await state("short loss"); den(true); await w(1500); await state("connection back"); den(false); await w(23000); await state("not recognised for long");
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
fs.rmSync("tmp/prof12", { recursive: true, force: true });
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--disable-features=CalculateNativeWinOcclusion", "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--user-data-dir=" + path.resolve("tmp/prof12")], { env: { ...process.env, CRACKED_HEADLESS: "1" } });
const k = setTimeout(() => c.kill(), 120e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => clearTimeout(k));
