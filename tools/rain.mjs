// The Dino Den: banner in game while it rains Clawcoins on the site, caught with one key press (Y). Usage: node rain.mjs <src> (after hotkeys.mjs)
// One request per key press. Joins by itself only with the option in Settings (off by default), once per rain.
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js", hub: "out/renderer/assets/SocialHub-Bs_qHbVL.js", idx: "out/renderer/assets/index-B4mhdEDq.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
for (const k of ["main", "hub"]) {
  rep(k, '    crates: { type: "key", code: 59, label: "F1" },\n', '    crates: { type: "key", code: 59, label: "F1" },\n    catchRain: { type: "key", code: 21, label: "Y" },\n');
  rep(k, "    closeToTray: true\n", "    closeToTray: true,\n    rainAuto: false\n");
  rep(k, "    showWallet: true,\n", "    showWallet: true,\n    showRain: true,\n");
}
for (const k of ["main", "ov"]) rep(k, '  voice: { base: { w: 192, h: 48 }', '  rain: { base: { w: 340, h: 180 }, min: { w: 200, h: 90 }, max: { w: 700, h: 400 }, fit: "width", hAuto: true },\n  voice: { base: { w: 192, h: 48 }');
rep("hub", '  { id: "wallet", label: "Clawcoins" },\n', '  { id: "wallet", label: "Clawcoins" },\n  { id: "rain", label: "Clawcoin rain" },\n');
/* main */
rep("main", "const denSite = new DenSite();\n", `const denSite = new DenSite();
const RAIN_POLL_MS = 2e4;
const RAIN_COUNT_MS = 5e3;
/** The result stays on screen this long. */
const RAIN_AFTER_MS = 12e3;
/** Clawcoin rain of the site's chat: shown in game, joined with a key or, when the player turned that on, by itself. */
class DenRain {
  timer = null;
  /** As sent by the server: { id, status, amount (hundredths), participants, endsAt, minLevel }. */
  rain = null;
  claimed = false;
  claiming = false;
  error = "";
  share = 0;
  /** Server clock minus ours. */
  offset = 0;
  /** The server announces the rain on our connection: no need to ask. */
  pushed = false;
  loadedAt = 0;
  loading = false;
  hideAt = 0;
  /** The rain already tried by itself. */
  autoId = null;
  runtime() {
    const r = this.rain;
    if (!r) return null;
    return { id: r.id, open: this.isOpen(), amount: r.amount, participants: r.participants, endsAt: r.endsAt - this.offset, claimed: this.claimed, claiming: this.claiming, error: this.error, share: this.share };
  }
  isOpen() {
    return this.rain?.status === "open" && this.rain.endsAt - this.offset > Date.now();
  }
  start() {
    if (!this.timer) this.timer = setInterval(() => this.supervise(), 1e3);
  }
  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }
  supervise() {
    const now = Date.now();
    if (this.rain && !this.isOpen() && !this.hideAt) {
      this.hideAt = now + RAIN_AFTER_MS;
      syncOverlay();
    }
    if (this.hideAt && now >= this.hideAt) {
      this.rain = null;
      this.hideAt = 0;
      syncOverlay();
    }
    if (!localPosition.server().den || !gameWindow.state.found || settings.get().overlay.showRain === false && !settings.get().general.rainAuto) return;
    this.autoJoin();
    const every = this.pushed ? Infinity : this.isOpen() ? RAIN_COUNT_MS : RAIN_POLL_MS;
    if (!this.loadedAt || now - this.loadedAt >= every) void this.load();
  }
  /** Once per rain, only while in game on this server; if it fails the key still works. */
  autoJoin() {
    if (!settings.get().general.rainAuto || !live.self.online || !this.isOpen() || this.claimed || this.autoId === this.rain.id) return;
    this.autoId = this.rain.id;
    console.log("[Rain] joining by itself");
    void this.claim();
  }
  request(pathname, init = {}) {
    const headers = { Authorization: \`Bearer \${auth.getToken()}\`, ...init.body ? { "Content-Type": "application/json" } : {} };
    return fetch(\`\${settings.get().backendUrl.replace(/\\/+$/, "")}\${pathname}\`, { ...init, headers, signal: AbortSignal.timeout(8e3) });
  }
  /** Also finds a rain that started before we were connected. */
  async load() {
    if (this.loading || !auth.getToken()) return;
    this.loading = true;
    this.loadedAt = Date.now();
    try {
      const res = await this.request("/chat-rain/state");
      if (!res.ok) return;
      const b = await res.json();
      if (!b.rain) return;
      this.take(b.rain, b.serverNow);
      if (b.claimed && this.rain?.id === b.rain.id) {
        this.claimed = true;
        this.error = "";
      }
      syncOverlay();
    } catch {
    } finally {
      this.loading = false;
    }
  }
  take(rain, serverNow) {
    if (Number.isFinite(Number(serverNow)) && serverNow) this.offset = Number(serverNow) - Date.now();
    if (this.rain?.id !== rain.id) {
      if (rain.status !== "open") return;
      this.claimed = false;
      this.error = "";
      this.share = 0;
      console.log("[Rain] started");
    }
    this.rain = rain;
    if (this.isOpen()) this.hideAt = 0;
  }
  onStart(p) {
    this.pushed = true;
    if (p?.rain?.status !== "open") return;
    this.take(p.rain, p.serverNow);
    syncOverlay();
  }
  onCount(p) {
    if (!p || p.id !== this.rain?.id) return;
    this.rain = { ...this.rain, participants: Number(p.participants) || 0 };
    syncOverlay();
  }
  onEnd(p) {
    if (!p?.rain || p.rain.id !== this.rain?.id) return;
    this.rain = p.rain;
    this.hideAt = Date.now() + RAIN_AFTER_MS;
    if (this.claimed) denSite.refreshSoon();
    syncOverlay();
  }
  onPaid(p) {
    if (!p?.share) return;
    this.share = Number(p.share) || 0;
    if (this.rain) this.hideAt = Date.now() + RAIN_AFTER_MS;
    denSite.refreshSoon();
    syncOverlay();
  }
  async claim() {
    if (!this.isOpen() || this.claimed || this.claiming) return;
    const id = this.rain.id;
    this.claiming = true;
    this.error = "";
    syncOverlay();
    let error = "";
    try {
      const res = await this.request("/chat-rain/claim", { method: "POST", body: "{}" });
      const b = await res.json().catch(() => ({}));
      if (res.ok) console.log("[Rain] joined");
      else {
        console.warn("[Rain] not joined:", res.status);
        const keys = settings.get().hotkeys;
        error = res.status === 401 ? \`Not accepted from here: join on the site\${keys.crates ? \` (\${keys.crates.label})\` : ""}.\` : b?.error || \`Could not join (\${res.status}).\`;
      }
    } catch {
      error = "Could not reach the server. Try again.";
    }
    this.claiming = false;
    if (this.rain?.id === id) {
      this.claimed ||= !error;
      this.error = this.claimed ? "" : error;
      // Perhaps already joined on the site.
      if (error) void this.load();
    }
    syncOverlay();
  }
}
const denRain = new DenRain();
`);
rep("main", '    s.on("balance:updated",', '    s.on("rain:start", (p) => denRain.onStart(p));\n    s.on("rain:count", (p) => denRain.onCount(p));\n    s.on("rain:end", (p) => denRain.onEnd(p));\n    s.on("rain:paid", (p) => denRain.onPaid(p));\n    s.on("balance:updated",');
// A rain that started while the connection was down.
rep("main", "      this.chat.connected = true;\n      this.chat.lastError = null;\n", "      this.chat.connected = true;\n      this.chat.lastError = null;\n      denRain.loadedAt = 0;\n");
rep("main", '    if (this.matches(s.hotkeys.quests, e)) this.emit("quests");\n', '    if (this.matches(s.hotkeys.catchRain, e)) this.emit("catchRain");\n    if (this.matches(s.hotkeys.quests, e)) this.emit("quests");\n');
rep("main", '  hotkeys.on("quests", () => {\n', '  hotkeys.on("catchRain", () => {\n    if (gameActive() && localPosition.server().den && settings.get().overlay.enabled && settings.get().overlay.showRain !== false) void denRain.claim();\n  });\n  hotkeys.on("quests", () => {\n');
rep("main", "    denSite.start();\n", "    denSite.start();\n    denRain.start();\n");
rep("main", "    denSite.stop();\n", "    denSite.stop();\n    denRain.stop();\n");
rep("main", "crates: denSite.runtime() };", "crates: denSite.runtime(), rain: denRain.runtime() };");
/* overlay */
rep("ov", 'const CratesFrame = /* @__PURE__ */ defineComponent({', `const RAIN_SAMPLE = { open: true, amount: 2e8, participants: 121, endsAt: 0, sample: true };
const RainWidget = /* @__PURE__ */ defineComponent({
  __name: "RainWidget",
  props: { rain: Object, hotkey: String },
  setup(props) {
    const now = ref(Date.now());
    let t = null;
    onMounted(() => {
      t = setInterval(() => now.value = Date.now(), 500);
    });
    onBeforeUnmount(() => clearInterval(t));
    const whole = (v) => Math.floor(v / 100).toLocaleString("en-US");
    return () => {
      const r = props.rain, left = r.sample ? 32 : Math.max(0, Math.ceil((r.endsAt - now.value) / 1e3)), open = r.open && left > 0, n = r.participants || 0;
      const box = (text, right, color, bg) => createVNode("div", { class: "flex items-center justify-between gap-2", style: { padding: "7px 10px", border: \`1px solid \${color}\`, background: bg, fontSize: "13px", fontWeight: 700 } }, [createVNode("span", null, text), right ? createVNode("span", { style: { color: "#fcd34d", whiteSpace: "nowrap" } }, right) : null]);
      const key = props.hotkey ? createVNode("kbd", { style: { padding: "1px 7px", margin: "0 5px", border: "1px solid #c4b5fd", background: "rgba(139,92,246,0.35)" } }, props.hotkey) : null;
      return createVNode("div", { class: "box-border w-full text-white", style: { padding: "10px 12px", background: "rgba(20,10,20,0.9)", border: "1px solid var(--accent-border, rgba(248,113,113,0.55))", boxShadow: "0 6px 18px rgba(0,0,0,0.5)" } }, [
        createVNode("div", { class: "flex items-center justify-between", style: { fontSize: "11px", letterSpacing: "0.16em" } }, [
          createVNode("b", { style: { color: "var(--accent, #fca5a5)" } }, new Date().getMonth() === 11 ? "SANTA'S RAIN" : "CLAWCOIN RAIN"),
          createVNode("span", { class: "font-mono" }, open ? \`\${left}s\` : "ENDED")
        ]),
        createVNode("div", { style: { textAlign: "center", margin: "6px 0 2px", fontSize: "26px", lineHeight: 1.1, fontWeight: 800, color: "#fcd34d" } }, [whole(r.amount), createVNode("span", { style: { fontSize: "13px", marginLeft: "6px" } }, "CC")]),
        createVNode("div", { style: { textAlign: "center", marginBottom: "8px", fontSize: "12px", color: "rgba(255,255,255,0.7)" } }, n ? \`\${n.toLocaleString("en-US")} players in \\u00b7 about \${whole(r.amount / n)} CC each\` : "Nobody is in yet"),
        r.share ? box("YOU CAUGHT THE RAIN", \`+\${whole(r.share)} CC\`, "#34d399", "rgba(16,120,85,0.4)")
          : r.claimed ? box(open ? "\\u2713 YOU ARE IN" : "\\u2713 YOU WERE IN", n ? \`about \${whole(r.amount / n)} CC\` : "", "#34d399", "rgba(16,120,85,0.4)")
          : !open ? null
          : r.claiming ? box("Joining\\u2026", "", "rgba(196,181,253,0.5)", "rgba(139,92,246,0.2)")
          : box(key ? ["Press", key, "to join"] : "Set a key in Hotkeys to join", "", "rgba(196,181,253,0.6)", "rgba(139,92,246,0.2)"),
        r.error ? createVNode("div", { style: { marginTop: "6px", fontSize: "12px", color: "#fca5a5" } }, r.error) : null
      ]);
    };
  }
});
const CratesFrame = /* @__PURE__ */ defineComponent({`);
rep("ov", '      { key: "prime", label: "Prime Elder", get:', '      { key: "rain", label: "Clawcoin rain", get: () => st.s.overlay.showRain !== false, set: (v) => {\n        st.s.overlay.showRain = v;\n      } },\n      { key: "prime", label: "Prime Elder", get:');
rep("ov", '      else if (id === "wallet") st.s.overlay.showWallet = false;\n', '      else if (id === "wallet") st.s.overlay.showWallet = false;\n      else if (id === "rain") st.s.overlay.showRain = false;\n');
rep("ov", "    const showNotifications = computed(", `    const showRain = computed(() => st.s.overlay.showRain !== false && !!live.self.server?.den && (edit.value || live.self.online && !!runtime.value.rain));
    // Until it is moved: top centre.
    const rainPlacement = () => st.s.overlay.placements.rain || { corner: "top-left", x: Math.max(0, Math.round((window.innerWidth / (st.s.overlay.scale || 1) - sizeOf("rain").w) / 2)), y: 90 };
    const showNotifications = computed(`);
