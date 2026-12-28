// On Yellowtones the full map (M) is the server's own map page, shown inside the overlay. Usage: node sitemap.mjs <src> (after layouts.mjs)
// The page runs unmodified in the user's own session; nothing is copied from the site.
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
fs.writeFileSync(path.join(S, "out/preload/site.js"), `"use strict";
// Tells the client when a text field of the page has the keyboard, so that typing does not trigger hotkeys.
const { ipcRenderer } = require("electron");
const isText = (el) => !!el?.matches?.("input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]), textarea, [contenteditable=true]");
window.addEventListener("focusin", (e) => ipcRenderer.send("site:typing", isText(e.target)), true);
window.addEventListener("focusout", () => ipcRenderer.send("site:typing", false), true);
`);
rep("main", 'const YT_RETRY_MS = 6e4;', 'const YT_RETRY_MS = 6e4;\nconst YT_MAP_TIMEOUT_MS = 15e3;\n/** Height of the overlay\'s own bar above the site map. */\nconst SITE_MAP_BAR = 40;');
rep("main", "  retryAt = 0;\n  logged = ", `  retryAt = 0;
  /** The page itself; it lives in \`win\` (hidden) and moves into the overlay while the map is open. */
  view = null;
  /** "" = map closed, "loading", "ready" (page shown in the overlay) or "failed" (the client's own map is used). */
  map = "";
  loaded = false;
  logged = `);
rep("main", `    const w = this.win;
    this.win = null;
    this.signingIn = false;
    if (w && !w.isDestroyed()) w.destroy();
  }
  supervise() {`, `    const w = this.win, v = this.view;
    this.detachMap();
    this.win = null;
    this.view = null;
    this.loaded = false;
    this.signingIn = false;
    if (v && !v.webContents.isDestroyed()) v.webContents.close();
    if (w && !w.isDestroyed()) w.destroy();
  }
  /** Full map opened on this server. */
  openMap() {
    if (this.signingIn || this.map) return;
    if (!this.win) this.open(false);
    this.map = "loading";
    this.mapSince = Date.now();
    if (this.loaded) this.attachMap();
  }
  closeMap() {
    if (!this.map) return;
    this.detachMap();
    this.map = "";
    this.lastMe = Date.now();
    hotkeys.setTypingFocus(false);
  }
  failMap(why) {
    if (this.map !== "loading") return;
    console.warn("[Yellowtones] map:", why);
    this.map = "failed";
    this.retryAt = Date.now() + YT_RETRY_MS;
    this.close();
    syncOverlay();
  }
  attachMap() {
    if (!this.view || !overlayWin || overlayWin.isDestroyed()) return;
    this.win.contentView.removeChildView(this.view);
    overlayWin.contentView.addChildView(this.view);
    this.map = "ready";
    this.layoutMap();
    this.view.webContents.focus();
    console.log("[Yellowtones] map shown");
    syncOverlay();
  }
  detachMap() {
    if (this.map !== "ready" || !this.view) return;
    this.map = "loading";
    if (overlayWin && !overlayWin.isDestroyed()) overlayWin.contentView.removeChildView(this.view);
    if (this.win && !this.win.isDestroyed()) {
      this.win.contentView.addChildView(this.view);
      this.fitView();
    }
  }
  layoutMap() {
    if (this.map !== "ready" || !overlayWin || overlayWin.isDestroyed()) return;
    const [width, height] = overlayWin.getContentSize();
    this.view.setBounds({ x: 0, y: SITE_MAP_BAR, width, height: Math.max(1, height - SITE_MAP_BAR) });
  }
  fitView() {
    if (!this.win || this.win.isDestroyed() || !this.view || this.map === "ready") return;
    const [width, height] = this.win.getContentSize();
    this.view.setBounds({ x: 0, y: 0, width, height });
  }
  supervise() {`);
