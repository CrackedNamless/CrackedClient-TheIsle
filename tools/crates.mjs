// The Dino Den: crates page of the site inside the overlay (F1) and a widget with the Clawcoins balance. Usage: node crates.mjs <src> (after quests.mjs)
// The page runs unmodified in the user's own session. Nothing here opens a crate or clicks anything: only the user does.
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", pre: "out/preload/index.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js", hub: "out/renderer/assets/SocialHub-Bs_qHbVL.js", idx: "out/renderer/assets/index-B4mhdEDq.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
/* settings: hotkey, widget */
for (const k of ["main", "hub"]) {
  rep(k, '    inventory: { type: "key", code: 65, label: "F7" },\n', '    inventory: { type: "key", code: 65, label: "F7" },\n    crates: { type: "key", code: 59, label: "F1" },\n');
  rep(k, "    showPrime: true,\n", "    showPrime: true,\n    showWallet: true,\n");
  rep(k, '      server: { corner: "top-left", x: 24, y: 24 },\n', '      server: { corner: "top-left", x: 24, y: 24 },\n      wallet: { corner: "top-left", x: 232, y: 24 },\n');
}
for (const k of ["main", "ov"]) rep(k, '  voice: { base: { w: 192, h: 48 }', '  wallet: { base: { w: 140, h: 34 }, min: { w: 80, h: 22 }, max: { w: 400, h: 100 }, fit: "height" },\n  voice: { base: { w: 192, h: 48 }');
rep("hub", '  { id: "server", label: "Server info" },\n', '  { id: "server", label: "Server info" },\n  { id: "wallet", label: "Clawcoins" },\n');
/* main */
rep("main", "const yellowtonesLive = new YellowtonesLive();\n", `const yellowtonesLive = new YellowtonesLive();
const DEN_ORIGIN = "https://main.dinoden.gg";
const DEN_HOME = \`\${DEN_ORIGIN}/\`;
const DEN_LOAD_MS = 25e3;
const DEN_ANSWER_MS = 12e3;
/** The page stays loaded this long after the panel was closed. */
const DEN_KEEP_MS = 12e4;
/** The balance is asked for this often while on the server. */
const DEN_BALANCE_MS = 3e4;
/** When that does not work the page itself is opened (hidden) to read it, at most this often. */
const DEN_READ_MS = 15 * 6e4;
/**
 * Crates page of The Dino Den's site, shown in the overlay, and the player's Clawcoins.
 * The page runs unmodified (own cookie partition, signed in by the user through Steam); we only
 * listen to what it is told about the signed-in user's balance.
 */
class DenSite {
  timer = null;
  win = null;
  view = null;
  /** "" = panel closed, "loading", "ready" (page shown in the overlay) or "failed". */
  panel = "";
  loaded = false;
  signingIn = false;
  /** null = not known yet. */
  signedIn = null;
  /** Clawcoins in hundredths, null = not known. */
  cc = null;
  /** When the balance was last told to us. */
  ccAt = 0;
  nextAt = 0;
  asking = false;
  failed = 0;
  since = 0;
  idleAt = 0;
  readAt = 0;
  linked() {
    return settings.get().general.denSiteLinked === true;
  }
  runtime() {
    return { panel: this.panel, cc: this.cc, signedIn: this.signedIn ?? (this.linked() ? null : false) };
  }
  start() {
    if (!this.timer) this.timer = setInterval(() => this.supervise(), 1e3);
  }
  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.close();
  }
  close() {
    const w = this.win, v = this.view;
    this.detach();
    this.win = null;
    this.view = null;
    this.loaded = false;
    this.signingIn = false;
    if (v && !v.webContents.isDestroyed()) v.webContents.close();
    if (w && !w.isDestroyed()) w.destroy();
  }
  openPanel() {
    if (this.panel) return;
    if (this.signingIn) this.close();
    this.panel = "loading";
    this.since = Date.now();
    if (!this.win) this.open(DEN_HOME);
    else if (this.loaded) this.attach();
  }
  closePanel() {
    if (!this.panel) return;
    this.detach();
    this.panel = "";
    this.idleAt = Date.now();
    this.refreshSoon();
    hotkeys.setTypingFocus(false);
  }
  retry() {
    if (this.panel !== "failed") return;
    this.panel = "";
    this.openPanel();
    syncOverlay();
  }
  fail(why) {
    console.warn("[Den site]", why);
    if (this.panel) this.panel = "failed";
    this.close();
    syncOverlay();
  }
  attach() {
    if (!this.view || !overlayWin || overlayWin.isDestroyed()) return;
    this.win.contentView.removeChildView(this.view);
    overlayWin.contentView.addChildView(this.view);
    this.panel = "ready";
    this.layout();
    this.view.webContents.setAudioMuted(false);
    this.view.webContents.focus();
    syncOverlay();
  }
  detach() {
    if (this.panel !== "ready" || !this.view) return;
    this.panel = "loading";
    if (overlayWin && !overlayWin.isDestroyed()) overlayWin.contentView.removeChildView(this.view);
    if (!this.view.webContents.isDestroyed()) this.view.webContents.setAudioMuted(true);
    if (this.win && !this.win.isDestroyed()) {
      this.win.contentView.addChildView(this.view);
      this.fit();
    }
  }
  layout() {
    if (this.panel !== "ready" || !overlayWin || overlayWin.isDestroyed()) return;
    const [width, height] = overlayWin.getContentSize();
    this.view.setBounds({ x: 0, y: SITE_MAP_BAR, width, height: Math.max(1, height - SITE_MAP_BAR) });
  }
  fit() {
    if (!this.win || this.win.isDestroyed() || !this.view || this.panel === "ready") return;
    const [width, height] = this.win.getContentSize();
    this.view.setBounds({ x: 0, y: 0, width, height });
  }
  /** Steam sign-in, in a normal window with a title bar. */
  signIn() {
    if (this.signingIn) return;
    setOverlayMode("none");
    this.close();
    this.signingIn = true;
    this.open(\`\${DEN_ORIGIN}/api/auth/steam\`);
    this.win.setAlwaysOnTop(true);
    this.win.center();
    this.win.show();
    this.win.focus();
  }
  supervise() {
    const now = Date.now(), den = localPosition.server().den && gameWindow.state.found;
    if (this.signingIn) return;
    if (this.loaded && this.signedIn === null && now - this.loadedAt > DEN_ANSWER_MS) {
      // The page asks for the user only when signed in.
      this.signedIn = false;
      syncOverlay();
    }
    if (this.panel) {
      if (this.panel === "loading" && now - this.since > DEN_LOAD_MS) this.fail("timeout");
      return;
    }
    if (this.win && (!den || now - this.idleAt > DEN_KEEP_MS)) this.close();
    if (!den || !this.linked() || !settings.get().overlay.enabled || settings.get().overlay.showWallet === false) return;
    if (now >= this.nextAt) void this.askBalance();
    if (this.win || this.failed < 2 || this.readAt && now - this.readAt < DEN_READ_MS) return;
    // Hidden, only until the page knows the balance.
    this.readAt = now;
    this.idleAt = now - DEN_KEEP_MS + DEN_LOAD_MS;
    this.open(DEN_HOME);
  }
  /** Something was earned or spent. */
  refreshSoon() {
    this.nextAt = Math.min(this.nextAt, Date.now() + 1500);
  }
  /** The same question the site's pages ask every minute, in the user's own session of the site. */
  async askBalance() {
    if (this.asking) return;
    const at = Date.now();
    this.asking = true;
    this.nextAt = at + DEN_BALANCE_MS;
    try {
      const res = await electron.session.fromPartition("persist:den-site").fetch(\`\${DEN_ORIGIN}/api/auth/me\`, { credentials: "include", headers: { Accept: "application/json" }, signal: AbortSignal.timeout(1e4) });
      const body = res.ok ? await res.json() : null;
      if (body?.clawcoins == null) throw new Error(\`no balance (\${res.status})\`);
      this.failed = 0;
      // A newer value may have arrived in the meantime.
      if (this.linked() && this.ccAt <= at) this.setBalance(body.clawcoins);
    } catch (e) {
      if (++this.failed === 2) console.warn("[Den site] balance:", e.message);
    } finally {
      this.asking = false;
    }
  }
  setBalance(v) {
    if (v == null || !Number.isFinite(Number(v))) return;
    v = Number(v);
    this.ccAt = Date.now();
    if (v === this.cc) return;
    this.cc = v;
    syncOverlay();
  }
  setSignedIn(v) {
    const changed = this.signedIn !== v;
    this.signedIn = v;
    if (v !== this.linked()) settings.patch("general", { denSiteLinked: v });
    if (!v) {
      this.cc = null;
    }
    if (changed) syncOverlay();
  }
  open(url) {
    const win = new electron.BaseWindow({
      width: 1100,
      height: 780,
      show: false,
      title: "The Dino Den: sign in with Steam",
      icon: iconPath(),
      autoHideMenuBar: true
    });
    const view = new electron.WebContentsView({
      webPreferences: { preload: path.join(__dirname, "../preload/site.js"), partition: "persist:den-site", sandbox: true, contextIsolation: true, nodeIntegration: false }
    });
    this.win = win;
    this.view = view;
    this.loaded = false;
    this.signedIn = null;
    win.contentView.addChildView(view);
    this.fit();
    win.on("resize", () => this.fit());
    const wc = view.webContents;
    wc.setAudioMuted(true);
    wc.session.setPermissionRequestHandler((_wc, p, cb) => cb(p === "clipboard-sanitized-write"));
    wc.on("before-input-event", (e, input) => {
      if (!this.panel || input.type !== "keyDown" || input.key !== "Escape") return;
      e.preventDefault();
      setOverlayMode("none");
    });
    let broken = false;
    wc.on("did-start-navigation", (d) => {
      if (d.isMainFrame && !d.isSameDocument) broken = false;
    });
    wc.on("dom-ready", () => {
      // Also sent for the browser's own error page.
      if (this.view !== view || broken || !wc.getURL().startsWith(DEN_ORIGIN)) return;
      this.loaded = true;
      this.loadedAt = Date.now();
      if (this.panel === "loading") this.attach();
    });
    wc.on("did-fail-load", (_e, code, text, _url, main) => {
      if (this.view !== view || !main || code === -3) return;
      broken = true;
      // While signing in the window shows the browser's own error page.
      if (!this.signingIn) this.fail(text);
    });
    wc.on("render-process-gone", (_e, d) => {
      if (this.view === view) this.fail(d.reason);
    });
    wc.setWindowOpenHandler(({ url: to }) => {
      if (/^https:\\/\\//i.test(to)) void electron.shell.openExternal(to);
      return { action: "deny" };
    });
    const guard = (e) => {
      if (e.isMainFrame === false) return;
      let u = null;
      try {
        u = new URL(e.url);
      } catch {
      }
      if (u?.protocol === "https:") {
        if (u.origin === DEN_ORIGIN) {
          if (this.signingIn || !u.pathname.startsWith("/api/auth/steam")) return;
          // "Sign in with Steam" on the page itself.
          e.preventDefault();
          return setImmediate(() => this.signIn());
        }
        if (this.signingIn && /(^|\\.)(dinoden\\.gg|steamcommunity\\.com|steampowered\\.com)$/.test(u.hostname)) return;
        if (this.panel === "ready") void electron.shell.openExternal(u.href);
      }
      e.preventDefault();
    };
    wc.on("will-navigate", guard);
    wc.on("will-redirect", guard);
    this.listen(view, wc);
    win.on("closed", () => {
      if (this.win !== win) return;
      this.win = null;
      this.view = null;
      this.loaded = false;
      this.signingIn = false;
      if (!wc.isDestroyed()) wc.close();
    });
    wc.loadURL(url).catch(() => {
    });
  }
  listen(view, wc) {
    const dbg = wc.debugger, wanted = /* @__PURE__ */ new Map();
    const paths = { [\`\${DEN_ORIGIN}/api/auth/me\`]: "me", [\`\${DEN_ORIGIN}/api/_auth/session\`]: "session" };
    try {
      dbg.attach("1.3");
    } catch (e) {
      return console.warn("[Den site] listen:", e.message);
    }
    dbg.on("message", async (_e, method, p) => {
      if (method === "Network.responseReceived") {
        const kind = paths[p.response.url.split("?")[0]];
        if (kind) wanted.set(p.requestId, { kind, status: p.response.status });
      } else if (method === "Network.loadingFailed") {
        wanted.delete(p.requestId);
      } else if (method === "Network.webSocketFrameReceived") {
        const m = /^42(?:\\/[^,]*,)?(\\["balance:updated",.*\\])$/s.exec(p.response.payloadData || "");
        if (!m || this.view !== view) return;
        try {
          const b = JSON.parse(m[1])[1];
          if (b?.currency === "CLAWCOINS") this.setBalance(b.balance);
        } catch {
        }
      } else if (method === "Network.loadingFinished" && wanted.has(p.requestId)) {
        const { kind, status } = wanted.get(p.requestId);
        wanted.delete(p.requestId);
        try {
          const r = await dbg.sendCommand("Network.getResponseBody", { requestId: p.requestId });
          const text = r.base64Encoded ? Buffer.from(r.body, "base64").toString("utf8") : r.body;
          if (this.view === view) this.onAnswer(kind, status, text ? JSON.parse(text) : null);
        } catch {
        }
      }
    });
    dbg.sendCommand("Network.enable").catch(() => {
    });
  }
  onAnswer(kind, status, body) {
    if (kind === "session") {
      if (status === 200 && !body?.user) this.setSignedIn(false);
      return;
    }
    if (status === 401) return this.setSignedIn(false);
    if (status !== 200 || !body) return;
    this.readAt = Date.now();
    this.setSignedIn(true);
    this.setBalance(body.clawcoins);
    if (this.cc === null) console.warn("[Den site] no balance in the answer; fields:", Object.keys(body).join(", "));
    if (this.signingIn) {
      console.log("[Den site] signed in");
      this.close();
      setOverlayMode("crates");
    } else if (!this.panel && this.win && Date.now() - this.idleAt > DEN_KEEP_MS - DEN_LOAD_MS - 1e3) {
      // Was only opened to read the balance.
      this.close();
    }
  }
}
const denSite = new DenSite();
`);
rep("main", '    s.on("quest:progress",', '    s.on("balance:updated", (b) => {\n      if (b?.currency === "CLAWCOINS") denSite.setBalance(b.balance);\n    });\n    s.on("quest:progress",');
rep("main", '    return { ok: true, message: rewards ? `Rewards claimed', '    denSite.refreshSoon();\n    return { ok: true, message: rewards ? `Rewards claimed');
rep("main", '["actions", "inventory", "quests", "social"].includes(overlayMode)', '["actions", "inventory", "crates", "quests", "social"].includes(overlayMode)');
rep("main", '    if (this.matches(s.hotkeys.quests, e)) this.emit("quests");\n', '    if (this.matches(s.hotkeys.crates, e)) this.emit("crates");\n    if (this.matches(s.hotkeys.quests, e)) this.emit("quests");\n');
rep("main", '  hotkeys.on("quests", () => {\n', '  hotkeys.on("crates", () => {\n    if (gameActive() && localPosition.server().den) toggleOverlayMode("crates");\n  });\n  hotkeys.on("quests", () => {\n');
rep("main", "    yellowtonesLive.start();\n  } else {", "    yellowtonesLive.start();\n    denSite.start();\n  } else {");
rep("main", "    yellowtonesLive.stop();\n    gameWindow.stop();", "    yellowtonesLive.stop();\n    denSite.stop();\n    gameWindow.stop();");
rep("main", "siteMap: yellowtonesLive.map };", "siteMap: yellowtonesLive.map, crates: denSite.runtime() };");
rep("main", "  else yellowtonesLive.closeMap();\n", '  else yellowtonesLive.closeMap();\n  if (mode === "crates") denSite.openPanel();\n  else denSite.closePanel();\n');
rep("main", '    if (yellowtonesLive.map === "ready") yellowtonesLive.view.webContents.focus();\n', '    if (yellowtonesLive.map === "ready") yellowtonesLive.view.webContents.focus();\n    if (denSite.panel === "ready") denSite.view.webContents.focus();\n');
rep("main", '  overlayWin.on("resize", () => yellowtonesLive.layoutMap());\n', '  overlayWin.on("resize", () => {\n    yellowtonesLive.layoutMap();\n    denSite.layout();\n  });\n');
rep("main", '    if (yellowtonesLive.map === "ready") hotkeys.setTypingFocus(!!v);', '    if (yellowtonesLive.map === "ready" || denSite.panel === "ready") hotkeys.setTypingFocus(!!v);');
rep("main", '  electron.ipcMain.handle("overlay:setEditMode"', '  electron.ipcMain.handle("overlay:crates", (_e, action) => {\n    if (action === "signIn") denSite.signIn();\n    else if (action === "retry") denSite.retry();\n  });\n  electron.ipcMain.handle("overlay:setEditMode"');
rep("pre", '    setMode: (mode) => electron.ipcRenderer.invoke("overlay:setMode", mode),\n', '    setMode: (mode) => electron.ipcRenderer.invoke("overlay:setMode", mode),\n    crates: (action) => electron.ipcRenderer.invoke("overlay:crates", action),\n');
/* overlay: panel and widget */
rep("ov", 'const _sfc_main = /* @__PURE__ */ defineComponent({\n  __name: "Overlay",', `const ccText = (v) => v == null ? "\\u2013" : (v / 100).toLocaleString("en-US", { maximumFractionDigits: 2 });
const CoinIcon = () => createVNode("svg", { viewBox: "0 0 24 24", width: 14, height: 14, fill: "none", stroke: "var(--accent, #fcd34d)", "stroke-width": 2, style: { flexShrink: 0 } }, [createVNode("circle", { cx: 12, cy: 12, r: 9 }), createVNode("path", { d: "M15 9.5a4 4 0 1 0 0 5", "stroke-linecap": "round" })]);
const WalletWidget = /* @__PURE__ */ defineComponent({
  __name: "WalletWidget",
  props: { crates: Object, hotkey: String },
  setup(props) {
    return () => {
      const cc = props.crates?.cc ?? null, out = cc === null && props.crates?.signedIn === false && props.hotkey;
      return createVNode("div", {
        class: "box-border flex h-full w-full items-center gap-2 overflow-hidden whitespace-nowrap bg-steel-950/80 px-3 leading-none",
        style: { border: "1px solid var(--accent-border, rgba(196,181,253,0.18))", boxShadow: "0 6px 18px rgba(0,0,0,0.5)", backdropFilter: "blur(6px)" },
        title: "Clawcoins"
      }, [
        createVNode(CoinIcon),
        out ? createVNode("span", { class: "text-[11px] text-white/70" }, \`CC: sign in, \${props.hotkey}\`) : createVNode("b", { class: "font-mono text-[13px] text-white" }, ccText(cc)),
        out ? null : createVNode("span", { class: "text-[10px] text-white/50" }, "CC")
      ]);
    };
  }
});
const CratesFrame = /* @__PURE__ */ defineComponent({
  __name: "CratesFrame",
  props: { crates: Object },
  emits: ["close"],
  setup(props, { emit }) {
    const act = (a) => void window.crackedClient.overlay.crates(a);
    return () => {
      const c = props.crates || {}, known = c.cc != null;
      return createVNode("div", { class: "pointer-events-auto absolute inset-0 text-white", style: { background: "#0d0a16" } }, [
        createVNode("div", { class: "flex items-center justify-between px-4", style: { height: "40px", borderBottom: "1px solid rgba(139,92,246,0.45)" } }, [
          createVNode("div", { class: "flex items-center gap-2 text-sm" }, [createVNode("b", null, "Crates"), createVNode("span", { class: "text-xs text-white/45" }, "main.dinoden.gg")]),
          createVNode("div", { class: "flex items-center gap-3" }, [
            c.signedIn === false ? createVNode("button", { type: "button", class: "btn !px-3 !py-1 text-xs", onClick: () => act("signIn") }, "Sign in with Steam") : null,
            known || c.signedIn !== false ? createVNode("div", { class: "flex items-center gap-1.5 text-sm", title: "Your Clawcoins" }, [createVNode(CoinIcon), createVNode("b", { class: "font-mono" }, ccText(c.cc)), createVNode("span", { class: "text-xs text-white/50" }, "CC")]) : null,
            createVNode("button", { type: "button", class: "btn btn-ghost !px-3 !py-1 text-xs", onClick: () => emit("close") }, [createVNode(X, { class: "h-3.5 w-3.5" }), createTextVNode(" Close (Esc)")])
          ])
        ]),
        c.panel === "ready" ? null : createVNode("div", { class: "absolute inset-x-0 top-1/2 text-center text-sm text-white/60" }, c.panel === "failed" ? [createVNode("div", { class: "mb-3" }, "The crates page could not be loaded."), createVNode("button", { type: "button", class: "btn !px-3 !py-1 text-xs", onClick: () => act("retry") }, "Try again")] : "Loading the crates\\u2026")
      ]);
    };
  }
});
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Overlay",`);
rep("ov", '      { key: "prime", label: "Prime Elder", get:', '      { key: "wallet", label: "Clawcoins", get: () => st.s.overlay.showWallet !== false, set: (v) => {\n        st.s.overlay.showWallet = v;\n      } },\n      { key: "prime", label: "Prime Elder", get:');
rep("ov", '      else if (id === "prime") st.s.overlay.showPrime = false;\n', '      else if (id === "prime") st.s.overlay.showPrime = false;\n      else if (id === "wallet") st.s.overlay.showWallet = false;\n');
rep("ov", "    const showNotifications = computed(", "    const showWallet = computed(() => st.s.overlay.showWallet !== false && (live.self.online || edit.value && live.self.server?.den));\n    const showNotifications = computed(");
rep("ov", "            showTracker.value ? (openBlock(), createBlock(_sfc_main$f, mergeProps({\n              key: 5,", `            showWallet.value ? (openBlock(), createBlock(_sfc_main$f, mergeProps({
              key: 8,
              id: "wallet",
              accent: accentFor("wallet"),
              colorable: colorable.value,
              label: "Clawcoins",
              placement: unref(st).s.overlay.placements.wallet,
              "edit-mode": edit.value,
              zoom: unref(st).s.overlay.scale,
              resizable: ""
            }, boxOf("wallet"), {
              "size-label": sizeLabel("wallet"),
              onSave: save,
              onGuides,
              onColor: setColor,
              onHide: hide,
              onResizeStart: resizeStart,
              onResize: resize
            }), {
              default: withCtx(() => [
                createVNode(WalletWidget, { crates: runtime.value.crates, hotkey: unref(st).s.hotkeys.crates?.label || "" }, null, 8, ["crates", "hotkey"])
              ]),
              _: 1
            }, 16, ["accent", "colorable", "placement", "edit-mode", "zoom", "size-label"])) : createCommentVNode("", true),
            showTracker.value ? (openBlock(), createBlock(_sfc_main$f, mergeProps({
              key: 5,`);
