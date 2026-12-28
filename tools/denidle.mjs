// Each server has its own connection: the one of another server is closed (voice and microphone too), the sign-in is kept, and it is opened again in the menus and on its server. Usage: node denidle.mjs <src> (after ytping.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", ix: "out/renderer/assets/index-B4mhdEDq.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
/* connections to The Dino Den */
rep("main", "function wireEvents() {\n", `/** Connected to The Dino Den there and in the menus (that is how joining it is noticed), closed while the player is on another server. */
function denLink() {
  const elsewhere = !!localPosition.elsewhere;
  const want = updater.gate.den.ok && auth.getState().status === "signed-in" && !elsewhere;
  if (want === !!live.socket) return;
  if (want) {
    live.connect();
    siteSocket.connect();
  } else {
    live.disconnect();
    siteSocket.disconnect();
  }
  if (auth.getState().status === "signed-in") console.log("[Access] The Dino Den " + (want ? "connecting" : elsewhere ? "paused: playing on another server" : "disconnected"));
}
function wireEvents() {
`);
rep("main", `    if (state.status === "signed-in" && updater.gate.den.ok) {
      live.connect();
      siteSocket.connect();
    } else {
      live.disconnect();
      siteSocket.disconnect();
    }
    localPosition.supervise();`, `    live.disconnect();
    siteSocket.disconnect();
    denLink();
    localPosition.supervise();`);
rep("main", `    if (g.den.ok) {
      if (auth.getState().status === "signed-in") {
        live.connect();
        siteSocket.connect();
      }
    } else {
      live.disconnect();
      siteSocket.disconnect();
    }
`, "    denLink();\n");
rep("main", '  localPosition.on("change", () => sendAll("live:self", selfPayload()));', '  localPosition.on("change", () => sendAll("live:self", selfPayload()));\n  localPosition.on("server", denLink);');
rep("main", '    console.log(`[Server] ${s.kind}${s.name ? ` (${s.name})` : ""}`);\n    this.emit("change");', '    console.log(`[Server] ${s.kind}${s.name ? ` (${s.name})` : ""}`);\n    this.emit("change");');
/* which server the player is really on, since joining it */
rep("main", "const WORLD_FORGET_MS = 3e4;", "const WORLD_FORGET_MS = 3e4;\n/** In a server for this long before the connection of another one is closed: its own server speaks up earlier. */\nconst ELSEWHERE_LIVE_MS = 15e3;\nconst ELSEWHERE_OTHER_MS = 12e4;");
rep("main", "  lastLook = 0;\n  leftAt = 0;\n", "  lastLook = 0;\n  leftAt = 0;\n  /** \"yellowtones\" or \"other\" once it is sure that the player is not on The Dino Den; \"\" otherwise. */\n  elsewhere = \"\";\n  worldAt = 0;\n  nameAt = 0;\n  linkedAt = 0;\n  denAt = 0;\n  denSession = false;\n");
rep("main", "    this.leftAt = on ? 0 : Date.now();\n", "    this.leftAt = on ? 0 : Date.now();\n    this.worldAt = on ? Date.now() : 0;\n    // Back within seconds: The Dino Den only lost sight of us for a moment.\n    this.denSession = on && Date.now() - this.denAt < 15e3;\n");
rep("main", "      if (p.name) this.serverName = p.name;", "      if (p.name) {\n        this.serverName = p.name;\n        this.nameAt = Date.now();\n      }");
rep("main", "  present() {\n    return live.self.online || this.inWorld;\n  }", `  present() {
    return live.self.online || this.inWorld;
  }
  /** Kept until the player leaves the server. */
  findElsewhere() {
    const now = Date.now();
    if (live.self.online) this.denAt = now;
    this.linkedAt = live.connection === "connected" ? this.linkedAt || now : 0;
    if (!this.inWorld || live.self.online) return "";
    const named = this.nameAt > this.worldAt ? this.serverName : "", since = now - this.worldAt;
    if (/dino\\s*den|\\bTDD\\b/i.test(named)) return "";
    // Screen reader off or stopped: the menus are not noticed, only fresh live data counts.
    const blind = !this.reader && now - this.lastLook > 3e4;
    if (blind && now - this.liveAt > LOCAL_LIVE_STALE_MS) return "";
    if (since >= ELSEWHERE_LIVE_MS && (this.liveAt > this.worldAt || /yellow\\s*tones/i.test(named))) return "yellowtones";
    if (this.denSession || blind) return "";
    if (this.elsewhere) return this.elsewhere;
    // Another server by name, or The Dino Den was asked all this time and does not have us.
    if (since >= ELSEWHERE_OTHER_MS && (named || this.linkedAt && now - this.linkedAt >= ELSEWHERE_OTHER_MS)) return "other";
    return "";
  }`);
