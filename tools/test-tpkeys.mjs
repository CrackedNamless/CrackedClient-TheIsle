// F3 / F4 on a teleport request whose expiry is already past for this PC's clock. Made-up requests, nothing is sent. Opens on the second screen.
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const D = path.resolve("tmp/tptest"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync("src/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"), fsx = require("fs"), out = ${JSON.stringify(path.resolve("shots"))} + "/"; const w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.setFocusable = () => {};
  gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; localPosition.look = () => {}; live.self = { ...live.self, online: true, serverName: "EU#2", position: { x: 1, y: 2, z: 3 } }; syncOverlay(); sendAll("live:self", selfPayload()); await w(800);
  const sent = []; let fail = false; auth.getToken = () => "test"; global.fetch = async (u, i) => { sent.push(new URL(u).pathname); return fail ? new Response(JSON.stringify({ error: "Request no longer valid" }), { status: 409 }) : new Response("{}"); };
  const key = async (code, label) => { sent.length = 0; hotkeys.dispatch({ type: "key", code, down: true, label }); hotkeys.dispatch({ type: "key", code, down: true, label }); await w(700); return sent.filter((x) => x.includes("teleport/")).join(" ") || "nothing"; };
  const ask = async (id) => { siteSocket.emit("event", { type: "teleport:request", request: { requestId: id, from: { username: "Rexy" }, expiresAt: Date.now() - 98e3 } }); await w(500); }, popups = () => overlayWin.webContents.executeJavaScript("document.body.innerText.replace(/\\\\s+/g,' ').slice(-260)");
  say("nothing pending, F3:", await key(61, "F3")); await ask("r1"); say("popup:", await popups()); fsx.writeFileSync(out + "tp-popup.png", (await overlayWin.webContents.capturePage()).toPNG()); say("F3:", await key(61, "F3")); say("popup:", await popups()); say("F3 again:", await key(61, "F3"));
  await ask("r2"); say("F4:", await key(62, "F4")); say("F4 again:", await key(62, "F4"));
  await ask("r3"); fail = true; say("refused by the server, F3:", await key(61, "F3")); say("popup:", await popups()); fail = false; say("again:", await key(61, "F3"));
  await ask("r4"); siteSocket.emit("event", { type: "teleport:update", status: "expired", requestId: "r4" }); say("expired, F3:", await key(61, "F3"));
  await ask("r5"); live.self = { ...live.self, online: false }; say("server not recognised", localPosition.server().kind, "F3:", await key(61, "F3"));
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
fs.rmSync("tmp/prof14", { recursive: true, force: true });
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--disable-features=CalculateNativeWinOcclusion", "--user-data-dir=" + path.resolve("tmp/prof14")], { env: { ...process.env, CRACKED_HEADLESS: "1" } });
const k = setTimeout(() => c.kill(), 60e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => clearTimeout(k));
