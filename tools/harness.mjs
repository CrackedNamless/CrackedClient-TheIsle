// Local test harness: serves the extracted overlay renderer with a stubbed window.crackedClient preload,
// so the full map can be rendered and screenshotted in a normal browser without touching the game.
// Usage: node harness.mjs <rendererDir> <port>
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const [, , dir, port = "8765"] = process.argv;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".png": "image/png", ".json": "application/json", ".woff2": "font/woff2" };
const stub = `<script>
(() => {
  const listeners = {};
  const on = (k) => (cb) => { (listeners[k] ||= []).push(cb); return () => {}; };
  const emit = (k, v) => (listeners[k] || []).forEach((cb) => cb(v));
  window.__emit = emit;
  const self = { online: true, steamId: "1", name: "Tester", dinoClass: "BP_Pachycephalosaurus_C", serverName: "DinoDen #1", position: { x: 40800, y: -283600, z: 32300 }, yaw: 35, health: 0.8, stamina: 0.6, hunger: 0.7, thirst: 0.5, growth: 1 };
  window.__self = self;
  const allies = { allies: [{ steamId: "2", name: "ClanMate", position: { x: 60000, y: -250000, z: 0 }, yaw: 120 }], group: [{ steamId: "3", name: "GroupBuddy", position: { x: 20000, y: -300000, z: 0 }, yaw: 270 }], groupId: 1, clan: { tag: "TDD", color: "#c48b58" } };
  let settings = null;
  const api = {
    overlay: { runtime: async () => ({ mode: "map", editMode: false, visible: true, game: { found: true, foreground: true, bounds: { x: 0, y: 0, width: innerWidth, height: innerHeight } } }), onRuntime: on("rt"), setMode: async () => {}, setEditMode: async () => {}, savePlacement: async () => {} },
    live: { snapshot: async () => ({ connection: "connected", self, allies, server: { online: true, players: 3031, staff: 2, name: "DinoDen #1" } }), onSelf: on("self"), onAllies: on("allies"), onServer: on("server"), onConnection: on("conn") },
    settings: { get: async () => { while (!settings) await new Promise((r) => setTimeout(r, 20)); return settings; }, set: async (s) => { settings = s; emit("settings", s); return s; }, onChange: on("settings") },
    quests: { list: async () => ({ quests: [{ cycleType: "daily", template: { name: "Visit the Delta", objectives: [{ type: "visit_zone", zone: "delta" }] } }], zones: [{ key: "delta", name: "Delta Quest", centerX: 177000, centerY: 33000, radius: 40000 }] }), achievements: async () => ({ achievements: [] }), claim: async () => ({}), onEvent: on("q") },
    auth: { state: async () => ({ status: "signed-in", user: { username: "Tester" } }), onChange: on("auth") },
    siteFetch: async (p) => { const r = await fetch("https://api.dinoden.gg/uploads/static" + p); return new Uint8Array(await r.arrayBuffer()); },
    hotkeys: { setTyping: () => {} },
    voice: { snapshot: async () => ({ status: "idle" }), onState: on("voice") },
    profile: { get: async () => ({ patreon: { active: false }, badges: [] }), onChange: on("profile") }
  };
  const deep = (obj) => new Proxy(obj, { get: (t, k) => (k in t ? (typeof t[k] === "object" && t[k] && !Array.isArray(t[k]) && !(t[k] instanceof Function) ? deep(t[k]) : t[k]) : (typeof k === "string" && k.startsWith("on") ? on(k) : deep(Object.assign(async () => ({}), {})))) });
  window.__setSettings = (s) => { settings = s; };
  window.crackedClient = deep(api);
})();
</script>`;
http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  let p = path.join(dir, decodeURIComponent(url.pathname));
  if (url.pathname === "/" || url.pathname === "/overlay.html") p = path.join(dir, "overlay.html");
  fs.readFile(p, (err, data) => {
    if (err) { res.writeHead(404); res.end(); return; }
    let body = data;
    if (p.endsWith("index.html")) { const q = url.searchParams.get("in"); body = data.toString().replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, "").replace("<head>", `<head>${stub}<script>(()=>{const o=window.crackedClient;window.crackedClient=new Proxy(o,{get:(t,k)=>k==="auth"?{state:async()=>(${q ? `{status:"signed-in",user:{id:1,username:"Tester"}}` : `{status:"signed-out"}`}),onChange:()=>{},token:async()=>null}:k==="update"?{state:async()=>({status:"disabled",reason:"This client does not update itself."}),gate:async()=>({ok:true,reason:"ok",den:{ok:true,message:""}}),onChange:()=>{},onGate:()=>{}}:k==="app"?{info:async()=>({version:"1.0.0",packaged:true}),isMaximized:async()=>false,onMaximized:()=>{}}:t[k]})})();</script><script type="module">import("./assets/SocialHub-Bs_qHbVL.js").then(m=>{const d=Object.values(m).find(v=>v&&v.backendUrl&&v.overlay);window.__setSettings(JSON.parse(JSON.stringify(d)));});</script>`); }
    if (p.endsWith("overlay.html")) {
      body = data.toString().replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, "")
        .replace("<head>", `<head>${stub}<script type="module">import("./assets/SocialHub-Bs_qHbVL.js").then(m=>{const d=Object.values(m).find(v=>v&&v.backendUrl&&v.overlay);window.__setSettings(JSON.parse(JSON.stringify(d)));});</script>`);
    }
    res.writeHead(200, { "Content-Type": types[path.extname(p)] || "application/octet-stream" });
    res.end(body);
  });
}).listen(Number(port), "127.0.0.1", () => console.log("harness on", port));