rep("ov", "            showTracker.value ? (openBlock(), createBlock(_sfc_main$f, mergeProps({\n              key: 5,", `            showRain.value ? (openBlock(), createBlock(_sfc_main$f, mergeProps({
              key: 9,
              id: "rain",
              accent: accentFor("rain"),
              colorable: colorable.value,
              label: "Clawcoin rain",
              placement: rainPlacement(),
              "edit-mode": edit.value,
              zoom: unref(st).s.overlay.scale,
              resizable: ""
            }, boxOf("rain"), {
              "size-label": sizeLabel("rain"),
              onSave: save,
              onGuides,
              onColor: setColor,
              onHide: hide,
              onResizeStart: resizeStart,
              onResize: resize
            }), {
              default: withCtx(() => [
                createVNode(RainWidget, { rain: runtime.value.rain || RAIN_SAMPLE, hotkey: unref(st).s.hotkeys.catchRain?.label || "" }, null, 8, ["rain", "hotkey"])
              ]),
              _: 1
            }, 16, ["accent", "colorable", "placement", "edit-mode", "zoom", "size-label"])) : createCommentVNode("", true),
            showTracker.value ? (openBlock(), createBlock(_sfc_main$f, mergeProps({
              key: 5,`);
/* settings pages */
rep("idx", '        createBaseVNode("section", _hoisted_2$5, [\n          _cache[10]', `        unref(live).self.server?.den && signedIn.value ? (openBlock(), createElementBlock("section", { key: "rain", class: "panel relative mb-4 p-5" }, [
          createBaseVNode("div", { class: "glow-line-top" }),
          createBaseVNode("div", { class: "eyebrow mb-1" }, "Santa's Rain (Clawcoin rain)"),
          createVNode(_sfc_main$h, {
            modelValue: unref(st).s.general.rainAuto === true,
            "onUpdate:modelValue": ($event) => unref(st).s.general.rainAuto = $event,
            label: "Auto join Santa's Rain",
            hint: "Joins every rain while you are in game on this server. Off: only with the key. Check that the server's rules allow it."
          }, null, 8, ["modelValue", "onUpdate:modelValue"]),
          createVNode(_sfc_main$h, {
            modelValue: unref(st).s.overlay.showRain !== false,
            "onUpdate:modelValue": ($event) => unref(st).s.overlay.showRain = $event,
            label: "Show it in game",
            hint: "Banner with the amount, the players and the time left."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])
        ])) : createCommentVNode("", true),
        createBaseVNode("section", _hoisted_2$5, [
          _cache[10]`);
rep("idx", '          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {\n            key: "hotkeys.quests",', `          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.catchRain",
            modelValue: unref(st).s.hotkeys.catchRain,
            "onUpdate:modelValue": ($event) => unref(st).s.hotkeys.catchRain = $event,
            label: "Join the Clawcoin rain",
            hint: "While it rains Clawcoins on the site (Santa's Rain). Does nothing at other times."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.quests",`);
rep("idx", '          unref(live).self.server?.kind !== "den" ? (openBlock(), createBlock(_sfc_main$h, {\n            key: "overlay.showPrime",', `          unref(live).self.server?.den ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showRain",
            modelValue: unref(st).s.overlay.showRain !== false,
            "onUpdate:modelValue": ($event) => unref(st).s.overlay.showRain = $event,
            label: "Clawcoin rain",
            hint: "Shows the rain of the site (Santa's Rain) in game, with the key to join it."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.kind !== "den" ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showPrime",`);
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("rain ok");
