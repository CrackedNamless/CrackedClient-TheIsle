// Panels and the game: who has mouse and keyboard, with made-up input and a stand-in for the game (nothing on this PC is clicked or focused). Usage: node tools/test-shield.mjs
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const D = path.resolve("tmp/shtest"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync("src/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"), w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a), ok = (c, m) => say(c ? "PASS" : "FAIL", m);
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  let front = "game", through = true, log = [], stubborn = 0; const t0 = () => Date.now();
  let lies = 0; gameWindow.inFront = () => front === "game"; gameWindow.focusGame = () => { if (lies-- > 0) return true; front = "game"; log.push(["game", t0()]); return true; }; gameWindow.forceForeground = () => { if (stubborn-- > 0) return false; front = "panel"; return true; };
  overlayWin.focus = () => {}; overlayWin.blur = () => { front = "other"; }; overlayWin.setFocusable = (v) => { if (!v) front = "other"; }; /* as Electron does on Windows: it brings up the next window */ const real = overlayWin.setIgnoreMouseEvents.bind(overlayWin); overlayWin.setIgnoreMouseEvents = (v) => { through = v; real(v); };
  gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; settings.patch("overlay", { enabled: true }); syncOverlay();
  const js = (c) => overlayWin.webContents.executeJavaScript(c), esc = "key:" + (UiohookKey.Escape ?? 1);
  const mouse = (down) => { hotkeys.lastMouseAt = t0(); down ? hotkeys.pressed.add("mouse:1") : hotkeys.pressed.delete("mouse:1"); }, mine = () => front === "panel" && !through, his = () => front === "game" && through;
  setInterval(() => shield.watch(front === "game"), 100);
  ok(his(), "no panel: everything goes to the game");
  for (const m of ["crates", "actions", "inventory", "quests", "social", "map"]) {
    setOverlayMode(m); await w(700); ok(mine(), m + ": mouse and keys only here");
    // The real close button, pressed for 150 ms as by hand, and a second hasty click.
    const p = await js("(()=>{const b=[...document.querySelectorAll('button')].find(x=>/close/i.test(x.title+x.innerText)&&x.checkVisibility())||[...document.querySelectorAll('button')].find(x=>x.querySelector('.lucide-x')&&x.checkVisibility());if(!b)return null;const r=b.getBoundingClientRect();return [Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]})()");
    if (!p) { say("(no close button found in", m + ")"); setOverlayMode("none"); await w(600); ok(his(), m + ": given back"); continue; }
    const ev = (type) => overlayWin.webContents.sendInputEvent({ type, x: p[0], y: p[1], button: "left", clickCount: 1 });
    log = []; mouse(true); ev("mouseDown"); await w(150); ok(mine(), m + ": button down"); mouse(false); ev("mouseUp"); await w(120); const closed = overlayMode === "none"; ok(closed && mine(), m + ": closed by X, the click stays here"); mouse(true); await w(80); ok(mine(), m + ": second click stays here"); mouse(false); const up = t0(); await w(450); ok(his() && log.length === 1, m + ": back to the game " + (log[0]?.[1] - up) + " ms after the last click");
  }
  // Closed by pressing beside the panel, button still down.
  setOverlayMode("quests"); await w(300); mouse(true); setOverlayMode("none"); await w(700); ok(mine(), "button still down: the game gets nothing"); mouse(false); await w(400); ok(his(), "released: back to the game");
  setOverlayMode("quests"); await w(300); hotkeys.pressed.add(esc); setOverlayMode("none"); await w(500); ok(mine(), "Esc still down: the game does not get it"); hotkeys.pressed.delete(esc); await w(80); ok(his(), "Esc released: back at once");
  hotkeys.lastMouseAt = 0; setOverlayMode("quests"); await w(300); const a = t0(); log = []; setOverlayMode("none"); await w(200); ok(his() && log[0][1] - a < 80, "closed with its key: back after " + (log[0][1] - a) + " ms");
  setOverlayMode("quests"); await w(200); mouse(true); setOverlayMode("none"); await w(50); setOverlayMode("inventory"); mouse(false); await w(900); ok(mine(), "another panel opened at once: stays here"); setOverlayMode("none"); await w(500);
  mouse(true); setOverlayMode("quests"); await w(100); setOverlayMode("none"); await w(2300); ok(his(), "a button that never comes up: given back after 2 s"); mouse(false);
  { // Sign-in windows: made-up windows that are never really shown.
    const P = el.BaseWindow.prototype, was = {}; for (const m of ["show", "focus", "center", "moveTop", "isVisible", "setAlwaysOnTop"]) was[m] = P[m];
    P.show = function () { this.did = true; }; P.focus = P.center = P.moveTop = () => {}; P.isVisible = function () { return !!this.did; }; P.setAlwaysOnTop = function (v, l) { this.level = l; };
    const force = gameWindow.forceForeground; for (const [name, x, mode] of [["crates", denSite, "crates"], ["Dino Den page", denHub, "crates"]]) {
      gameWindow.forceForeground = force; setOverlayMode(mode); await w(400); mouse(true); gameWindow.forceForeground = () => { front = "signin"; return true; }; x === denSite ? x.signIn() : x.signIn("https://127.0.0.1:1/auth/steam"); const level = x.win?.level; await w(60); mouse(false); log = []; await w(1500);
      ok(front === "signin" && !log.length && through && level === "screen-saver", name + ": the sign-in window stays in front of the game: " + front); x.close(); front = "other"; gameWindow.forceForeground = force; setOverlayMode("quests"); await w(300); setOverlayMode("none"); await w(700); ok(his(), name + ": window closed, the next panel gives back to the game as always"); }
    Object.assign(P, was);
  }
  hotkeys.lastMouseAt = 0; lies = 2; setOverlayMode("quests"); await w(300); setOverlayMode("none"); await w(500); ok(his(), "Windows says yes but does not do it: tried again");
  lies = 0; log = []; setOverlayMode("quests"); await w(300); setOverlayMode("none"); await w(45); front = "other"; await w(400); ok(his(), "taken away right after closing: brought back");
  setOverlayMode("quests"); await w(300); log = []; setOverlayMode("none"); await w(600); front = "other"; await w(700); ok(front === "other" && log.length === 1, "left the game later: not pulled back"); front = "game";
  setOverlayMode("quests"); await w(300); log = []; setOverlayMode("none"); await w(45); hotkeys.pressed.add("key:" + UiohookKey.Alt); front = "other"; await w(700); ok(front === "other", "Alt+Tab right after closing: not pulled back"); hotkeys.pressed.delete("key:" + UiohookKey.Alt); front = "game";
  lies = 1e9; let calls = 0; const fgm = gameWindow.focusGame; gameWindow.focusGame = () => { calls++; return fgm(); }; setOverlayMode("quests"); await w(300); setOverlayMode("none"); await w(1200); ok(calls === 5, "gives up: " + calls + " tries"); gameWindow.focusGame = fgm; lies = 0; front = "game";
  stubborn = 3; setOverlayMode("quests"); ok(front === "game", "Windows leaves the game in front"); await w(700); ok(mine(), "taken back by itself"); setOverlayMode("none"); await w(500);
  stubborn = 1e9; let n = 0; const ff = gameWindow.forceForeground; gameWindow.forceForeground = (h) => { n++; return ff(h); }; setOverlayMode("quests"); await w(2500); ok(n <= 9, "does not fight for ever: " + n + " tries"); setOverlayMode("none"); await w(500); say("done");
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
fs.rmSync("tmp/prof-sh", { recursive: true, force: true });
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--disable-features=CalculateNativeWinOcclusion", "--user-data-dir=" + path.resolve("tmp/prof-sh")], { env: { ...process.env, CRACKED_HEADLESS: "1" } });
let out = ""; const k = setTimeout(() => c.kill(), 90e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => out += d);
c.on("exit", () => { clearTimeout(k); console.log(out.split("\n").filter((l) => /T>/.test(l)).join("\n")); const bad = !/T> done/.test(out) || /T> FAIL/.test(out); console.log(bad ? "SOME FAILED" : "ALL PASS"); process.exit(bad ? 1 : 0); });
