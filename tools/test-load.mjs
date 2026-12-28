// How often the overlay draws and how much CPU it takes while the player runs. Usage: node test-load.mjs [src folder]. Opens on the second screen.
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const SRC = process.argv[2] || "src", D = path.resolve("tmp/ldtest"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync(SRC + "/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"), fsx = require("fs"), out = ${JSON.stringify(path.resolve("shots"))} + "/"; const w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.setFocusable = () => {}; mainWin.hide();
  settings.patch("overlay", { minimapSize: 235, scale: 1.4, minimapRotate: true, showRain: true }); gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; localPosition.look = () => {};
  say("canvas:", el.app.getGPUFeatureStatus()["2d_canvas"], "compositing:", el.app.getGPUFeatureStatus().gpu_compositing, "refresh", el.screen.getAllDisplays().map((d) => d.displayFrequency).join("/"));
  let t = 0, food = 0.6, run = true; const me = () => ({ ...live.self, online: true, serverName: "EU#2", health: 0.9, stamina: 0.5, stamina: run ? 0.2 + (t % 8) / 10 : 0.5, hunger: food, thirst: 0.5, growth: 1, position: { x: 60000 + t * 800, y: -250000 + 6000 * Math.sin(t / 6), z: 3 }, yaw: run ? 30 * Math.sin(t / 5) : 20 });
  const tick = setInterval(() => { if (run) t++; live.self = me(); live.emit("self"); const al = { allies: [], group: [1, 2, 3].map((i) => ({ steamId: "" + i, name: "Mate" + i, yaw: 10 * t, isDead: false, position: { x: 60000 + t * 700 + i * 9000, y: -250000 + i * 7000, z: 0 } })), groupId: 1, clan: null }; live.allies = al; sendAll("live:allies", al); }, 1000);
  syncOverlay(); const js = (c) => overlayWin.webContents.executeJavaScript(c); await w(5000);
  await js("(()=>{const P=CanvasRenderingContext2D.prototype,f=P.clearRect;window.__n=0;P.clearRect=function(...a){window.__n++;return f.apply(this,a)}})()");
  const measure = async (name) => { await w(2000); el.app.getAppMetrics(); const n0 = await js("window.__n"); const cpu = () => Object.fromEntries(el.app.getAppMetrics().map((m) => [m.type + m.pid, m.cpu.cumulativeCPUUsage ?? 0])); const a = cpu(), t0 = Date.now(); await w(10000); const b = cpu(), s = (Date.now() - t0) / 1000; const by = {}; for (const k in b) { const ty = k.replace(/\\\\d+/, ""); by[ty] = (by[ty] || 0) + (b[k] - (a[k] || 0)) / s * 100; } say(name, "| minimap draws/s", ((await js("window.__n") - n0) / s).toFixed(1), "| % of a core:", Object.entries(by).map(([k, v]) => k + " " + v.toFixed(1)).join(", ")); };
  await measure("running"); fsx.writeFileSync(out + "load.png", (await overlayWin.webContents.capturePage()).toPNG()); food = 0.05; await measure("running, hungry"); run = false; food = 0.6; await measure("standing"); clearInterval(tick);
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
fs.rmSync("tmp/prof16", { recursive: true, force: true });
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--disable-features=CalculateNativeWinOcclusion", "--user-data-dir=" + path.resolve("tmp/prof16")], { env: { ...process.env, CRACKED_HEADLESS: "1" } });
const k = setTimeout(() => c.kill(), 80e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => { clearTimeout(k); process.exit(0); });
