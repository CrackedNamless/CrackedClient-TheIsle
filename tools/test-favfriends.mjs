// Favourite friends in the F5 panel, with made-up friends and no real server; then once more after a restart. Usage: node tools/test-favfriends.mjs
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const D = path.resolve("tmp/favtest"), P = path.resolve("tmp/prof-fav"); for (const d of [D, P]) fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync("src/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"), w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a), ok = (c, m) => say(c ? "PASS" : "FAIL", m), again = !!process.env.FAV_AGAIN;
const F = (id, username, status) => ({ id, friendshipId: "fs" + id, steamId: "7656" + id, username, level: 7, status, avatar: null, dinoClass: status === "in_game" ? "BP_Tyrannosaurus_C" : null, serverName: status === "in_game" ? "The Dino Den EU#3" : null, lastOnlineAt: "2026-12-20T10:00:00Z" });
let list = [F("1", "Anna", "in_game"), F("2", "Bruno", "online"), F("3", "Carla", "offline"), F("4", "Dario", "offline"), F("5", "Elio with a rather long name", "in_game")];
social.friends = async () => ({ friends: list }); social.friendRequests = async () => ({ received: [], sent: [] }); social.teleportInfo = async () => ({ enabled: true, cost: 500, currency: "CLAWCOINS" }); social.removeFriend = async (fid) => { list = list.filter((f) => f.friendshipId !== fid); return { ok: true, message: "Friend removed" }; };
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.blur = () => {}; overlayWin.setFocusable = () => {};
  const errs = []; overlayWin.webContents.on("console-message", (e) => { if (e.level === "error" || e.level === "warning") errs.push(e.message.slice(0, 200)); });
  gameWindow.state = { found: true, foreground: true, bounds: { x: -1920, y: 0, width: 1920, height: 1080 } }; settings.patch("overlay", { enabled: true }); syncOverlay();
  auth.stored = { token: "x", user: { username: "Test" } }; auth.setState({ status: "signed-in", user: { username: "Test" } });
  live.self = { ...live.self, online: true, serverName: "The Dino Den EU#3", dinoClass: "BP_Tyrannosaurus_C", health: 1, stamina: 1, position: { x: 0, y: 0, z: 0 } }; sendAll("live:self", selfPayload()); setOverlayMode("social"); await w(1500);
  const js = (c) => overlayWin.webContents.executeJavaScript(c);
  // What is on the screen from top to bottom: group titles in brackets.
  const seen = () => js("[...document.querySelectorAll('.friend')].length ? [...document.querySelector('.friend').parentElement.children].filter(e=>e.matches('.friend,.qm-head')).map(e=>e.matches('.friend')?e.querySelector('.fr-name').innerText.trim().split(/\\\\s/)[0]:'['+e.firstChild.textContent.trim()+']').join(' ') : 'none'");
  const star = (n) => js("[...document.querySelectorAll('.friend')].find(e=>e.innerText.includes(" + JSON.stringify(n) + ")).querySelector('button[title*=favourites]').click()"), is = async (want, m) => { await w(500); const s = await seen(); ok(s === want, m + ": " + s + (s === want ? "" : "   expected " + want)); };
  const push = async () => { sendAll("social:event", { type: "friend:changed", reason: "friend:removed" }); await w(400); };
  const saved = () => JSON.parse(require("fs").readFileSync(FILE$1(), "utf8")).general.favFriends.join();
  if (!again) {
    await is("[In game] Anna Elio [On the website] Bruno [Offline] Carla Dario", "no favourites");
    await star("Dario"); await is("[Favourites] Dario [In game] Anna Elio [On the website] Bruno [Offline] Carla", "an offline favourite is on top");
    await star("Bruno"); await star("Elio"); await is("[Favourites] Elio Bruno Dario [In game] Anna [Offline] Carla", "in game, online, offline");
    ok(await js("getComputedStyle([...document.querySelectorAll('.friend')].find(e=>e.innerText.includes('Dario'))).opacity") === "1", "an offline favourite is not dimmed");
    ok(await js("[...document.querySelectorAll('.friend')].every(e=>e.scrollWidth<=e.clientWidth+1)"), "nothing sticks out of a row");
    const r = await js("(()=>{let e=document.querySelector('.friend').parentElement;for(let i=0;i<4;i++)e=e.parentElement;const r=e.getBoundingClientRect();return {x:Math.max(0,Math.round(r.x)),y:Math.max(0,Math.round(r.y)),width:Math.round(r.width),height:Math.round(r.height)}})()"); require("fs").writeFileSync(${JSON.stringify(path.resolve("shots/fav-friends.png"))}, (await overlayWin.webContents.capturePage(r)).toPNG());
    list = list.map((f) => f.id === "4" ? F("4", "Dario", "in_game") : f.id === "5" ? F("5", "Elio", "offline") : f); await push(); await is("[Favourites] Dario Bruno Elio [In game] Anna [Offline] Carla", "still on top when their status changes");
    await star("Bruno"); await is("[Favourites] Dario Elio [In game] Anna [On the website] Bruno [Offline] Carla", "star off: back in its group");
    settings.patch("overlay", { minimapSize: 240 }); await w(300); await is("[Favourites] Dario Elio [In game] Anna [On the website] Bruno [Offline] Carla", "other settings change: favourites stay");
    ok(saved() === "5,4" || saved() === "4,5", "saved: " + saved());
  } else {
    await is("[Favourites] Elio Dario [In game] Anna [On the website] Bruno [Offline] Carla", "after a restart");
    const rm = "[...document.querySelectorAll('.friend')].find(e=>e.innerText.includes('Dario')).querySelector('button[title*=emove]:not([title*=favourites])')"; await js(rm + ".click()"); await w(200); await js("[...document.querySelectorAll('button[title=\\"Click again to remove\\"]')][0].click()"); await w(600);
    await is("[Favourites] Elio [In game] Anna [On the website] Bruno [Offline] Carla", "friend removed"); await w(500); ok(saved() === "5", "and forgotten as a favourite: " + saved());
  }
  say("page errors:", errs.length ? [...new Set(errs)].slice(0, 5).join(" / ") : "none"); say("done");
} catch (e) { say("FAIL", e.stack); } settings.flush(); process.exit(0); })();`);
let bad = false;
for (const again of ["", "1"]) await new Promise((next) => {
  const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--disable-features=CalculateNativeWinOcclusion", "--user-data-dir=" + P], { env: { ...process.env, CRACKED_HEADLESS: "1", FAV_AGAIN: again, CRACKED_BACKEND_URL: "http://127.0.0.1:1" } });
  let out = ""; const k = setTimeout(() => c.kill(), 60e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => out += d);
  c.on("exit", () => { clearTimeout(k); console.log(out.split("\n").filter((l) => /T>/.test(l)).join("\n")); bad ||= !/T> done/.test(out) || /T> FAIL/.test(out); next(); });
});
console.log(bad ? "SOME FAILED" : "ALL PASS"); process.exit(bad ? 1 : 0);
