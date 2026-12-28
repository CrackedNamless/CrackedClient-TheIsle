// Empty overlay in the game's main menu and server list. Usage: node menu.mjs <src> (after servers.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", idx: "out/renderer/assets/index-B4mhdEDq.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
rep("main", 'const YT_NAME = "Yellowtones Survival";', 'const YT_NAME = "Yellowtones Survival";\n// Focused game without its own stat icons for this long = menu, server list or loading screen.\nconst WORLD_GONE_MS = 5e3;\nconst WORLD_FORGET_MS = 3e4;');
rep("main", "  lastServer = \"\";\n", `  lastServer = "";
  /** True while the player is inside a server (own dinosaur on screen), false in the game's menus. */
  inWorld = false;
  goneSince = 0;
  lastLook = 0;
  leftAt = 0;
  setWorld(on) {
    this.goneSince = 0;
    if (on === this.inWorld) return;
    this.inWorld = on;
    this.leftAt = on ? 0 : Date.now();
    console.log(\`[Game] \${on ? "in a server" : "in the menus"}\`);
    this.emit("change");
  }
  /** One look at the focused game: \`seen\` = its stat icons or the Status Report are visible. */
  look(seen) {
    const now = Date.now(), gap = now - this.lastLook > 2500;
    this.lastLook = now;
    if (seen) return this.setWorld(true);
    if (!this.inWorld) return;
    // After a pause (game not focused) start counting again.
    if (!this.goneSince || gap) this.goneSince = now;
    else if (now - this.goneSince >= WORLD_GONE_MS) this.setWorld(false);
  }
  present() {
    return live.self.online || this.inWorld;
  }
`);
rep("main", "  checkServer() {\n", `  checkServer() {
    if (live.self.online || !gameWindow.state.found) this.setWorld(false);
    // Without the screen reader there is no way to tell: behave as if in a server.
    else if (!this.reader && this.failures >= READER_MAX_FAILURES) this.setWorld(true);
    if (!this.inWorld && this.leftAt && Date.now() - this.leftAt >= WORLD_FORGET_MS) {
      this.leftAt = 0;
      this.serverName = "";
      this.clear();
    }
`);
rep("main", "if (!this.fix && !this.stats) return null;", "if (!this.inWorld || !this.fix && !this.stats) return null;");
rep("main", 'if (!gameWindow.state.found) return { kind: "none", name: "", den: signedIn };', 'if (!gameWindow.state.found || !this.inWorld && !name && !this.liveAt) return { kind: "none", name: "", den: signedIn };');
rep("main", "    this.liveAt = Date.now();\n    this.wasTracking = true;", `    // Moving = in the server, even with the game's HUD hidden. The menus never move the dinosaur.
    const old = this.lastXY;
    this.lastXY = { x, y };
    if (old && Math.hypot(x - old.x, y - old.y) > 50) this.setWorld(true);
    if (!this.inWorld) return true;
    this.liveAt = Date.now();
    this.wasTracking = true;`);
rep("main", '      if (!Object.keys(next).length) return;\n      this.statsAt', '      const seen = Object.keys(next).length > 0;\n      this.look(seen);\n      if (!seen) return;\n      this.statsAt');
rep("main", "      // The icons are blurred behind the panel: keep the last values alive.\n", "      this.look(true);\n      // The icons are blurred behind the panel: keep the last values alive.\n");
rep("main", 'if (gameActive()) toggleOverlayMode("map");', 'if (gameActive() && localPosition.present()) toggleOverlayMode("map");');
rep("ov", "mode.value === \"none\" && !mapSelf.value.online ? (openBlock(), createElementBlock(\"div\", _hoisted_3, [", "false ? (openBlock(), createElementBlock(\"div\", _hoisted_3, [");
rep("ov", '!!voice.value && voice.value.status !== "idle" ||', '!!voice.value && voice.value.status !== "idle" && live.self.online ||');
rep("ov", 'st.s.overlay.showNotifications && (mode.value === "none" || edit.value)', 'st.s.overlay.showNotifications && (mode.value === "none" && mapSelf.value.online || edit.value)');
rep("idx", 'none: "Not in game", unknown', 'none: "Not in a server", unknown');
/* The Dino Den features strictly while on that server, signed in or not */
T.main = T.main.replace(/den: signedIn \}/g, "den: false }"); if (/den: signedIn/.test(T.main)) throw new Error("den");
rep("main", '    const signedIn = auth.getState().status === "signed-in", name = this.serverName;\n    if (live.self.online)', "    const name = this.serverName;\n    if (live.self.online)");
rep("idx", `    watch(() => live.self.server?.kind, (kind) => {
      if (kind !== "yellowtones" && kind !== "other") return;
      if (denPage.value && (signedIn.value || kind === "yellowtones")) view.value = "dashboard";
      if (voice.status.value !== "idle") voice.disconnect();`, `    watch([() => live.self.server?.kind, () => signedIn.value], ([kind, ok]) => {
      if (kind === "den" || !kind) return;
      // Signed out, the sign-in page stays reachable from Settings (except on a server without voice).
      if (denPage.value && (ok || kind === "yellowtones")) view.value = "dashboard";
      if (kind !== "unknown" && voice.status.value !== "idle") voice.disconnect();`);
/* no Patreon page */
rep("idx", ',\n      { id: "patreon", label: "Patreon", icon: Crown, den: true }', "");
rep("idx", '"quests", "news", "patreon"]', '"quests", "news"]');
rep("idx", 'view.value === "patreon" ? (openBlock(), createBlock(PatreonView, { key: 7 })) : ', "");
{ const a = T.idx.indexOf("const _sfc_main$6 = "), end = 'const PatreonView = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-fa6bf819"]]);\n', b = T.idx.indexOf(end); if (a < 0 || b < a || T.idx.slice(a, b).split("__name:").length !== 2) throw new Error("patreon"); T.idx = T.idx.slice(0, a) + T.idx.slice(b + end.length); }
rep("ov", "Widget color (Patreon perk)", "Widget color");
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("menu ok");
