// Installer with a local server: window (second screen, pictures in shots/), files, start of what it installed, damaged download, uninstall that leaves other files alone. No icons and no registry.
import fs from "node:fs"; import path from "node:path"; import http from "node:http"; import { spawn, execFileSync } from "node:child_process";
const W = path.resolve("tmp/insttest"), say = (...a) => console.log("T>", ...a); fs.rmSync(W, { recursive: true, force: true }); fs.mkdirSync(W, { recursive: true });
const setup = path.join(W, "Setup.exe"); execFileSync(process.execPath, ["tools/installer.mjs", setup], { stdio: "inherit" });
let damaged = false; const asked = [];
const srv = http.createServer((q, r) => { asked.push(q.url); const f = path.join("dist", path.basename(q.url)); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } if (damaged && f.endsWith(".zip")) return r.end("not a zip"); const s = fs.createReadStream(f, { highWaterMark: 1 << 20 }); r.writeHead(200, { "content-length": fs.statSync(f).size }); s.on("data", () => { s.pause(); setTimeout(() => s.resume(), 12); }); s.pipe(r); }).listen(0, "127.0.0.1");
await new Promise((r) => srv.on("listening", r)); const feed = `--feed=http://127.0.0.1:${srv.address().port}/latest.json`;
const run = (exe, ...a) => new Promise((r) => { const t = Date.now(), p = spawn(exe, a, { stdio: "ignore", windowsVerbatimArguments: true }), k = setTimeout(() => p.kill(), 150e3); p.on("exit", (c) => { clearTimeout(k); r(`exit ${c} in ${((Date.now() - t) / 1000).toFixed(1)} s`); }); });
const dir = path.join(W, "Qui, è"), sub = path.join(dir, "CrackedClient-TheIsle"); fs.mkdirSync(dir); fs.writeFileSync(path.join(dir, "mine.txt"), "x");
say("window:", await run(setup, feed, `--shots="${path.resolve("shots")}"`, `--dir="${dir}"`)); say("folder with other files gets a subfolder:", fs.existsSync(path.join(sub, "CrackedClient-TheIsle.exe")), fs.readdirSync(sub).length, "entries,", fs.existsSync(path.join(sub, "Uninstall.exe")));
say("same program:", fs.readFileSync(path.join(sub, "resources/app.asar")).equals(fs.readFileSync("stage/resources/app.asar")));
const p = spawn(path.join(sub, "CrackedClient-TheIsle.exe"), ["--user-data-dir=" + path.join(W, "prof")], { stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, CRACKED_HEADLESS: "1", CRACKED_LOG: "1" } }); let out = ""; for (const s of [p.stdout, p.stderr]) s.on("data", (d) => out += d); await new Promise((r) => setTimeout(r, 9000)); say("installed client starts:", p.exitCode === null, "uncaught", /Uncaught|Cannot find/.test(out));
say("again over it, client open:", await run(setup, feed, "--quiet", `--dir="${sub}"`), "closed", p.exitCode !== null || p.signalCode !== null);
damaged = true; say("damaged download:", await run(setup, feed, "--quiet", `--dir="${path.join(W, "bad")}"`), "nothing installed", !fs.existsSync(path.join(W, "bad/CrackedClient-TheIsle.exe")));
fs.writeFileSync(path.join(sub, "note.txt"), "x"); fs.copyFileSync(path.join(sub, "Uninstall.exe"), path.join(W, "rm.exe"));
say("uninstall:", await run(path.join(W, "rm.exe"), "--uninstall", feed, `--shots="${path.resolve("shots")}"`, `--dir="${sub}"`), "left", fs.existsSync(sub) ? fs.readdirSync(sub).join() : "nothing", "|", fs.readdirSync(dir).join());
srv.close(); process.exit(0);
