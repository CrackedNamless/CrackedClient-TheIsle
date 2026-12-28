// How often microphone noise reaches the overlay. Usage: node test-voicebar.mjs [src folder]. Opens on the second screen.
import fs from "node:fs"; import path from "node:path"; import { spawn } from "node:child_process";
const S = process.argv[2] || "src", D = path.resolve("tmp/vbtest"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.cpSync(S + "/out", D + "/out", { recursive: true }); fs.copyFileSync("src/package.json", D + "/package.json"); fs.symlinkSync(path.resolve("src/node_modules"), D + "/node_modules", "junction");
fs.appendFileSync(D + "/out/main/index.js", `
;(async () => { const el = require("electron"), w = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log("T>", ...a);
try { await el.app.whenReady(); await w(4000); let n = 0, last; const wc = overlayWin.webContents, s0 = wc.send.bind(wc); wc.send = (ch, p) => { if (ch === "voice:state") { n++; last = p; } return s0(ch, p); };
  const js = (c) => mainWin.webContents.executeJavaScript(c), run = async (name, tx) => { n = 0; await js("(async()=>{for(let i=0;i<200;i++){window.crackedClient.voice.publish({status:'on',connected:true,alive:true,micMuted:false,deafened:false,transmitting:" + tx + ",micLevel:Math.round(Math.random()*100)/100,incomingLevel:Math.round(Math.random()*100)/100,errorMsg:''});await new Promise(r=>setTimeout(r,10))}})()"); await w(300); say(name, "| sent in ~2-3 s:", n, "| last:", JSON.stringify({ tx: last?.transmitting, mic: last?.micLevel })); };
  await run("silent, room noise", false); await run("talking", true); await run("released", false);
} catch (e) { say("FAIL", e.stack); } process.exit(0); })();`);
fs.rmSync("tmp/prof18", { recursive: true, force: true });
const c = spawn(path.resolve("tmp/el/electron.exe"), [D, "--user-data-dir=" + path.resolve("tmp/prof18")], { env: { ...process.env, CRACKED_HEADLESS: "1" } }); const k = setTimeout(() => c.kill(), 40e3); for (const s of [c.stdout, c.stderr]) s.on("data", (d) => process.stdout.write(d)); c.on("exit", () => { clearTimeout(k); process.exit(0); });