rep("main", "    this.wasOn = on;\n    if (!on) return this.close();\n", `    this.wasOn = on;
    if (this.map) {
      if (live.self.online) {
        this.closeMap();
        return syncOverlay();
      }
      if (this.map === "loading" && now - this.mapSince > YT_MAP_TIMEOUT_MS) this.failMap("timeout");
      return;
    }
    if (!on) return this.close();
`);
rep("main", `    const win = new electron.BrowserWindow({
      width: 1100,
      height: 780,
      show: false,
      title: "Yellowtones",
      icon: iconPath(),
      autoHideMenuBar: true,
      webPreferences: { partition: "persist:yellowtones", sandbox: true, contextIsolation: true, nodeIntegration: false, backgroundThrottling: false }
    });
    this.win = win;
    const wc = win.webContents;
    wc.session.setPermissionRequestHandler((_wc, _p, cb) => cb(false));
`, `    const win = new electron.BaseWindow({
      width: 1100,
      height: 780,
      show: false,
      title: "Yellowtones",
      icon: iconPath(),
      autoHideMenuBar: true
    });
    const view = new electron.WebContentsView({
      webPreferences: { preload: path.join(__dirname, "../preload/site.js"), partition: "persist:yellowtones", sandbox: true, contextIsolation: true, nodeIntegration: false, backgroundThrottling: false }
    });
    this.win = win;
    this.view = view;
    this.loaded = false;
    win.contentView.addChildView(view);
    this.fitView();
    win.on("resize", () => this.fitView());
    const wc = view.webContents;
    // Only for the page's own "Copy invite link" button.
    wc.session.setPermissionRequestHandler((_wc, p, cb) => cb(p === "clipboard-sanitized-write"));
    wc.on("before-input-event", (e, input) => {
      if (!this.map || input.type !== "keyDown" || input.key !== "Escape") return;
      e.preventDefault();
      setOverlayMode("none");
    });
    let broken = false;
    wc.on("did-start-navigation", (d) => {
      if (d.isMainFrame && !d.isSameDocument) broken = false;
    });
    wc.on("did-finish-load", () => {
      // Also sent for the browser's own error page.
      if (this.view !== view || broken || !wc.getURL().startsWith(YT_ORIGIN + "/map")) return;
      this.loaded = true;
      if (this.map === "loading") this.attachMap();
    });
    wc.on("did-fail-load", (_e, code, text, _url, main) => {
      if (this.view !== view || !main || code === -3) return;
      broken = true;
      this.failMap(text);
    });
    wc.on("render-process-gone", (_e, d) => {
      if (this.view !== view) return;
      if (this.map === "ready") this.detachMap();
      if (this.map) this.failMap(d.reason);
      else this.close();
    });
`);
rep("main", 'ok = u.origin === YT_ORIGIN || u.protocol', 'ok = u.origin === YT_ORIGIN && (this.signingIn || /^\\/(map|api)(\\/|$)/.test(u.pathname)) || u.protocol');
rep("main", "    this.listen(win);\n", "    this.listen(win, wc);\n");
rep("main", "  listen(win) {\n    const dbg = win.webContents.debugger,", "  listen(win, wc) {\n    const dbg = wc.debugger,");
rep("main", "      this.win = null;\n      const cancelled", "      this.win = null;\n      this.view = null;\n      this.loaded = false;\n      if (!wc.isDestroyed()) wc.close();\n      const cancelled");
rep("main", "    win.loadURL(`${YT_ORIGIN}/map`)", "    wc.loadURL(`${YT_ORIGIN}/map`)");
rep("main", "  onAnswer(kind, status, body) {\n", "  onAnswer(kind, status, body) {\n    // Page open only for the map: the live position option is off.\n    if (!this.isOn()) return;\n");
rep("main", "      if (!win.isVisible()) win.show();\n    } else {\n      this.close();", "      if (!win.isVisible()) win.show();\n    } else if (this.map) {\n      // Signed out while the map is open: the page itself offers the sign-in.\n    } else {\n      this.close();");
/* overlay */
rep("main", "visible: !!overlayWin?.isVisible(), game: gameWindow.state };", "visible: !!overlayWin?.isVisible(), game: gameWindow.state, siteMap: yellowtonesLive.map };");
rep("main", '  overlayMode = mode;\n  if (mode !== "none") {', '  overlayMode = mode;\n  if (mode === "map" && localPosition.server().kind === "yellowtones") yellowtonesLive.openMap();\n  else yellowtonesLive.closeMap();\n  if (mode !== "none") {');
rep("main", "    if (overlayHwnd !== null) gameWindow.forceForeground(overlayHwnd);\n  } else {", "    if (overlayHwnd !== null) gameWindow.forceForeground(overlayHwnd);\n    if (yellowtonesLive.map === \"ready\") yellowtonesLive.view.webContents.focus();\n  } else {");
rep("main", '  overlayWin.on("blur", () => {', '  overlayWin.on("resize", () => yellowtonesLive.layoutMap());\n  overlayWin.on("blur", () => {');
rep("main", '  electron.ipcMain.on("hotkeys:typing",', '  electron.ipcMain.on("site:typing", (_e, v) => {\n    if (yellowtonesLive.map === "ready") hotkeys.setTypingFocus(!!v);\n  });\n  electron.ipcMain.on("hotkeys:typing",');
rep("ov", 'const _sfc_main = /* @__PURE__ */ defineComponent({\n  __name: "Overlay",', `const SiteMapFrame = /* @__PURE__ */ defineComponent({
  __name: "SiteMapFrame",
  props: { loading: Boolean },
  emits: ["close"],
  setup(props, { emit }) {
    return () => createVNode("div", { class: "pointer-events-auto absolute inset-0 text-white", style: { background: "#0d0a16" } }, [
      createVNode("div", { class: "flex items-center justify-between px-4", style: { height: "40px", borderBottom: "1px solid rgba(139,92,246,0.45)" } }, [
        createVNode("div", { class: "flex items-center gap-2 text-sm" }, [createVNode("b", null, "Yellowtones map"), createVNode("span", { class: "text-xs text-white/45" }, "yellowtones.com")]),
        createVNode("button", { type: "button", class: "btn btn-ghost !px-3 !py-1 text-xs", onClick: () => emit("close") }, [createVNode(X, { class: "h-3.5 w-3.5" }), createTextVNode(" Close (Esc)")])
      ]),
      props.loading ? createVNode("div", { class: "absolute inset-x-0 top-1/2 text-center text-sm text-white/60" }, "Loading the Yellowtones map\\u2026") : null
    ]);
  }
});
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Overlay",`);
rep("ov", '        mode.value === "map" ? (openBlock(), createBlock(_sfc_main$a, {', '        mode.value === "map" && ["loading", "ready"].includes(runtime.value.siteMap) ? (openBlock(), createBlock(SiteMapFrame, { key: 6, loading: runtime.value.siteMap === "loading", onClose: closeMode }, null, 8, ["loading"])) : mode.value === "map" ? (openBlock(), createBlock(_sfc_main$a, {');
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("sitemap ok");
