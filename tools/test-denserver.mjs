// The live map follows the server the user plays on; the drops panel does not name others. Second screen, made-up data.
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const D = path.resolve("tmp/dstest"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync("src/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"), fsx = require("fs"), out = ${JSON.stringify(path.resolve("shots"))} + "/"; const w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.setFocusable = () => {}; gameWindow.tick = () => {};
  for (const m of ["show", "focus", "center"]) el.BaseWindow.prototype[m] = function () { (this.did ||= []).push(m); };
  const opened = []; el.shell.openExternal = async (u) => { opened.push(u); };
  gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; localPosition.look = () => {};
  const me = { x: 60000, y: -250000, z: 0 }; const on = (n) => { live.self = { online: true, serverName: n, health: 0.9, stamina: 0.5, hunger: 0.8, thirst: 0.5, growth: 0.5, position: me, yaw: 20 }; live.emit("self"); };
  on("EU#2"); syncOverlay(); await w(1500);
  const ov = (c) => overlayWin.webContents.executeJavaScript(c), text = async (n = 150) => JSON.stringify((await ov("document.body.innerText")).replace(/\\s+/g, " ").slice(0, n)), press = (t) => ov("(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.innerText.trim().toLowerCase()===" + JSON.stringify(t.toLowerCase()) + ");b?.click();return !!b})()");
  const pg = (c) => denHub.view.webContents.executeJavaScript(c), until = async (f, ms) => { const t = Date.now(); while (!await f() && Date.now() - t < ms) await w(50); return Date.now() - t; };
  const comp = async (n) => { const s = (await el.desktopCapturer.getSources({ types: ["window"], thumbnailSize: { width: 1920, height: 1080 } })).find((s) => s.id === overlayWin.getMediaSourceId()); if (s) fsx.writeFileSync(out + n + ".png", s.thumbnail.toPNG()); };
  const wp = () => ov("JSON.stringify(window.ccmWaypointWorld())"), st = () => JSON.stringify(denHub.runtime()) + " crates:" + JSON.stringify(denSite.panel);
  /* map */
  let asks = 0; const ses = el.session.fromPartition("persist:den-site"), page = (id) => ({ ok: true, signedIn: true, name: "Tester", servers: ["AU1", "EU1", "EU2", "NA1", "NA3"].map((i) => ({ id: i, name: i.slice(0, 2) + " " + i[2], online: 380, max: 700, up: true, viewers: 2 })), server: { id, name: id.slice(0, 2) + " " + id[2] }, counts: { online: 380, spawned: 300, opted: 5, grouped: 0, nested: 0, hidden: 5 }, species: [], points: Array.from({ length: 200 }, (_, i) => [((i * 73) % 100) / 100, ((i * 37) % 100) / 100, 1]), me: { x: me.x, y: me.y }, viewers: { server: 2, map: 5, site: 200 }, heat: { linked: true, hidden: false, canToggleAt: null }, uav: { allowed: false, why: "" }, updatedAt: Date.now() });
  ses.protocol.handle("https", (q) => { const u = new URL(q.url); if (u.pathname === "/map/page.json" && ++asks) return new Response(JSON.stringify(page(u.searchParams.get("server") || "AU1")), { headers: { "content-type": "application/json" } }); if (u.pathname === "/drops/board.json") return new Response(JSON.stringify({ ok: true, kinds: [], live: ["NA1", "AU1", "EU1"].map((id) => ({ id })) }), { headers: { "content-type": "application/json" } }); if (u.pathname === "/map/drops.json") return new Response(JSON.stringify({ ok: true, show: true, springs: [], drops: [], alerts: [], others: ["NA1", "AU1", "EU1"].map((id) => ({ id, name: id, drops: 3 })) }), { headers: { "content-type": "application/json" } }); return ses.fetch(q, { bypassCustomProtocolHandlers: true }); });
  const go = (s) => pg("void document.querySelector('#__nuxt').__vue_app__.config.globalProperties.$router.replace('/map?server=" + s + "')");
  const see = () => pg("JSON.stringify({url:location.search,on:document.querySelector('.lm-srv.on .nm')?.textContent,panel:(e=>e?!!e.offsetParent:null)(document.querySelector('.lm-dp')),btn:(e=>e?!!e.offsetParent:null)(document.querySelector('.lm-dropbtn')),others:[...document.querySelectorAll('.lm-dp-where,.lm-dp-others')].filter(e=>e.getClientRects().length).length,view:document.querySelector('.lm-viewport')?.clientWidth,text:(document.querySelector('.lm-dp')?.innerText||'').replace(/\\s+/g,' ').slice(0,200)})");
  const later = () => pg("[...document.querySelectorAll('button')].find(b=>/maybe later/i.test(b.innerText))?.click()"), ready = async () => { await until(() => denHub.panel === "ready", 25000); await w(500); };
  setOverlayMode("map"); await ready(); await go("AU1"); await w(1500); await go("EU2"); await w(4000); await later(); await w(500);
  say("on EU2:", await see(), st(), await text(80)); await comp("denserver-eu2");
  await go("EU1"); await w(4000); say("picked EU1 on the page:", await see(), st(), await text(80)); await comp("denserver-eu1");
  setOverlayMode("none"); await w(300); setOverlayMode("map"); await ready(); await until(() => denHub.shown === "EU2", 8000); say("M again:", await pg("location.search"), st());
  on("NA#3"); await w(1500); await ready(); say("server changed with the map open:", await pg("location.search"), denHub.page, st());
  on("The Dino Den"); await w(2500); say("name not known for a moment:", await pg("location.search"), st());
  setOverlayMode("none"); denHub.close(); setOverlayMode("map"); await ready(); say("opened before the name is known:", await pg("location.search")); on("EU#2"); await w(1500); await ready(); say("name known:", await pg("location.search"), st()); setOverlayMode("none");
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
fs.rmSync("tmp/prof21", { recursive: true, force: true });
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--disable-features=CalculateNativeWinOcclusion", "--user-data-dir=" + path.resolve("tmp/prof21")], { env: { ...process.env, CRACKED_HEADLESS: "1" } });
const k = setTimeout(() => c.kill(), 240e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => { clearTimeout(k); process.exit(0); });
