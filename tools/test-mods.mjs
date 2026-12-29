// Starts the packed client on its own profile and changes the mods folder while it runs. Usage: node tools/test-mods.mjs   (after packaging into stage)
import fs from "node:fs"; import path from "node:path"; import { spawn, execFileSync } from "node:child_process";
process.chdir(path.join(path.dirname(path.resolve(process.argv[1])), ".."));
let bad = 0; const ok = (c, m) => { console.log(c ? "PASS" : "FAIL", m); if (!c) bad++; }, wait = (ms) => new Promise((r) => setTimeout(r, ms));
const src = fs.readFileSync("src/out/main/index.js", "utf8"), a = src.indexOf("const MOD_MAX"), b = src.indexOf("const PRELOAD =", a), CODE = src.includes("\nconst MOD_CODE = true;\n");
console.log("scripts of mods:", CODE ? "on (local build)" : "off (published build)");
const lib = new Function("path", "fs", "process", "electron", "console", src.slice(a, b) + "return mods;")(path, fs, process, {}, { log() {} });
for (const [css, no] of [["a{color:red}", 0], ["a{background:url(data:image/png;base64,AA)}", 0], ["a{background:url( 'data:x' )}", 0], ['a::after{content:"\\201C"}', 0], ["@import 'x.css';", 1], ["a{background:url(https://x.y/z)}", 1], ["a{background:url( \"//x.y\")}", 1], ["a{background:\\75rl(https://x.y)}", 1], ["a{background:u/**/rl(https://x.y)}", 1], ["@\\69mport 'x';", 1], ['a{background:image-set("https://x.y" 1x)}', 1]]) ok(!!lib.refuse(css) === !!no, (no ? "refused: " : "allowed: ") + css);
const M = "stage/mods", PROF = path.resolve("tmp/modprof"), PORT = 9341; if (fs.existsSync(M)) fs.rmdirSync(M); // only when empty
const put = (n, f, c) => { fs.mkdirSync(path.join(M, n), { recursive: true }); fs.writeFileSync(path.join(M, n, f), c); }, drop = (n) => fs.rmSync(path.join(M, n), { recursive: true });
fs.rmSync(PROF, { recursive: true, force: true });
// Only the copies started here: they are the ones with this profile.
const mine = () => execFileSync("powershell", ["-NoProfile", "-Command", "Get-CimInstance Win32_Process -Filter \"Name='CrackedClient-TheIsle.exe'\" | Where-Object { $_.CommandLine -like '*\\tmp\\modprof*' -and $_.CommandLine -notlike '*--type=*' } | ForEach-Object { $_.ProcessId }"], { encoding: "utf8" }).split(/\s+/).filter(Boolean);
const ask = async (page, expression) => {
  try {
    const t = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((x) => x.type === "page" && x.url.endsWith(page + ".html")); if (!t) return null;
    const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r, n) => { ws.addEventListener("open", r); ws.addEventListener("error", n); });
    const v = await new Promise((r) => { ws.addEventListener("message", (e) => r(JSON.parse(e.data).result?.result?.value)); ws.send(JSON.stringify({ id: 1, method: "Runtime.evaluate", params: { returnByValue: true, expression } })); }); ws.close(); return v;
  } catch { return null; }
};
const marks = (page) => ask(page, '(() => { const s = getComputedStyle(document.body); return ["broken","good","over","off","net"].map((k) => [k, s.getPropertyValue("--m-" + k).trim()]).filter((x) => x[1]).map((x) => x.join("=")).join() + "|" + (window.tidy ?? "") + "|" + (window.messy ?? "") })()');
const until = async (page, want, ms = 9000) => { const t0 = Date.now(); let v; do { v = await marks(page); if (v === want) return ok(true, `${page}: ${v} (after ${Date.now() - t0} ms)`); await wait(200); } while (Date.now() - t0 < ms); ok(false, `${page}: ${v}, expected ${want}`); };
const c = spawn(path.resolve("stage/CrackedClient-TheIsle.exe"), ["--user-data-dir=" + PROF, "--remote-debugging-port=" + PORT], { env: { ...process.env, CRACKED_HEADLESS: "1", CRACKED_LOG: "1" }, stdio: "ignore" });
try {
  await wait(8000); await until("index", "||"); const first = mine(); ok(first.length === 1, "one client running"); ok(fs.existsSync(M) && !fs.readdirSync(M).length, "empty mods folder made");
  put("b-good", "app.css", "body { --m-good: 1 }"); put("b-good", "overlay.css", "body { --m-over: 1 }"); await until("index", "good=1||"); await until("overlay", "over=1||");
  put("b-good", "app.css", "body { --m-good: 22 }"); await until("index", "good=22||");
  put("a-broken", "app.css", "body { --m-broken: 1; "); put("_off", "app.css", "body { --m-off: 1 }"); put("net", "app.css", "body { --m-net: 1; background: url(https://example.invalid/x) }"); await until("index", "broken=1,good=22||");
  drop("a-broken"); fs.renameSync(M + "/b-good", M + "/_b-good"); await until("index", "||"); await until("overlay", "||");
  put("tidy", "app.js", "window.tidy = 'on'; mod.onStop(() => { window.tidy = 'gone'; });");
  if (CODE) {
    await until("index", "|on|"); put("tidy", "app.js", "window.tidy = 'on2'; mod.onStop(() => { window.tidy = 'gone'; });"); await until("index", "|on2|"); drop("tidy"); await until("index", "|gone|");
    put("typo", "app.js", "window.messy = 'x'; ((("); put("throws", "app.js", "throw new Error('oops')"); await wait(5000); ok(await marks("index") === "|gone|", "mistakes in scripts do no harm"); drop("typo"); 
    ok(mine().join() === first.join(), "no restart up to here"); drop("throws"); await wait(9000); await until("index", "||", 20000); ok(mine().length === 1 && mine()[0] !== first[0], "a script without a stop: restarted once");
    const second = mine(); put("messy", "app.js", "window.messy = 'on';"); await until("index", "||on"); ok(mine().join() === second.join(), "new script without a restart"); drop("messy"); await wait(9000); await until("index", "||", 20000); const third = mine(); ok(third.length === 1 && third[0] !== second[0], "script removed: restarted once"); await wait(9000); ok(mine().join() === third.join(), "no restart after that");
  } else { await wait(6000); ok(await marks("index") === "||", "script not run"); ok(mine().join() === first.join(), "no restart"); }
  for (const f of ["client.previous.log", "client.log"]) if (fs.existsSync(path.join(PROF, f))) console.log("== " + f + "\n" + fs.readFileSync(path.join(PROF, f), "utf8").split("\n").filter((l) => /\[Mods\]|rror/.test(l) && !/Not signed in/.test(l)).join("\n"));
} finally {
  for (const p of mine()) try { execFileSync("taskkill", ["/PID", p, "/T", "/F"], { stdio: "ignore" }); } catch {}
  await wait(1500); fs.rmSync(M, { recursive: true, force: true });
}
console.log(bad ? bad + " FAILED" : "ALL PASS"); process.exit(bad ? 1 : 0);