rep("ov", 'mode.value === "quests" ? (openBlock(), createBlock(_sfc_main$4, {', 'mode.value === "crates" ? (openBlock(), createBlock(CratesFrame, {\n          key: 9,\n          crates: runtime.value.crates,\n          onClose: closeMode\n        }, null, 8, ["crates"])) : mode.value === "quests" ? (openBlock(), createBlock(_sfc_main$4, {');
/* settings pages */
rep("idx", '          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {\n            key: "hotkeys.quests",', `          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.crates",
            modelValue: unref(st).s.hotkeys.crates,
            "onUpdate:modelValue": ($event) => unref(st).s.hotkeys.crates = $event,
            label: "Main site",
            hint: "main.dinoden.gg and den.dinoden.gg inside the game, with your Clawcoins."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.quests",`);
rep("idx", '          unref(live).self.server?.kind !== "den" ? (openBlock(), createBlock(_sfc_main$h, {\n            key: "overlay.showPrime",', `          unref(live).self.server?.den ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showWallet",
            modelValue: unref(st).s.overlay.showWallet !== false,
            "onUpdate:modelValue": ($event) => unref(st).s.overlay.showWallet = $event,
            label: "Clawcoins",
            hint: "Your CC balance. Open the main site once in game and sign in with Steam to see it."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.kind !== "den" ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showPrime",`);
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("crates ok");
