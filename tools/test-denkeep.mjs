// The Dino Den connections against a made-up server that restarts, refuses and closes; auto join with a failing server. Opens on the second screen.
import fs from "node:fs"; import path from "node:path"; import http from "node:http"; import { spawn } from "node:child_process"; import { createRequire } from "node:module";
const { WebSocketServer } = createRequire(path.resolve("src/package.json"))("ws");
const SRC = process.argv[2] || "src", D = path.resolve("tmp/dktest"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync(SRC + "/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
let refuse = "", meStatus = 200, claimStatus = [], rain = null, claimed = false; const hits = { claim: 0, state: 0 }, open = new Set();
const srv = http.createServer((q, r) => { const J = (o, s = 200) => { r.writeHead(s, { "content-type": "application/json" }); r.end(JSON.stringify(o)); }; const u = q.url;
  if (u.startsWith("/_set")) { const o = JSON.parse(decodeURIComponent(u.slice(6))); if ("refuse" in o) refuse = o.refuse; if (o.me) meStatus = o.me; if (o.claims) claimStatus = o.claims; if (o.rain) { rain = { id: o.rain, status: "open", amount: 1e6, participants: 3, endsAt: Date.now() + 6e4, minLevel: 1 }; claimed = false; hits.claim = 0; }
    if (o.close) for (const e of open) if (o.close === "all" || e.ns === o.close) { e.ws.send("41" + (e.ns === "/" ? "" : e.ns + ",")); open.delete(e); } return J({ open: [...open].map((e) => e.ns).sort(), hits, claimed }); }
  if (u === "/client/version") return J({ version: "1" }); if (u === "/client/me") return J({}, meStatus);
  if (u === "/chat-rain/state") { hits.state++; return J({ rain, claimed, serverNow: Date.now() }); }
  if (u === "/chat-rain/claim") { hits.claim++; const s = claimStatus.shift() || 200; if (s === 200) claimed = true; return J(s === 200 ? { ok: true } : { error: "no" }, s); } J({}, 404); }).listen(8798, "127.0.0.1");
const wss = new WebSocketServer({ server: srv });
wss.on("connection", (ws) => { ws.send('0{"sid":"s","upgrades":[],"pingInterval":25000,"pingTimeout":20000,"maxPayload":1000000}'); const ping = setInterval(() => ws.send("2"), 1e4); ws.on("close", () => { clearInterval(ping); for (const e of open) if (e.ws === ws) open.delete(e); }); ws.on("message", (m) => { const t = String(m); if (!t.startsWith("40")) return; const ns = t.startsWith("40/") ? t.slice(2, t.indexOf(",")) : "/", p = ns === "/" ? "" : ns + ","; if (refuse) return ws.send("44" + p + JSON.stringify({ message: refuse })); open.add({ ws, ns }); ws.send("40" + p + '{"sid":"x"}'); }); });
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"); const w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS || !settings.get().backendUrl.includes("8798")) throw new Error("not a test setup");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.setFocusable = () => {};
  const set = async (o) => (await fetch("http://127.0.0.1:8798/_set?" + encodeURIComponent(JSON.stringify(o)))).json(), opened = async () => (await set({})).open.filter((x) => x !== "/voice").join(" ") || "none";
  auth.write = () => {}; auth.stored = { token: "test", user: { id: 1, username: "Test" } }; auth.setState({ status: "signed-in", user: auth.stored.user }); await w(2500); say("start:", await opened());
  await set({ close: "all" }); await w(1000); say("closed by the server:", await opened()); await w(11500); say("12 s later:", await opened());
  await set({ refuse: "database not ready", close: "all" }); await w(24000); say("refused while starting:", await opened()); await set({ refuse: "" }); await w(11000); say("server ready:", await opened());
  await set({ refuse: "unauthorized", close: "all" }); await w(13000); say("false 'unauthorized': still signed in", auth.getState().status); await set({ refuse: "" }); await w(11000); say("back:", await opened(), live.connection);
  const kinds = [live, siteSocket]; const n = kinds.map((k) => k.socket); denLink(); say("same sockets", kinds.every((k, i) => k.socket === n[i]));
  gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; localPosition.inWorld = true; live.self = { online: true, serverName: "EU#2" }; settings.patch("general", { rainAuto: true }); settings.patch("overlay", { showRain: true }); live.emit("self"); denRain.start(); syncOverlay();
  const banner = async () => (await overlayWin.webContents.executeJavaScript("(document.querySelector('[data-widget=rain]')?.innerText||'(no banner)')")).replace(/\\\\s+/g, " ");
  denRain.pushed = true; await set({ rain: "a", claims: [502, 502] }); denRain.loadedAt = 0; await w(13000); let s = await set({}); say("server failed twice, tries", s.hits.claim, "joined", s.claimed, "|", await banner());
  denRain.rain = null; await set({ rain: "b", claims: [403, 403, 403] }); denRain.loadedAt = 0; await w(9000); s = await set({}); say("server says no, tries", s.hits.claim, "joined", s.claimed);
  denRain.rain = null; denRain.pushed = true; await set({ refuse: "x", close: "/" }); denRain.loadedAt = Date.now(); await set({ rain: "c", claims: [] }); await w(23000); s = await set({}); say("announcements lost, found by asking: joined", s.claimed); await set({ refuse: "" });
  await set({ refuse: "unauthorized", me: 401, close: "all" }); await w(12000); say("really signed out on the site:", auth.getState().status);
  const log = require("fs").readFileSync(require("path").join(el.app.getPath("userData"), "client.log"), "utf8"); say("log file lines", log.split("\\\\n").length, "| token in it:", log.includes("Bearer")); console.log(log.split("\\\\n").filter((x) => /Access|Rain/.test(x)).slice(0, 14).join("\\\\n"));
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
fs.rmSync("tmp/prof15", { recursive: true, force: true });
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--disable-features=CalculateNativeWinOcclusion", "--user-data-dir=" + path.resolve("tmp/prof15")], { env: { ...process.env, CRACKED_HEADLESS: "1", CRACKED_LOG: "1", CRACKED_BACKEND_URL: "http://127.0.0.1:8798" } });
const k = setTimeout(() => c.kill(), 200e3); let buf = ""; for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => { clearTimeout(k); process.exit(0); });
