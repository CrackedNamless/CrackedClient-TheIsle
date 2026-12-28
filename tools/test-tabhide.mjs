// The overlay hides while the game's Tab page is open. Real app, second screen, made-up messages of the reader. Usage: node tools/test-tabhide.mjs
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const D = path.resolve("tmp/tabtest"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync("src/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
const hook = `
;(async () => { const el = require("electron"), w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
let bad = 0; const ok = (n, v, x = "") => { if (!v) bad++; say(v ? "ok  " : "FAIL", n, x); };
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.setFocusable = () => {}; hotkeys.available();
  const vis = () => overlayWin.isVisible(), page = (p) => localPosition.onMessage({ t: "page", page: p }), tab = () => { hotkeys.dispatch({ type: "key", code: UiohookKey.Tab, down: true }); hotkeys.dispatch({ type: "key", code: UiohookKey.Tab, down: false }); };
  gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; syncOverlay(); await w(200); ok("overlay on", vis());
  tab(); ok("no reader: the key does nothing", vis());
  localPosition.supervise = () => {}; localPosition.reader = { kill() {} }; localPosition.onMessage({ t: "ready" });
  tab(); ok("hidden at once with the key", !vis()); await w(1100); ok("no page came: back", vis());
  tab(); await w(250); page(2); await w(1500); page(2); ok("stays hidden with the page", !vis()); tab(); ok("the key does not show it early", !vis()); page(0); ok("page closed: back at once", vis());
  page(2); ok("opened without the key: hidden", !vis()); page(1); ok("bar with Back: still hidden", !vis()); page(0); ok("back", vis());
  page(2); await w(5400); ok("reader silent: not hidden for ever", vis()); page(2); localPosition.stopReader(); ok("reader gone: back", vis()); localPosition.reader = { kill() {} }; localPosition.readerReady = true;
  hotkeys.pressed.add("key:" + UiohookKey.Alt); tab(); ok("Alt+Tab is not the page", vis()); hotkeys.pressed.clear();
  overlayMode = "quests"; tab(); ok("not while a client panel is open", vis()); overlayMode = "none"; syncOverlay();
  live.self = { online: false }; localPosition.setWorld(true); page(2); const t = Date.now(); while (Date.now() - t < 7000) { page(2); localPosition.onMessage({ t: "hud", stamina: -1, hunger: -1, thirst: -1 }); await w(250); } ok("7 s on the page: still in the server", localPosition.inWorld); page(0);
  say(bad ? bad + " failed" : "tab page: all passed");
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`;
new Function("require", "process", hook); fs.appendFileSync(D + "/out/main/index.js", hook); fs.rmSync("tmp/prof17", { recursive: true, force: true });
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--user-data-dir=" + path.resolve("tmp/prof17")], { env: { ...process.env, CRACKED_HEADLESS: "1", CRACKED_BACKEND_URL: "http://127.0.0.1:1" } });
const k = setTimeout(() => c.kill(), 60e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => { clearTimeout(k); process.exit(0); });
