// Draws the home scene (art/home.webp) from art/scene. Usage: node tools/scene.mjs  (only needed when the drawing changes)
import fs from "node:fs"; import path from "node:path"; import { spawnSync } from "node:child_process";
const D = path.resolve("tmp/scenerun"); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
fs.writeFileSync(D + "/package.json", '{"main":"main.js"}');
fs.writeFileSync(D + "/main.js", `const { app, BrowserWindow } = require("electron"), fs = require("fs"); app.disableHardwareAcceleration();
app.whenReady().then(async () => { const w = new BrowserWindow({ show: false, webPreferences: { webSecurity: false } }); await w.loadFile(${JSON.stringify(path.resolve("art/scene/scene.html"))});
const get = (t, q) => w.webContents.executeJavaScript("new Promise(r=>c.toBlob(async b=>r([...new Uint8Array(await b.arrayBuffer())]),'" + t + "'," + q + "))");
await w.webContents.executeJavaScript("draw()"); fs.writeFileSync(${JSON.stringify(path.resolve("art/home.webp"))}, Buffer.from(await get("image/webp", 0.86))); fs.writeFileSync(${JSON.stringify(path.resolve("tmp/home.png"))}, Buffer.from(await get("image/png", 1))); app.exit(0); }).catch((e) => { console.log(e); app.exit(1); });`);
const r = spawnSync(path.resolve("tmp/el/electron.exe"), [D, "--user-data-dir=" + D + "/prof"], { encoding: "utf8", timeout: 60e3 }); console.log(r.stdout, r.status, fs.statSync("art/home.webp").size);
