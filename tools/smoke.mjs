import fs from "node:fs";
const list = await (await fetch("http://127.0.0.1:9335/json")).json();
for (const t of list.filter((x) => x.type === "page")) {
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener("open", r));
  let id = 0; const p = new Map(), errs = [];
  ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); p.get(m.id)?.(m); if (m.method === "Runtime.exceptionThrown") errs.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); if (m.method === "Log.entryAdded" && m.params.entry.level === "error") errs.push(m.params.entry.text + " " + (m.params.entry.url || "")); });
  const send = (method, params = {}) => new Promise((r) => { p.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  await send("Runtime.enable"); await send("Log.enable");
  const ev = async (x) => (await send("Runtime.evaluate", { expression: x, awaitPromise: true, returnByValue: true })).result?.result?.value;
  const shot = async (n) => { const r = await Promise.race([send("Page.captureScreenshot", { format: "png" }), new Promise((r) => setTimeout(r, 8000))]); if (r?.result?.data) fs.writeFileSync(`shots/${n}.png`, Buffer.from(r.result.data, "base64")); else console.log("no shot", n); };
  const page = t.url.split("/").pop(); console.log("##", page, "| title:", await ev("document.title"), "| UA:", await ev("navigator.userAgent"));
  console.log("old api:", await ev("typeof window.dinoden"), "new api:", await ev("typeof window.crackedClient"));
  console.log("gate:", await ev("window.crackedClient.update.gate().then(JSON.stringify)"), "token:", await ev("window.crackedClient.auth.token().then(String)"), "auth:", await ev("window.crackedClient.auth.state().then(JSON.stringify)"));
  if (page.startsWith("index")) {
    console.log("text:", (await ev("document.body.innerText")).replace(/\s+/g, " ").slice(0, 400)); await shot("dashboard");
    for (const [i, n] of (await ev("[...document.querySelectorAll('.nav-item')].map(x=>x.innerText.trim())")).entries()) {
      await ev(`document.querySelectorAll('.nav-item')[${i}].click()`); await new Promise((r) => setTimeout(r, 700));
      console.log("--", n, ":", (await ev("document.querySelector('main').innerText")).replace(/\s+/g, " ").slice(0, 160));
      if (["Overlay", "Hotkeys", "Settings", "Voice"].includes(n)) await shot(n.toLowerCase());
    }
  } else console.log("overlay text:", (await ev("document.body.innerText")).replace(/\s+/g, " ").slice(0, 200));
  console.log("errors:", errs.length ? errs.slice(0, 6).join("\n") : "none"); ws.close();
}
