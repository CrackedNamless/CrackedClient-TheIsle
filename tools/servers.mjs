// Shows voice and the other The Dino Den features only on that server. Usage: node servers.mjs <src> (after rebrand.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", idx: "out/renderer/assets/index-B4mhdEDq.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };

/* ---- main: which server is this? ---- */
rep("main", "const LOCAL_DINO_STALE_MS = 6e4;", "const LOCAL_DINO_STALE_MS = 6e4;\nconst LOCAL_SERVER_STALE_MS = 6e4;\nconst YT_NAME = \"Yellowtones Survival\";");
rep("main", "  /** What the renderers get as self.local", `  /**
   * The server the player is on. kind: "den" (The Dino Den, has voice), "yellowtones", "other",
   * "unknown" (in game, not recognised yet) or "none" (game closed). \`den\`: show that server's features.
   */
  server() {
    const signedIn = auth.getState().status === "signed-in", name = this.serverName;
    if (live.self.online) return { kind: "den", name: live.self.serverName || "The Dino Den", den: true };
    if (!gameWindow.state.found) return { kind: "none", name: "", den: signedIn };
    if (this.liveAt && Date.now() - this.liveAt < LOCAL_SERVER_STALE_MS) return { kind: "yellowtones", name: /yellow/i.test(name) ? name : YT_NAME, den: false };
    if (/yellow\\s*tones/i.test(name)) return { kind: "yellowtones", name, den: false };
    if (/dino\\s*den|\\bTDD\\b/i.test(name)) return { kind: "den", name, den: true };
    // Signed in and connected, dinosaur on screen, but The Dino Den does not have us: another server.
    if (name || (this.stats || this.fix) && live.connection === "connected") return { kind: "other", name, den: false };
    return { kind: "unknown", name: "", den: signedIn };
  }
  lastServer = "";
  checkServer() {
    // Left Yellowtones: do not keep its name for the next server.
    if (this.liveAt && Date.now() - this.liveAt >= LOCAL_SERVER_STALE_MS) {
      this.liveAt = 0;
      if (/yellow\\s*tones/i.test(this.serverName)) this.serverName = "";
    }
    const s = this.server(), key = JSON.stringify(s);
    if (key === this.lastServer) return;
    this.lastServer = key;
    console.log(\`[Server] \${s.kind}\${s.name ? \` (\${s.name})\` : ""}\`);
    this.emit("change");
    if (!s.den && ["actions", "inventory", "quests", "social"].includes(overlayMode)) setOverlayMode("none");
  }
  /** What the renderers get as self.local`);
rep("main", "this.timer = setInterval(() => this.tick(), LOCAL_POLL_MS);", "this.timer = setInterval(() => {\n      this.tick();\n      this.checkServer();\n    }, LOCAL_POLL_MS);");
rep("main", 'if (!this.serverName) this.serverName = "Yellowtones Survival";', "if (!/yellow\\s*tones/i.test(this.serverName)) this.serverName = YT_NAME;");
rep("main", "return local ? { ...live.self, local } : live.self;", "const server = localPosition.server();\n  return local ? { ...live.self, local, server } : { ...live.self, server };");
for (const m of ["actions", "inventory", "quests", "social"]) rep("main", `if (gameActive()) toggleOverlayMode("${m}");`, `if (gameActive() && localPosition.server().den) toggleOverlayMode("${m}");`);

