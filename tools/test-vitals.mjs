// Stats on The Dino Den: icons on screen between two server messages. Usage: node test-vitals.mjs. Opens on the second screen.
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const D = path.resolve("tmp/vttest"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync("src/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"), w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
try { await el.app.whenReady(); await w(4000); gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; gameWindow.forceForeground = () => true;
  const set = (o) => { live.self = { ...live.self, online: true, serverName: "EU#2", health: 0.9, stamina: 0.5, hunger: 0.8, thirst: 0.5, growth: 0.8937, position: { x: 60000, y: -250000, z: 0 }, yaw: 20, ...o }; live.emit("self"); };
  let starts = []; const real = localPosition.startReader.bind(localPosition); localPosition.startReader = () => { starts.push(localPosition.readerDen ? "stats only" : "full"); real(); }; set(); syncOverlay(); localPosition.start();
  const show = async () => (await overlayWin.webContents.executeJavaScript("document.body.innerText")).replace(/\\s+/g, " ").match(/HP.*?GRW [\\d.]+/)?.[0];
  await w(8000); say("reader:", starts.join(), "running", !!localPosition.reader); localPosition.stopReader(); localPosition.supervise = () => {}; localPosition.readerDen = true; await w(300);
  const hud = async (o, ms = 0) => { const t = Date.now(); do { localPosition.onMessage({ t: "hud", stamina: 0.5, hunger: 0.91, thirst: 0.5, ...o }); await w(ms ? 250 : 150); } while (Date.now() - t < ms); return show(); };
  say("server only (60/50):", await show()); set({ hunger: 0.11 }); say("nearly empty, server 11 and icon 1%: food 11:", await hud({ hunger: 0.03 })); set({ hunger: 0.8, growth: 0.8937 });
  say("food 80 from the server (icon .91), stamina 44, water 47:", await hud({ stamina: 0.44, thirst: 0.47 })); say("food 80, icon says full:", await hud({ hunger: 1 })); say("one bad look:", await hud({ stamina: -1, hunger: -1, thirst: -1 })); await w(900); say("icons hidden:", await hud({ stamina: -1, hunger: -1, thirst: -1 }));
  say("learning, server water 55, icon 50:", (set({ thirst: 0.55 }), await hud({}, 29000)), JSON.stringify(localPosition.denShift));
  say("food icon misread 47 s (server 80):", await hud({ hunger: 0.015 }, 47000)); say("icon .82, food still 80:", (await hud({}, 6500), await hud({ hunger: 0.82 })));
  let ans = { online: true, health: 0.9, growth: 0.8937 }, n = 0; auth.apiFetch = async (p) => { if (p !== "/me/live-dino") throw new Error("HTTP 502"); n++; if (!ans) throw new Error("HTTP 502"); return ans; }; gameWindow.tick = () => {}; gameWindow.state = { ...gameWindow.state, foreground: true };
  await w(4500); say("asked", n, await show()); ans = { online: true, health: 0.55, growth: 0.8937 }; await w(4500); say("hit, answer 55, live 90:", await show()); set({ health: 0.55 }); await w(100); set({ health: 0.4 }); await w(200); say("live 40:", await show()); await w(4500); say("answer still 55 = older:", await show()); ans = null; await w(4500); say("502:", await show(), JSON.stringify([denStats.asked, denStats.ahead, denStats.behind, denStats.changes]));
  fs.writeFileSync(path.join(__dirname, "../../ov.png"), (await overlayWin.webContents.capturePage()).toPNG());
  live.self = { online: false }; live.emit("self"); delete localPosition.supervise; await w(8000); say("not on the server, reader:", starts.join());
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
fs.rmSync("tmp/prof19", { recursive: true, force: true });
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--user-data-dir=" + path.resolve("tmp/prof19")], { env: { ...process.env, CRACKED_HEADLESS: "1" } }); const k = setTimeout(() => c.kill(), 200e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => { clearTimeout(k); process.exit(0); });