rep("main", "    const s = this.server(), key = JSON.stringify(s);\n    if (key === this.lastServer) return;", "    const was = this.elsewhere;\n    this.elsewhere = this.findElsewhere();\n    if (was !== this.elsewhere) this.emit(\"server\");\n    const s = this.server(), key = JSON.stringify(s);\n    if (key === this.lastServer) return;");
rep("main", "    if (name || (this.stats || this.fix) && live.connection === \"connected\") return", "    if (name || this.elsewhere === \"other\" || (this.stats || this.fix) && live.connection === \"connected\") return");
/* Yellowtones page: closed on The Dino Den and on other servers */
rep("main", "const YT_RETRY_MS = 6e4;", "const YT_RETRY_MS = 6e4;\n/** On another server whose name is not known: look again this rarely. */\nconst YT_RECHECK_MS = 3e5;");
rep("main", "    const needed = gameWindow.state.found && !live.self.online && settings.get().overlay.enabled;", "    const sv = localPosition.server(), needed = gameWindow.state.found && !live.self.online && !sv.den && !(localPosition.elsewhere === \"other\" && sv.name) && settings.get().overlay.enabled;");
rep("main", "    const sv = localPosition.server(), maybeHere = inWorld && now", "    const other = localPosition.elsewhere === \"other\", maybeHere = !other && inWorld && now");
rep("main", "      this.retryAt = now + YT_RETRY_MS;\n      this.close();\n    }", "      this.retryAt = now + (other ? YT_RECHECK_MS : YT_RETRY_MS);\n      this.close();\n    }");
/* voice: only on The Dino Den */
rep("ix", '  async function connect(opts) {\n    if (status.value === "connecting"', '  let attempts = 0, running = 0;\n  async function connect(opts) {\n    if (status.value === "connecting"');
rep("ix", `    status.value = "connecting";
    if (!micReady.value) await initMic();
    if (!micReady.value) return;`, `    status.value = "connecting";
    const mine = running = ++attempts;
    if (!micReady.value) await initMic();
    if (mine !== running) {
      // Switched off while the microphone was starting: release it.
      if (!running) disconnect();
      return;
    }
    if (!micReady.value) return;`);
rep("ix", "  function disconnect(keepStatus = false) {\n", "  function disconnect(keepStatus = false) {\n    running = 0;\n");
rep("ix", `      if (kind !== "unknown" && voice.status.value !== "idle") voice.disconnect();
    }, { immediate: true });`, `    }, { immediate: true });
    const onDen = computed(() => live.self.server?.kind === "den");
    let offTimer = null;
    watch([() => live.self.server?.kind, voice.status], ([kind, status]) => {
      if (kind === "unknown" && status !== "idle") {
        // Could be a short loss of the connection: wait a moment.
        if (!offTimer) offTimer = setTimeout(() => {
          offTimer = null;
          if (!onDen.value) voice.disconnect();
        }, 2e4);
        return;
      }
      clearTimeout(offTimer);
      offTimer = null;
      if (kind && kind !== "den" && status !== "idle") voice.disconnect();
    }, { immediate: true });`);
rep("ix", "      if (!token) return;\n      await voice.connect({ backendUrl: st.s.backendUrl, token });", "      if (!token || !onDen.value) return;\n      await voice.connect({ backendUrl: st.s.backendUrl, token });");
/* "Sign out" is not a way to stop the voice on another server */
rep("ix", `          ])) : user.value ? (openBlock(), createElementBlock("button", {
            key: 2,`, `          ])) : user.value && (unref(live).self.server?.kind === "yellowtones" || unref(live).self.server?.kind === "other") ? (openBlock(), createElementBlock("div", {
            key: 3,
            class: "text-xs text-white/40"
          }, "The Dino Den is off while you play here. Your sign-in is kept.")) : user.value ? (openBlock(), createElementBlock("button", {
            key: 2,`);
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("denidle ok");
