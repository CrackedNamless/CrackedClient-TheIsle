import fs from "node:fs";
const [, , out, w = "1920", h = "1080", script = ""] = process.argv;
const t = await (await fetch(`http://127.0.0.1:9444/json/new?about:blank`, { method: "PUT" })).json();
const ws = new WebSocket(t.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pending = new Map(); const errs = [];
ws.addEventListener("message", (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") errs.push("EXC " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(m.params.type)) errs.push(m.params.type + ": " + m.params.args.map((a) => a.value ?? a.description).join(" ").slice(0, 300)); });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (e) => (await send("Runtime.evaluate", { expression: e, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send("Runtime.enable"); await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: +w, height: +h, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: `http://127.0.0.1:8765/${process.env.PG||'overlay.html'}` });
await new Promise((r) => setTimeout(r, 6000));
if (script) { console.log("script:", await ev(script)); await new Promise((r) => setTimeout(r, 2500)); }
console.log(await ev(`JSON.stringify({page: !!document.querySelector('.ddm-map-page'), cats: document.querySelectorAll('.ddm-map-cat').length, canv: [...document.querySelectorAll('.ddm-canvas')].map(c=>c.width+'x'+c.height)})`));
const shot = await send("Page.captureScreenshot", { format: "png" });
fs.writeFileSync(out, Buffer.from(shot.result.data, "base64"));
console.log(errs.length ? errs.slice(0, 12).join("\n") : "nessun errore");
await fetch(`http://127.0.0.1:9444/json/close/${t.id}`);
ws.close();
