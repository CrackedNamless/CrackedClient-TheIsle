// Players online on Yellowtones in the "Server info" widget, from the public status of its site. Usage: node players.mjs <src> (after ytlive.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js", ix: "out/renderer/assets/index-B4mhdEDq.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
rep("main", "const yellowtonesLive = new YellowtonesLive();", `const yellowtonesLive = new YellowtonesLive();
const YT_STATUS_MS = 3e4;
/** Without a new answer for this long the number is no longer shown. */
const YT_STATUS_STALE_MS = 18e4;
/** Players online on Yellowtones: the public status its home page shows. Asked only while playing there. */
class YellowtonesPlayers {
  timer = null;
  /** { players, max } */
  info = null;
  at = 0;
  askedAt = 0;
  asking = false;
  failed = false;
  start() {
    if (!this.timer) this.timer = setInterval(() => void this.tick(), 1e3);
  }
  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }
  set(info) {
    const changed = JSON.stringify(info) !== JSON.stringify(this.info);
    this.info = info;
    if (changed) localPosition.emit("change");
  }
  async tick() {
    const now = Date.now(), o = settings.get().overlay;
    if (this.info && now - this.at > YT_STATUS_STALE_MS) this.set(null);
    const here = gameWindow.state.found && localPosition.inWorld && localPosition.server().kind === "yellowtones" && o.enabled && o.showServer;
    if (!here || this.asking || now - this.askedAt < YT_STATUS_MS) return;
    this.asking = true;
    this.askedAt = now;
    try {
      const r = await fetch(YT_ORIGIN + "/api/status", { cache: "no-store", signal: AbortSignal.timeout(1e4) });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const isle = (await r.json())?.isle;
      if (typeof isle?.players !== "number") throw new Error("no player count");
      if (this.failed || !this.at) console.log("[Yellowtones] player count ready");
      this.failed = false;
      this.at = Date.now();
      this.set({ players: isle.players, max: typeof isle.max === "number" && isle.max > 0 ? isle.max : 0 });
    } catch (e) {
      if (!this.failed) console.warn("[Yellowtones] player count:", e.message);
      this.failed = true;
    } finally {
      this.asking = false;
    }
  }
}
const yellowtonesPlayers = new YellowtonesPlayers();`);
rep("main", "  const server = localPosition.server();\n  return local ?", `  const server = localPosition.server();
  if (server.kind === "yellowtones" && localPosition.inWorld && yellowtonesPlayers.info) Object.assign(server, yellowtonesPlayers.info);
  return local ?`);
rep("main", "    yellowtonesLive.start();\n", "    yellowtonesLive.start();\n    yellowtonesPlayers.start();\n");
rep("main", "    yellowtonesLive.stop();\n", "    yellowtonesLive.stop();\n    yellowtonesPlayers.stop();\n");
/* widget: the server's places, and no staff where it is not known */
rep("ov", "const showServer = computed(() => st.s.overlay.showServer && (live.self.online || edit.value && live.self.server?.den));", `const onYellowtones = computed(() => !live.self.online && live.self.server?.kind === "yellowtones");
    const showServer = computed(() => st.s.overlay.showServer && (live.self.online || onYellowtones.value && live.self.server.players != null || edit.value && (live.self.server?.den || onYellowtones.value)));
    const serverInfo = computed(() => onYellowtones.value ? { name: live.self.server.name, players: live.self.server.players ?? "\\u2013", max: live.self.server.max, staff: null } : live.server);`);
rep("ov", `                  server: unref(live).server
                }, null, 8, ["server"])`, `                  server: serverInfo.value
                }, null, 8, ["server"])`);
rep("ov", `toDisplayString(__props.server.players ?? 0), 1),
          _cache2[0]`, `toDisplayString(__props.server.players ?? 0) + toDisplayString(__props.server.max ? " / " + __props.server.max : ""), 1),
          _cache2[0]`);
rep("ov", `        createBaseVNode("span", {
          class: normalizeClass(["stat", (__props.server.staff ?? 0) > 0`, `        __props.server.staff === null ? createCommentVNode("", true) : (openBlock(), createElementBlock("span", {
          key: 0,
          class: normalizeClass(["stat", (__props.server.staff ?? 0) > 0`);
rep("ov", `createBaseVNode("span", { class: "lbl" }, "staff", -1))
        ], 2)`, `createBaseVNode("span", { class: "lbl" }, "staff", -1))
        ], 2))`);
rep("ix", `          unref(live).self.server?.den ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showServer",`, `          unref(live).self.server?.den || unref(live).self.server?.kind === "yellowtones" ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showServer",`);
rep("ix", `            hint: "Players online and staff online on your current server."
          }, null, 8, ["modelValue"])`, `            hint: unref(live).self.server?.den ? "Players online and staff online on your current server." : "Players online on your current server."
          }, null, 8, ["modelValue", "hint"])`);
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("players ok");
