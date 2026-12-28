// The Dino Den connections come back by themselves after the server refuses or closes them; the rain is found and joined even then; the client's log is kept in a file. Usage: node denkeep.mjs <src> (after tpkeys.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", ix: "out/renderer/assets/index-B4mhdEDq.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
/* socket.io gives up for good when the server itself refuses or closes a connection (for example while it restarts) */
rep("main", "class LiveFeed extends", `const DEN_REVIVE_MS = 1e4;
/** Opens again a connection that socket.io has given up. */
function keepAlive(owner, s, name) {
  const again = (why) => {
    if (s.active || owner.socket !== s || owner.reviving) return;
    console.warn(\`[Access] \${name} connection closed by the server (\${why}), trying again\`);
    owner.reviving = setTimeout(() => {
      owner.reviving = null;
      if (owner.socket === s && !s.connected && !s.active && !owner.replaced) s.connect();
    }, DEN_REVIVE_MS);
  };
  s.on("connect", () => console.log(\`[Access] \${name} connected\`));
  s.on("disconnect", (reason) => {
    console.warn(\`[Access] \${name} disconnected: \${reason}\`);
    again(reason);
  });
  s.on("connect_error", (err) => again(err.message));
}
class LiveFeed extends`);
rep("main", `    s.on("connect", () => this.setConnection("connected"));`, `    this.replaced = false;
    keepAlive(this, s, "live");
    s.on("connect", () => this.setConnection("connected"));`);
rep("main", `        this.setConnection("unauthorized");
        s.disconnect();
        auth.sessionInvalid();
`, `        this.setConnection("connecting");
        // Asked again over the normal API: only a real 401 signs out, not a server that is starting.
        auth.apiFetch("/client/me").catch(() => {
        });
`);
rep("main", `    s.on("client:kicked", () => {
`, `    s.on("client:kicked", () => {
      this.replaced = true;
`);
rep("main", `    s.on("connect", () => {
      this.chat.connected = true;`, `    keepAlive(this, s, "site");
    s.on("connect", () => {
      this.chat.connected = true;`);
rep("main", `    s.on("connect_error", (err) => {
      if (err.message === "unauthorized") s.disconnect();
    });
`, "");
rep("main", "      this.socket.removeAllListeners();\n", "      clearTimeout(this.reviving);\n      this.reviving = null;\n      this.socket.removeAllListeners();\n", 2);
/* rain */
rep("main", "const RAIN_COUNT_MS = 5e3;", `const RAIN_COUNT_MS = 5e3;
/** Asked now and then also while the server announces the rains. */
const RAIN_CHECK_MS = 6e4;
const RAIN_RETRY_MS = 3e3;
const RAIN_TRIES = 6;`);
rep("main", "    const every = this.pushed ? Infinity : this.isOpen()", "    const every = this.pushed && siteSocket.socket?.connected ? RAIN_CHECK_MS : this.isOpen()");
rep("main", "  /** Once per rain, only while in game on this server; if it fails the key still works. */", "  /** Only while in game on this server; again only when the server did not answer. If it fails the key still works. */");
rep("main", "|| this.autoId === this.rain.id) return;\n    this.autoId = this.rain.id;\n", `|| this.claiming) return;
    if (this.autoId !== this.rain.id) this.autoTries = 0;
    else if (!this.unanswered || this.autoTries >= RAIN_TRIES || Date.now() - this.triedAt < RAIN_RETRY_MS) return;
    this.autoId = this.rain.id;
    this.autoTries++;
`);
rep("main", "    const id = this.rain.id;\n    this.claiming = true;\n", "    const id = this.rain.id;\n    this.claiming = true;\n    this.unanswered = false;\n");
rep("main", '        console.warn("[Rain] not joined:", res.status);\n', '        console.warn("[Rain] not joined:", res.status, b?.error || "");\n        this.unanswered = res.status >= 500;\n');
rep("main", `      error = "Could not reach the server. Try again.";
    }
    this.claiming = false;`, `      error = "Could not reach the server. Try again.";
      this.unanswered = true;
      console.warn("[Rain] not joined: no answer");
    }
    this.triedAt = Date.now();
    this.claiming = false;`);
rep("main", "  autoId = null;\n", "  autoId = null;\n  autoTries = 0;\n  triedAt = 0;\n  /** The last try failed because of the server, not because it said no. */\n  unanswered = false;\n");
/* voice */
rep("ix", "    socket.on(\"connect\", () => {\n      status.value = status.value === \"dead\" ? \"dead\" : \"online\";", `    const own = socket, again = () => {
      if (own.active || own !== socket) return;
      setTimeout(() => {
        if (own === socket && !own.connected && !own.active) own.connect();
      }, 1e4);
    };
    socket.on("connect", () => {
      status.value = status.value === "dead" ? "dead" : "online";`);
rep("ix", "      if (status.value === \"online\") status.value = \"connecting\";\n", "      if (status.value === \"online\") status.value = \"connecting\";\n      again();\n");
rep("ix", "      errorMsg.value = err.message;\n    });\n    socket.on(\"voice:ready\"", "      errorMsg.value = err.message;\n      again();\n    });\n    socket.on(\"voice:ready\"");
/* log file: the client that starts with Windows has no window to print to */
rep("main", "async function main() {\n", `function keepLog() {
  if (process.env.CRACKED_HEADLESS && !process.env.CRACKED_LOG) return;
  const file = path.join(electron.app.getPath("userData"), "client.log");
  let size = 0, last = "", repeated = 0;
  try {
    if (fs.existsSync(file)) fs.renameSync(file, file.replace(".log", ".previous.log"));
  } catch {
  }
  for (const level of ["log", "warn", "error"]) {
    const print = console[level].bind(console);
    console[level] = (...a) => {
      print(...a);
      try {
        const text = a.map((x) => x instanceof Error ? x.message : typeof x === "string" ? x : JSON.stringify(x)).join(" ").split("\\n")[0].slice(0, 400);
        if (text === last && ++repeated > 3 || size > 5e6) return;
        if (text !== last) repeated = 0;
        last = text;
        const line = (/* @__PURE__ */ new Date()).toLocaleString("sv") + " " + text + "\\n";
        size += line.length;
        fs.appendFileSync(file, line);
      } catch {
      }
    };
  }
}
async function main() {
  keepLog();
`);
for (const k in T) fs.writeFileSync(path.join(S, F[k]), T[k]);
console.log("den connections ok");
