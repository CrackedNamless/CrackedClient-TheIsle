// The page of a parked dinosaur, with made-up dinosaurs, on the second screen. Nothing is asked of the server. Usage: node tools/test-parkinfo.mjs
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const D = path.resolve("tmp/pktest"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync("src/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
const hook = `
;(async () => { const el = require("electron"), fsx = require("fs"), out = ${JSON.stringify(path.resolve("shots"))} + "/"; const w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
let bad = 0; const ok = (n, v, x = "") => { if (!v) bad++; say(v ? "ok  " : "FAIL", n, x); };
try { await el.app.whenReady(); await w(4000); if (!process.env.CRACKED_HEADLESS) throw new Error("not headless");
  gameWindow.forceForeground = () => true; gameWindow.focusGame = () => true; overlayWin.focus = () => {}; overlayWin.setFocusable = () => {};
  const js = (c) => overlayWin.webContents.executeJavaScript(c), errs = []; overlayWin.webContents.on("console-message", (e) => { if (e.level === "error") errs.push(e.message); });
  const prime = (n, e) => ({ bIsEligiblePrime: e, ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => ["bPrimeCondition" + (i + 1), i < n])) });
  const base = { health: 1, stamina: 0.92, hunger: 0.41, thirst: 0.77, status: "parked", isDead: false, updatedAt: "2026-12-20T10:00:00Z" };
  const items = [
    { ...base, id: 1, uniqueID: "a81f3c5e-77d2-4b0e-9d1c-5e2f90ab4c1d", customName: "Old Queen", dinosaurClass: "BP_Tyrannosaurus_C", dinosaurName: "Tyrannosaurus", growth: 1, parkedAt: "2026-12-20T10:00:00Z", elderReplicationStacks: 2, ageAfterFullGrowthMinutes: 754, agingAlpha: 0.35, skinData: { bIsFemale: true }, primeData: prime(7, true), perks: [{ id: 1, type: "DOUBLE_XP", multiplier: 3, expiresAt: "2027-02-01T00:00:00Z" }, { id: 2, type: "APEX", note: "event" }],
      mutationData: { MutationSlot1: "Hemomania", MutationSlot2: "Cellular Regeneration", MutationSlot3: "Some New One", MutationSlot4: "None", ParentMutationSlot1: "Osteosclerosis", ParentMutationSlot2: "", ElderMutationSlot1A: "Reinforced Tendons", ElderMutationSlot2A: "Nocturnal", ElderMutationSlot1B: "Wader" } },
    { ...base, id: 2, uniqueID: "b2", customName: "", dinosaurClass: "BP_Carnotaurus_C", dinosaurName: "Carnotaurus", growth: 0.62, mutationData: { MutationSlot1: "Featherweight" }, skinData: { bIsFemale: false }, primeData: prime(2, false), perks: [] },
    { ...base, id: 3, uniqueID: "c3", dinosaurClass: "BP_Stegosaurus_C", growth: 0.8 }];
  const asked = []; auth.apiFetch = async (p) => { asked.push(p); if (p.startsWith("/me/inventory/dinos")) return { items, total: 3, totalPages: 1 }; throw new Error("not in the test: " + p); }; auth.getUser = () => ({ username: "Me" });
  const B = JSON.parse(process.env.SCREEN || '{"x":-1920,"y":0,"width":1920,"height":1080}'); gameWindow.state = { found: true, foreground: true, bounds: B }; localPosition.look = () => {};
  const keep = { ...live.self, online: true, steamId: "1", serverName: "EU#2", dinoClass: "BP_Tyrannosaurus_C", health: 0.9, stamina: 0.5, hunger: 0.6, thirst: 0.7, growth: 0.82, position: { x: 1000, y: 1000, z: 0 } }; live.self = keep; setInterval(() => { live.self = keep; }, 100); syncOverlay(); sendAll("live:self", selfPayload()); await w(800);
  hotkeys.dispatch({ type: "key", code: 65, down: true }); await w(1800); ok("panel open", overlayMode === "inventory", overlayMode);
  const shot = async (n) => fsx.writeFileSync(out + n + ".png", (await overlayWin.webContents.capturePage()).toPNG()), text = () => js("(document.querySelector('.pk')?.closest('.grid')||document.body).innerText.replace(/\\\\s+/g,' ')");
  await js("[...document.querySelectorAll('input[type=checkbox],button,label')].find(x=>/only|species|my dino/i.test(x.innerText||''))?.click()"); await w(process.env.MODELS ? 6000 : 500); await shot("park-list");
  const cards = () => js("document.querySelectorAll('.specimen-card').length"), open = async (t) => { await js("[...document.querySelectorAll('.specimen-card')].find(x=>x.innerText.toLowerCase().includes('" + t + "'))?.click()"); await w(process.env.MODELS ? 9000 : 2500); return text(); }, back = async () => { await js("[...document.querySelectorAll('button')].find(b=>/Back to list/.test(b.innerText))?.click()"); await w(400); };
  ok("all three listed", await cards() === 3, await cards());
  const tags = await js("[...document.querySelectorAll('.pk-card')].map(x=>[...x.children].map(b=>b.textContent).join('+'))"); ok("tags in the list", JSON.stringify(tags) === '["Prime+Female+7 Mut","Male+1 Mut",""]', JSON.stringify(tags));
  let t = await open("old queen"); await shot("park-full"); say(t.slice(0, 1200));
  for (const x of ["Hemomania", "Extra damage on bleeding", "Osteosclerosis", "Reinforced Tendons", "Wader", "Some New One", "Female", "12h 34m", "20 Dec 2026", "XP \u00d73"]) ok("shows " + x, t.toLowerCase().includes(x.toLowerCase())); ok("no empty slots", !/None\\b/.test(t));
  const fit = "(()=>{const b=[...document.querySelectorAll('button')].find(b=>/Redeem dinosaur/.test(b.innerText)).getBoundingClientRect(),p=document.querySelector('.panel').getBoundingClientRect(),s=document.querySelector('.pk').closest('[class*=overflow-y-auto]');return [b.bottom<=p.bottom&&b.top>p.top,s.scrollWidth<=s.clientWidth,s.scrollHeight,s.clientHeight]})()";
  const f = await js(fit); ok("redeem button in sight, nothing cut off sideways", f[0] && f[1], JSON.stringify(f)); await js("document.querySelector('.pk').closest('[class*=overflow-y-auto]').scrollTop=9999"); await w(300); await shot("park-full-end"); await back();
  t = await open("carnotaurus"); await shot("park-small"); ok("second one: its own data", t.includes("Featherweight") && !t.includes("Hemomania") && /Not eligible/.test(t)); await back();
  t = await open("stegosaurus"); await shot("park-bare"); ok("nothing known: still opens", /c3/i.test(t) && !/undefined|NaN|null|Invalid/.test(t), t.slice(0, 200));
  ok("nothing redeemed", !asked.some((p) => /redeem/.test(p)));
  ok("page errors", !errs.filter((e) => !/fetch failed/.test(e)).length, errs.filter((e) => !/fetch failed/.test(e)).slice(0, 3).join(" / ")); say(bad ? bad + " failed" : "park info: all passed");
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`;
new Function("require", "process", hook); fs.appendFileSync(D + "/out/main/index.js", hook); fs.rmSync("tmp/prof19", { recursive: true, force: true });
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--user-data-dir=" + path.resolve("tmp/prof19")], { env: { ...process.env, CRACKED_HEADLESS: "1", CRACKED_BACKEND_URL: process.env.MODELS || "http://127.0.0.1:1" } });
const k = setTimeout(() => c.kill(), 100e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => { clearTimeout(k); process.exit(0); });