/* ---- main window ---- */
// turns `createVNode(COMP, {... label: "X" ...}, null, 8, [...])` into a v-if block
const when = (setting, cond) => {
  const bind = `modelValue: unref(st).s.${setting}`, at = T.idx.lastIndexOf(bind); if (at < 0) throw new Error("setting " + setting);
  const start = T.idx.lastIndexOf("createVNode(", at), end = T.idx.indexOf("}, null, 8, [", at), close = T.idx.indexOf("])", end) + 2;
  const b = T.idx.slice(start, close); if (b.length > 1100 || b.split("createVNode(").length !== 2 || !/createVNode\([\w$]+, \{/.test(b)) throw new Error("block " + setting + b);
  T.idx = T.idx.slice(0, start) + `${cond} ? (openBlock(), createBlock(${b.slice("createVNode(".length).replace(", {", `, {\n            key: "${setting}",`)}) : createCommentVNode("", true)` + T.idx.slice(close);
};
const DEN = "unref(live).self.server?.den";
for (const v of ["OverlayView", "HotkeysView"]) rep("idx", `  __name: "${v}",\n  setup(__props) {\n`, `  __name: "${v}",\n  setup(__props) {\n    const live = useLive();\n`);
for (const k of ["overlay.showVoice", "overlay.showServer", "overlay.showNotifications", "overlay.showChat", "tracker.enabled", "voice.pttKey", ...["toggleMute", "toggleDeafen", "quickActions", "inventory", "quests", "social", "accept", "decline"].map((h) => "hotkeys." + h)]) when(k, DEN);
when("overlay.showPrime", 'unref(live).self.server?.kind !== "den"');
rep("idx", "unref(st).s.overlay.showNotifications ? (openBlock()", `${DEN} && unref(st).s.overlay.showNotifications ? (openBlock()`);

// sidebar
rep("idx", "renderList(items, (it) => {\n            return it.sep", "renderList(items.filter((it) => !it.den || live.self.server?.den), (it) => {\n            return it.sep");
rep("idx", '{ id: "sep", label: "The Dino Den", sep: true }', '{ id: "sep", label: "The Dino Den", sep: true, den: true }');
for (const id of ["voice", "social", "quests", "news", "patreon"]) { const n = T.idx.split(`      { id: "${id}", label: `).length - 1; if (n !== 1) throw new Error(id + n); T.idx = T.idx.replace(new RegExp(`(      \\{ id: "${id}", label: "[^"]+", icon: \\w+) \\}`), "$1, den: true }"); }
rep("idx", 'unref(live).connection === "connected" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [\n                createTextVNode("Online, not in game")', 'unref(live).connection === "connected" && unref(live).self.server?.den ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [\n                createTextVNode("Online, not in game")');
rep("idx", 'unref(live).self.local?.online ? unref(live).self.local.serverName || "In game" : user.value ? "The Dino Den: " + unref(live).connection : "Ready"', 'unref(live).self.server?.name || (unref(live).self.local?.online ? "In game" : user.value && unref(live).self.server?.den ? "The Dino Den: " + unref(live).connection : "Ready")');
rep("idx", "    })[live.connection]);", '    })[live.self.local?.online ? "connected" : live.connection]);');
// the keyed list now changes length
{ const a = T.idx.indexOf("renderList(items.filter("); const j = T.idx.indexOf("}), 64))", a); T.idx = T.idx.slice(0, j) + "}), 128))" + T.idx.slice(j + 8); const o = T.idx.lastIndexOf("(openBlock(), createElementBlock(Fragment, null, ", a); T.idx = T.idx.slice(0, o) + "(openBlock(true), createElementBlock(Fragment, null, " + T.idx.slice(o + "(openBlock(), createElementBlock(Fragment, null, ".length);
  // items must be blocks inside a keyed fragment
  const e = T.idx.indexOf("}), 128))", a); let body = T.idx.slice(a, e);
  body = body.replace('it.sep ? createBaseVNode("div", {', 'it.sep ? (openBlock(), createElementBlock("div", {').replace('toDisplayString(it.label), 1) : createBaseVNode("button", {', 'toDisplayString(it.label), 1)) : (openBlock(), createElementBlock("button", {').replace("], 10, _hoisted_10$8);", "], 10, _hoisted_10$8));");
  T.idx = T.idx.slice(0, a) + body + T.idx.slice(e); }
// dashboard voice card
rep("idx", '            createBaseVNode("section", _hoisted_14$4, [', `            ${DEN} ? (openBlock(), createElementBlock("section", _hoisted_14$4, [`);
rep("idx", '              }, "Voice settings →")\n            ])\n          ]),', '              }, "Voice settings →")\n            ])) : createCommentVNode("", true)\n          ]),');
rep("idx", '(unref(live).self.local.serverName || "Server")', '(unref(live).self.server?.name || "Server")');

// settings page: current server + voice switch
rep("idx", `  __name: "SettingsView",
  setup(__props) {
    const dd = window.crackedClient;`, `  __name: "SettingsView",
  emits: ["navigate"],
  setup(__props, { emit }) {
    const dd = window.crackedClient;
    const live = useLive(), authState = useAuthState();
    const kind = computed(() => live.self.server?.kind || "none");
    const signedIn = computed(() => authState.auth.status === "signed-in");
    const serverTitle = computed(() => live.self.server?.name || ({ none: "Not in game", unknown: "Server not recognized yet" })[kind.value] || "Other server");
    const serverText = computed(() => ({
      den: "Voice, quests, friends, map and stats live.",
      yellowtones: "Map, growth and Prime Elder live. Stamina, food and water from the screen. This server has no voice.",
      other: "Stamina, food and water from the screen, position and growth with Tab. No voice available here.",
      unknown: "Press Tab in game (Status Report) so the server can be recognized.",
      none: "Start The Isle and join a server: the settings follow the server you play on."
    })[kind.value]);
    const showVoice = computed(() => !!live.self.server?.den || !signedIn.value && kind.value !== "yellowtones");
    const voiceModes = [{ id: "ptt", label: "Push to talk" }, { id: "vad", label: "Voice activation" }, { id: "open", label: "Open mic" }];`);
rep("idx", '        createBaseVNode("section", _hoisted_2$5, [', `        createBaseVNode("section", { class: "panel relative mb-4 p-5" }, [
          _cache[30] || (_cache[30] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          _cache[31] || (_cache[31] = createBaseVNode("div", { class: "eyebrow mb-1" }, "Current server", -1)),
          createBaseVNode("div", { class: "text-lg font-semibold text-white" }, toDisplayString(serverTitle.value), 1),
          createBaseVNode("div", { class: "text-sm text-white/40" }, toDisplayString(serverText.value), 1)
        ]),
        showVoice.value ? (openBlock(), createElementBlock("section", { key: "voice", class: "panel relative mb-4 p-5" }, [
          _cache[32] || (_cache[32] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          _cache[33] || (_cache[33] = createBaseVNode("div", { class: "eyebrow mb-1" }, "Voice", -1)),
          signedIn.value ? (openBlock(), createElementBlock("div", { key: 0 }, [
            createVNode(_sfc_main$h, {
              modelValue: unref(st).s.voice.autoConnect,
              "onUpdate:modelValue": _cache[34] || (_cache[34] = ($event) => unref(st).s.voice.autoConnect = $event),
              label: "Voice on this server",
              hint: "Connects by itself when your dinosaur is in game. Off: disconnects and stays off."
            }, null, 8, ["modelValue"]),
            createBaseVNode("div", { class: "mt-3 flex items-center gap-2" }, [
              (openBlock(), createElementBlock(Fragment, null, renderList(voiceModes, (m) => {
                return createBaseVNode("button", {
                  key: m.id,
                  type: "button",
                  class: normalizeClass(["btn btn-ghost !py-1.5 text-xs", { "!border-emerald-500/50 !bg-emerald-500/15": unref(st).s.voice.mode === m.id }]),
                  onClick: ($event) => unref(st).s.voice.mode = m.id
                }, toDisplayString(m.label), 11, ["onClick"]);
              }), 64))
            ]),
            createBaseVNode("button", { type: "button", class: "mt-3 text-xs text-emerald-300/60 hover:text-emerald-300", onClick: _cache[35] || (_cache[35] = ($event) => emit("navigate", "voice")) }, "Microphone and all voice settings →")
          ])) : (openBlock(), createElementBlock("div", { key: 1, class: "flex items-center justify-between gap-4" }, [
            _cache[36] || (_cache[36] = createBaseVNode("div", { class: "text-sm text-white/40" }, "Voice works on The Dino Den and needs its sign-in.", -1)),
            createBaseVNode("button", { type: "button", class: "btn btn-ghost shrink-0", onClick: _cache[37] || (_cache[37] = ($event) => emit("navigate", "voice")) }, "Sign in")
          ]))
        ])) : createCommentVNode("", true),
        createBaseVNode("section", _hoisted_2$5, [`);
rep("idx", "createBlock(_sfc_main$5, { key: 8 })", 'createBlock(_sfc_main$5, { key: 8, onNavigate: ($event) => view.value = $event }, null, 8, ["onNavigate"])');
// app: leave pages and voice that do not belong to the current server; the switch also disconnects
rep("idx", '    let clickCtx = null;\n    function click(freq) {', `    watch(() => live.self.server?.kind, (kind) => {
      if (kind !== "yellowtones" && kind !== "other") return;
      if (denPage.value && (signedIn.value || kind === "yellowtones")) view.value = "dashboard";
      if (voice.status.value !== "idle") voice.disconnect();
    }, { immediate: true });
    watch(() => st.s.voice.autoConnect, (on, was) => {
      if (was && !on && voice.status.value !== "idle") voice.disconnect();
    });
    let clickCtx = null;
    function click(freq) {`);

/* ---- overlay: no The Dino Den widgets in arrange mode elsewhere ---- */
rep("ov", '!!voice.value && voice.value.status !== "idle" || edit.value)', '!!voice.value && voice.value.status !== "idle" || edit.value && live.self.server?.den)');
rep("ov", "st.s.overlay.showServer && (live.self.online || edit.value)", "st.s.overlay.showServer && (live.self.online || edit.value && live.self.server?.den)");
rep("ov", "st.s.tracker.enabled && (live.self.online || edit.value)", "st.s.tracker.enabled && (live.self.online || edit.value && live.self.server?.den)");
rep("ov", "st.s.overlay.showChat && (edit.value || live.self.online", "st.s.overlay.showChat && (edit.value && live.self.server?.den || live.self.online");
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("servers ok");
