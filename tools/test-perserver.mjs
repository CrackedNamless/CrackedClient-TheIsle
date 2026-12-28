// What the overlay and its page offer on each server. Opens on the second screen.
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const D = path.resolve("tmp/pstest"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync("src/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"), fsx = require("fs"), out = ${JSON.stringify(path.resolve("shots"))} + "/"; const w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.setFocusable = () => {};
  say("main window", JSON.stringify(mainWin.getBounds()), "focused", mainWin.isFocused());
  const js = (win, c) => win.webContents.executeJavaScript(c), errs = []; for (const x of [mainWin, overlayWin]) x.webContents.on("console-message", (e) => { if (e.level === "error") errs.push(e.message); });
  gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; localPosition.look = () => {}; syncOverlay();
  await js(mainWin, "[...document.querySelectorAll('.nav-item')].find(x=>x.innerText.trim()==='Overlay').click()");
  const show = async (n) => { sendAll("live:self", selfPayload()); await w(400); say("== " + n, JSON.stringify(localPosition.server()));
    say("page:", await js(mainWin, "[...document.querySelectorAll('main .lbl')].map(x=>x.innerText.trim()).join(' | ')")); say("page vitals:", await js(mainWin, "[...document.querySelectorAll('main label')].map(x=>x.innerText.trim()).filter(x=>/^(Health|Stamina|Hunger|Thirst|Growth)$/i.test(x)).join(' ')"));
    setOverlayMode("edit"); await w(700); say("chips:", await js(overlayWin, "[...document.querySelectorAll('.arrange .chip')].map(x=>x.innerText.trim()).join(' | ')")); say("widgets:", await js(overlayWin, "[...document.querySelectorAll('[data-widget]')].map(x=>x.dataset.widget).join(' ')"));
    fsx.writeFileSync(out + "arrange-" + n + ".png", (await overlayWin.webContents.capturePage()).toPNG()); fsx.writeFileSync(out + "page-" + n + ".png", (await mainWin.webContents.capturePage()).toPNG()); setOverlayMode("none"); await w(500); say("in game:", await js(overlayWin, "[...document.querySelectorAll('[data-widget]')].map(x=>x.dataset.widget).join(' ')")); };
  await show("none");
  localPosition.setWorld(true); localPosition.stats = { stamina: 0.5, hunger: 0.6, thirst: 0.7 }; localPosition.serverName = "Some Server"; await show("other");
  localPosition.serverName = "Yellowtones Survival"; localPosition.pushLive({ x: 1000, y: 2000, yaw: 5 }); await show("yellowtones");
  localPosition.setHealth(0.8); localPosition.pushLive({ x: 1200, y: 2000, yaw: 5 }); await show("yellowtones-with-health");
  live.self = { ...live.self, online: true, serverName: "EU#2", health: 0.9, stamina: 0.5, hunger: 0.5, thirst: 0.5, growth: 1, position: { x: 1, y: 2, z: 3 } }; await show("den");
  say("page errors:", errs.length ? errs.join(" / ") : "none");
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
fs.rmSync("tmp/prof10", { recursive: true, force: true });
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--disable-features=CalculateNativeWinOcclusion", "--user-data-dir=" + path.resolve("tmp/prof10")], { env: { ...process.env, CRACKED_HEADLESS: "1" } });
const k = setTimeout(() => c.kill(), 90e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => clearTimeout(k));
