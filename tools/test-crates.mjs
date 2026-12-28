// Opens the crates panel in a throwaway copy, outside the screen, without touching the game, the keyboard, the focus or the user's account.
// First the real page (signed out, nothing clicked), then a made-up local page for sign-in and balance.
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const D = path.resolve("tmp/cratestest"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync("src/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"), fsx = require("fs"), out = ${JSON.stringify(path.resolve("shots"))} + "/"; const w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.setFocusable = () => {};
  for (const m of ["show", "focus", "center"]) el.BaseWindow.prototype[m] = function () { (this.did ||= []).push(m); };
  const opened = []; el.shell.openExternal = async (u) => { opened.push(u); };
  gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; live.self = { online: true, serverName: "EU#2" }; live.emit("self");
  localPosition.inWorld = true; say("server", localPosition.server().kind, "linked", denSite.linked()); denSite.start();
  const text = async (n = 160) => JSON.stringify((await overlayWin.webContents.executeJavaScript("document.body.innerText")).replace(/\\s+/g, " ").slice(0, n));
  const btn = (t) => overlayWin.webContents.executeJavaScript("(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.innerText.includes(" + JSON.stringify(t) + "));b?.click();return !!b})()");
  const until = async (f, ms) => { const t = Date.now(); while (!f() && Date.now() - t < ms) await w(50); return Date.now() - t; };
  const comp = async (n) => { const src = (await el.desktopCapturer.getSources({ types: ["window"], thumbnailSize: { width: 1920, height: 1080 } })).find((s) => s.id === overlayWin.getMediaSourceId()); if (src) fsx.writeFileSync(out + n + ".png", src.thumbnail.toPNG()); };
  await w(2500); say("not linked, no page:", !denSite.win, "widget:", await text());
  if (!process.env.FAKE_ONLY) {
    hotkeys.dispatch({ type: "key", code: 59, down: true }); say("F1 ->", overlayMode, denSite.panel); say("loaded in", await until(() => denSite.panel !== "loading", 26000), denSite.panel);
    denSite.view.webContents.focus = () => {}; await w(13500); say("bar:", await text(), "signedIn", denSite.signedIn, "bounds", JSON.stringify(denSite.view.getBounds())); say("page:", JSON.stringify((await denSite.view.webContents.executeJavaScript("document.body.innerText")).replace(/\\s+/g, " ").slice(0, 200))); await comp("crates-real");
    hotkeys.dispatch({ type: "key", code: 59, down: true }); say("F1 again ->", overlayMode, JSON.stringify(denSite.panel)); const rr = await el.session.fromPartition("persist:den-site").fetch("https://main.dinoden.gg/api/auth/me", { credentials: "include" }); say("real request, signed out:", rr.status, rr.headers.get("content-type"), rr.headers.get("cf-mitigated"), (await rr.text()).slice(0, 80)); denSite.close();
  }
  const ses = el.session.fromPartition("persist:den-site"); let signed = false, cc = 123450, hits = [], noMe = false, blockFetch = false;
  const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
  ses.protocol.handle("https", (q) => { const u = new URL(q.url); hits.push(u.pathname);
    if (u.pathname === "/api/auth/steam") return Response.redirect("https://steamcommunity.com/openid/login", 302);
    if (u.pathname === "/openid/login") return new Response("<h1>fake steam</h1>", { headers: { "content-type": "text/html" } });
    if (u.pathname === "/api/_auth/session") return J(signed ? { user: { id: 1 } } : {}); if (u.pathname === "/api/auth/me" && (noMe || blockFetch && !denSite.win)) return J({}, 403); if (u.pathname === "/api/auth/me") return signed ? J({ clawcoins: cc, amberShards: 5 }) : J({}, 401);
    return new Response("<body style='background:#222;color:#fff'><h1>fake crates</h1><a id=s href='/api/auth/steam'>sign in</a><a id=x href='https://example.com/a'>x</a><input id=i><script>fetch('/api/_auth/session').then(r=>r.json()).then(s=>s.user&&fetch('/api/auth/me'))</script>", { headers: { "content-type": "text/html" } }); });
  denSite.signedIn = null; setOverlayMode("crates"); await until(() => denSite.panel === "ready", 5000); await w(800); say("fake, signed out:", denSite.panel, denSite.signedIn, await text(90));
  denSite.view.webContents.executeJavaScript("document.getElementById('x').click()"); await w(500); say("outside link:", JSON.stringify(opened), denSite.view.webContents.getURL());
  await denSite.view.webContents.executeJavaScript("document.getElementById('s').click()"); await w(1500); say("page sign-in link:", overlayMode, "signingIn", denSite.signingIn, denSite.view?.webContents.getURL(), JSON.stringify(denSite.win?.did));
  denSite.win.close(); await w(500); say("sign-in window closed:", denSite.signingIn, !!denSite.win, denSite.linked());
  setOverlayMode("crates"); await until(() => denSite.panel === "ready", 5000); await w(500); say("button:", await btn("Sign in with Steam")); await w(1000); say("signing in:", denSite.signingIn, overlayMode);
  signed = true; denSite.view.webContents.loadURL("https://main.dinoden.gg/").catch(() => {}); await until(() => denSite.panel === "ready", 6000); await w(500); say("signed in:", overlayMode, denSite.panel, denSite.cc, denSite.linked(), await text(90)); await comp("crates-fake");
  siteSocket.connect; cc = 200000; denSite.setBalance(200000); await w(300); say("balance event:", await text(90)); denSite.view.webContents.sendInputEvent({ type: "keyDown", keyCode: "Escape" }); await w(500); say("Esc:", overlayMode, JSON.stringify(denSite.panel), "kept", !!denSite.win, "widget:", await text()); await comp("crates-widget");
  denSite.idleAt = 0; await w(1500); say("idle, closed:", !denSite.win); denSite.cc = null; denSite.readAt = 0; denSite.nextAt = 0; cc = 99999; hits = []; say("asked in", await until(() => denSite.cc !== null, 8000), denSite.cc, "no page", !denSite.win); await w(2500); say("asked once:", hits.join(" "));
  cc = 150000; denSite.refreshSoon(); await w(3500); say("after a claim:", denSite.cc, await text(110)); cc = 160000; say("by itself after", Math.round(await until(() => denSite.cc === 160000, 40000) / 1000), "s", await text(110));
  noMe = true; cc = 170000; denSite.nextAt = 0; await w(1500); denSite.nextAt = 0; noMe = false; blockFetch = true; await until(() => denSite.win, 5000); say("request refused, page opened hidden:", !!denSite.win, "failed", denSite.failed); blockFetch = false; await until(() => denSite.cc === 170000, 6000); await w(500); say("read by the page:", denSite.cc, "closed", !denSite.win, "mode", overlayMode);
  setOverlayMode("crates"); await until(() => denSite.panel === "ready", 5000); live.self = { online: false }; localPosition.checkServer?.(); await w(1500); say("left the server:", overlayMode, JSON.stringify(denSite.panel), !!denSite.win);
  hotkeys.dispatch({ type: "key", code: 59, down: true }); say("F1 elsewhere:", overlayMode, "widget:", await text());
  live.self = { online: true, serverName: "EU#2" }; signed = false; denSite.readAt = Date.now(); setOverlayMode("crates"); await until(() => denSite.panel === "ready", 5000); await w(800); say("signed out later:", denSite.signedIn, denSite.cc, denSite.linked(), await text(90)); setOverlayMode("none"); denSite.close();
  ses.protocol.unhandle("https"); await ses.setProxy({ proxyRules: "http://127.0.0.1:9" }); await ses.closeAllConnections(); setOverlayMode("crates"); await w(2500); say("not reachable:", denSite.panel, await text(120)); say("retry", await btn("Try again")); await w(200); say(denSite.panel); await w(2500); say(denSite.panel); setOverlayMode("none"); say("closed", JSON.stringify(denSite.panel), !!denSite.win);
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
fs.rmSync("tmp/prof6", { recursive: true, force: true });
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--disable-features=CalculateNativeWinOcclusion", "--user-data-dir=" + path.resolve("tmp/prof6")], { env: { ...process.env, CRACKED_HEADLESS: "1" } });
const k = setTimeout(() => c.kill(), 160e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => clearTimeout(k));
