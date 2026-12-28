// The Dino Den: den.dinoden.gg as a second tab of the F1 panel, and its live map on M (a button switches between it and the client's own map, the choice is kept). Usage: node denhub.mjs <src> (after fastvitals.mjs)
// The site runs unmodified in the user's own session (only a style sheet that leaves the map alone on screen). The user signs in there with Discord or Steam.
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", pre: "out/preload/index.js", site: "out/preload/site.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
/* page: a click on the live map is a ping, the wheel zooms */
T.site += `
// The Dino Den's live map: click = waypoint of the minimap, right click = clear, wheel = zoom.
if (location.origin === "https://den.dinoden.gg") {
  const MAP = { x: -506654, y: -606540, size: 1113692 };
  const view = (e) => location.pathname.startsWith("/map") && e.target?.closest?.(".lm-viewport");
  let pin = null, down = null, fitted = null, shown = null;
  const draw = () => {
    const stage = document.querySelector(".lm-stage");
    let el = stage?.querySelector(".cc-pin");
    if (!stage || !pin) return el?.remove();
    if (!el) {
      el = document.createElement("span");
      el.className = "cc-pin";
      el.style.cssText = "position:absolute;z-index:3;width:14px;height:14px;box-sizing:border-box;border-radius:50%;background:#f59e0b;border:3px solid #1a1206;outline:2px solid #f59e0b;transform:translate(-50%,-50%);pointer-events:none";
      stage.append(el);
    }
    el.style.left = (pin.x - MAP.x) / MAP.size * 100 + "%";
    el.style.top = (pin.y - MAP.y) / MAP.size * 100 + "%";
  };
  const zoom = (v, deltaY, clientX, clientY) => v.dispatchEvent(new WheelEvent("wheel", { deltaY, clientX, clientY, ctrlKey: true, bubbles: true, cancelable: true }));
  ipcRenderer.on("site:pin", (_e, p) => {
    pin = p;
    draw();
  });
  setInterval(() => {
    if (document.hidden || !location.pathname.startsWith("/map")) return;
    draw();
    // The server the page itself has selected.
    const name = document.querySelector(".lm-srv.on .nm")?.textContent.trim() || "";
    if (name && name !== shown) ipcRenderer.send("site:server", shown = name);
    // Starts as large as the screen allows.
    const v = document.querySelector(".lm-viewport"), s = v?.querySelector(".lm-stage");
    if (!s || !document.documentElement.classList.contains("cc-map") || fitted === v) return;
    const r = v.getBoundingClientRect();
    if (s.offsetHeight * 1.15 <= v.clientHeight && s.offsetWidth * 1.15 <= v.clientWidth) zoom(v, -1, r.x + r.width / 2, r.y + r.height / 2);
    else fitted = v;
  }, 250);
  window.addEventListener("wheel", (e) => {
    const v = view(e);
    if (!v || !e.isTrusted || e.ctrlKey || !e.deltaY) return;
    e.preventDefault();
    e.stopPropagation();
    fitted = v;
    zoom(v, e.deltaY, e.clientX, e.clientY);
  }, { capture: true, passive: false });
  window.addEventListener("pointerdown", (e) => {
    const v = view(e), r = v?.getBoundingClientRect();
    down = v && e.isTrusted && e.button === 0 && !e.target.closest("button, a") && e.clientX < r.left + v.clientLeft + v.clientWidth && e.clientY < r.top + v.clientTop + v.clientHeight ? { x: e.clientX, y: e.clientY, v } : null;
  }, true);
  window.addEventListener("pointerup", (e) => {
    const d = down, r = d?.v.querySelector(".lm-stage")?.getBoundingClientRect();
    down = null;
    if (!r || Math.hypot(e.clientX - d.x, e.clientY - d.y) >= 6) return;
    const u = (e.clientX - r.left) / r.width, w = (e.clientY - r.top) / r.height;
    if (!(u >= 0 && u <= 1 && w >= 0 && w <= 1)) return;
    pin = { x: u * MAP.size + MAP.x, y: w * MAP.size + MAP.y };
    ipcRenderer.send("site:waypoint", "set", pin);
    draw();
  }, true);
  window.addEventListener("contextmenu", (e) => {
    if (!view(e)) return;
    e.preventDefault();
    pin = null;
    ipcRenderer.send("site:waypoint", "clear", null);
    draw();
  }, true);
}
`;
/* main */
rep("main", "const denSite = new DenSite();\n", `const denSite = new DenSite();
const HUB_ORIGIN = "https://den.dinoden.gg";
/** Closed for longer than this: the page is unloaded. */
const HUB_KEEP_MS = 6e4;
/** Only the map, over the whole panel. Without the map (signed out, hidden) the page stays as it is. */
const HUB_MAP_CSS = \`
body:has(.lm-sec) :is(.hdr, .ftr, .drawer, .lm-hero, .lm-stats, .lm-foot, .lm-legend) { display: none !important; }
.lm-sec { position: fixed !important; inset: 0 !important; z-index: 40; margin: 0 !important; padding: 8px 0 !important; overflow: hidden; background: #0b0f0d; }
html:has(.lm-sec) { overflow: hidden !important; }
.lm-sec .lm-right button:has(+ .lm-ring) { display: none !important; }
/* The map always follows the server the user plays on: no links to the others, no panel that only says where the drops are. */
.lm-sec :is(.lm-dp-where, .lm-dp-box:has(.lm-dp-others)), .lm-sec .lm-dp:has(.lm-dp-off), .lm-sec:has(.lm-dp-off) .lm-dropbtn { display: none !important; }
.lm-sec .lm-main:has(.lm-dp-off) { grid-template-columns: minmax(0, 1fr) !important; }
.lm-sec .lm-wrap { max-width: none !important; width: auto !important; margin: 0 !important; padding: 0 10px !important; }
.lm-sec .lm-card { padding: 8px !important; }
.lm-sec .lm-viewport { height: calc(100vh - 84px); max-height: none !important; }
.lm-sec .lm-stage { margin: 0 auto; }
.lm-sec .lm-dp { top: 0 !important; max-height: calc(100vh - 16px) !important; }
\`;
/** The Dino Den's player site: second tab of the F1 panel, and its live map on M. */
class DenHub {
  timer = null;
  win = null;
  view = null;
  /** "map" (M) or "site" (F1). */
  where = "";
  /** "" = closed, "loading", "ready" (page shown in the overlay) or "failed". */
  panel = "";
  /** What the page was opened for: "site" or "map:EU2". */
  page = "";
  /** Server the map page really shows, as it says itself. */
  shown = "";
  /** Where the user was on the site. */
  last = "/";
  /** Tab of the F1 panel. */
  tab = "crates";
  loaded = false;
  signingIn = false;
  since = 0;
  idleAt = 0;
  liveMap() {
    return settings.get().general.denLiveMap !== false;
  }
  /** "EU#2" -> "EU2", as in the address of the map. */
  server() {
    const m = /\\\\b([A-Z]{2})\\\\s*#?\\\\s*(\\\\d{1,2})\\\\b/i.exec(live.self.serverName || localPosition.server().name || "");
    return m ? m[1].toUpperCase() + Number(m[2]) : "";
  }
  runtime() {
    return { panel: this.panel, where: this.where, tab: this.tab, server: this.server(), shown: this.shown };
  }
  /** Called whenever the overlay's mode changes. */
  follow(mode) {
    const den = !!localPosition.server().den;
    if (mode === "map" && den && this.liveMap()) this.openPanel("map");
    else if (mode === "crates" && this.tab === "site") this.openPanel("site");
    else this.closePanel();
  }
  act(action) {
    if (action === "map:live" || action === "map:client") settings.patch("general", { denLiveMap: action === "map:live" });
    else if (action === "tab:site" || action === "tab:crates") this.tab = action.slice(4);
    else if (action === "retry") this.closePanel();
    else return;
    this.follow(overlayMode);
    if (overlayMode === "crates" && this.tab === "crates") denSite.openPanel();
    else denSite.closePanel();
    if (!this.panel && !denSite.panel && overlayMode !== "none") overlayWin?.webContents.focus();
    syncOverlay();
  }
  openPanel(where) {
    const page = where === "map" ? "map:" + this.server() : "site";
    if (this.panel && this.panel !== "failed" && this.page === page) return;
    this.closePanel();
    if (this.signingIn) this.close();
    this.where = where;
    this.panel = "loading";
    this.since = Date.now();
    if (!this.timer) this.timer = setInterval(() => this.supervise(), 1e3);
    if (this.win && this.page === page && this.onServer()) {
      if (this.loaded) this.attach();
      return;
    }
    this.page = page;
    this.shown = "";
    const url = HUB_ORIGIN + (where === "site" ? this.last : "/map" + (this.server() ? "?server=" + this.server() : ""));
    if (!this.win) return this.open(url);
    this.loaded = false;
    this.view.webContents.loadURL(url).catch(() => {
    });
  }
  /** The user may have picked another server on the page. */
  onServer() {
    return this.where !== "map" || !this.shown || !this.server() || this.shown === this.server();
  }
  onShown(name) {
    this.shown = String(name).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
    if (this.where === "map") console.log("[Den hub] page shows", this.shown, "playing on", this.server() || "?");
    syncOverlay();
  }
  closePanel() {
    if (!this.panel) return;
    this.detach();
    this.panel = "";
    this.where = "";
    this.idleAt = Date.now();
    hotkeys.setTypingFocus(false);
  }
  stop() {
    clearInterval(this.timer);
    this.timer = null;
    this.close();
  }
  close() {
    const w = this.win, v = this.view;
    this.detach();
    this.win = null;
    this.view = null;
    this.page = "";
    this.loaded = false;
    this.signingIn = false;
    if (v && !v.webContents.isDestroyed()) v.webContents.close();
    if (w && !w.isDestroyed()) w.destroy();
  }
  /** The live map falls back to the client's own one, the F1 tab offers to try again. */
  fail(why) {
    console.warn("[Den hub]", why);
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
    this.sendPin();
    if (this.where === "map") console.log("[Den hub] live map shown", this.server());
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
  /** The waypoint may come from the client's own map. */
  async sendPin() {
    const v = this.view, p = await overlayWin.webContents.executeJavaScript("window.ccmWaypointWorld?.() ?? null").catch(() => null);
    if (v && v === this.view && !v.webContents.isDestroyed()) v.webContents.send("site:pin", p);
  }
  /** Discord or Steam sign-in, in a normal window with a title bar. */
  signIn(url) {
    if (this.signingIn) return;
    const back = overlayMode;
    setOverlayMode("none");
    this.close();
    this.signingIn = true;
    this.back = back;
    this.open(url);
    this.win.setAlwaysOnTop(true);
    this.win.center();
    this.win.show();
    this.win.focus();
  }
  supervise() {
    if (this.signingIn) return;
    const now = Date.now();
    if (this.panel) {
      if (this.panel === "loading" && now - this.since > DEN_LOAD_MS) this.fail("timeout");
      // The server became known, or changed, with the map open.
      else if (this.panel === "ready" && this.where === "map" && this.server() && this.page !== "map:" + this.server()) {
        this.openPanel("map");
        syncOverlay();
      }
      return;
    }
    if (this.win && (now - this.idleAt > HUB_KEEP_MS || !gameWindow.state.found)) this.close();
  }
  open(url) {
    const win = new electron.BaseWindow({
      width: 1100,
      height: 820,
      show: false,
      title: "The Dino Den: sign in",
      icon: iconPath(),
      autoHideMenuBar: true
    });
    const view = new electron.WebContentsView({
      webPreferences: { preload: path.join(__dirname, "../preload/site.js"), partition: "persist:den-site", sandbox: true, contextIsolation: true, nodeIntegration: false }
    });
    this.win = win;
    this.view = view;
    this.loaded = false;
    win.contentView.addChildView(view);
    this.fit();
    win.on("resize", () => this.fit());
    const wc = view.webContents;
    wc.setAudioMuted(true);
    // Full screen would resize the overlay itself.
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
    const here = () => {
      try {
        const u = new URL(wc.getURL());
        return u.origin === HUB_ORIGIN && !u.pathname.startsWith("/auth/") ? u : null;
      } catch {
        return null;
      }
    };
    const seen = () => {
      const u = here();
      if (u && this.view === view && this.page === "site") this.last = u.pathname + u.search;
    };
    wc.on("did-navigate", seen);
    wc.on("did-navigate-in-page", (_e, _url, main) => main && seen());
    wc.on("dom-ready", () => {
      // Also sent for the browser's own error page.
      if (this.view !== view || broken || !here()) return;
      if (this.signingIn) {
        // Back on the site: signed in.
        console.log("[Den hub] sign-in finished");
        const back = this.back;
        this.close();
        if (back === "map" || back === "crates") setOverlayMode(back);
        return;
      }
      if (this.page.startsWith("map:")) {
        wc.insertCSS(HUB_MAP_CSS).catch(() => {
        });
        wc.executeJavaScript('document.documentElement.classList.add("cc-map")').catch(() => {
        });
      }
      this.loaded = true;
      if (this.panel === "loading") this.attach();
      else this.sendPin();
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
      if (to.startsWith(HUB_ORIGIN + "/") && !to.startsWith(HUB_ORIGIN + "/auth/")) void wc.loadURL(to).catch(() => {
      });
      else if (/^https:\\\\/\\\\//i.test(to)) void electron.shell.openExternal(to);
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
        if (u.origin === HUB_ORIGIN) {
          if (this.signingIn || !/^\\\\/auth\\\\/(discord|steam)/.test(u.pathname)) return;
          // "Sign in" on the page itself.
          e.preventDefault();
          return setImmediate(() => this.signIn(u.href));
        }
        if (this.signingIn && /(^|\\\\.)(dinoden\\\\.gg|discord\\\\.com|steamcommunity\\\\.com|steampowered\\\\.com)$/.test(u.hostname)) return;
        if (this.panel === "ready") void electron.shell.openExternal(u.href);
      }
      e.preventDefault();
    };
    wc.on("will-navigate", guard);
    wc.on("will-redirect", guard);
    win.on("closed", () => {
      if (this.win !== win) return;
      this.win = null;
      this.view = null;
      this.page = "";
      this.loaded = false;
      this.signingIn = false;
      if (!wc.isDestroyed()) wc.close();
    });
    wc.loadURL(url).catch(() => {
    });
  }
}
const denHub = new DenHub();
`.replaceAll("\\\\", "\\"));
rep("main", '  if (mode === "crates") denSite.openPanel();\n  else denSite.closePanel();\n', '  if (mode === "crates" && denHub.tab === "crates") denSite.openPanel();\n  else denSite.closePanel();\n  denHub.follow(mode);\n');
rep("main", '    if (denSite.panel === "ready") denSite.view.webContents.focus();\n', '    if (denSite.panel === "ready") denSite.view.webContents.focus();\n    if (denHub.panel === "ready") denHub.view.webContents.focus();\n');
rep("main", "crates: denSite.runtime(), rain:", "crates: denSite.runtime(), hub: denHub.runtime(), rain:");
rep("main", "    denSite.layout();\n", "    denSite.layout();\n    denHub.layout();\n");
rep("main", "    denSite.stop();\n", "    denSite.stop();\n    denHub.stop();\n");
rep("main", 'if (e.sender !== yellowtonesLive.view?.webContents || !', 'if (![yellowtonesLive.view?.webContents, denHub.view?.webContents].includes(e.sender) || !');
rep("main", '  electron.ipcMain.on("site:typing",', '  electron.ipcMain.on("site:server", (e, name) => {\n    if (e.sender === denHub.view?.webContents) denHub.onShown(name);\n  });\n  electron.ipcMain.on("site:typing",');
rep("main", 'if (yellowtonesLive.map === "ready" || denSite.panel === "ready") hotkeys', 'if (yellowtonesLive.map === "ready" || denSite.panel === "ready" || denHub.panel === "ready") hotkeys');
rep("main", '  electron.ipcMain.handle("overlay:crates", (_e, action) => {\n', '  electron.ipcMain.handle("overlay:hub", (_e, action) => denHub.act(action));\n  electron.ipcMain.handle("overlay:crates", (_e, action) => {\n    if (action === "signIn") denHub.tab = "crates";\n');
rep("pre", '    crates: (action) => electron.ipcRenderer.invoke("overlay:crates", action),\n', '    crates: (action) => electron.ipcRenderer.invoke("overlay:crates", action),\n    hub: (action) => electron.ipcRenderer.invoke("overlay:hub", action),\n');
/* overlay: F1 tabs, bar above the live map, button on the client's own map */
rep("ov", "function ccmSiteWaypoint({ op, x, y }) {", `window.ccmWaypointWorld = () => ccmWaypoint ? ccmImageToWorld(ccmWaypoint.u, ccmWaypoint.v) : null;
function ccmSiteWaypoint({ op, x, y }) {`);
rep("ov", 'const CratesFrame = /* @__PURE__ */ defineComponent({\n  __name: "CratesFrame",\n  props: { crates: Object },', `const hubAct = (a) => void window.crackedClient.overlay.hub(a);
const HubTab = (label, on, action) => createVNode("button", { type: "button", class: "px-3 text-sm", style: { height: "40px", borderBottom: on ? "2px solid #a78bfa" : "2px solid transparent", color: on ? "#fff" : "rgba(255,255,255,0.55)", fontWeight: on ? 700 : 500 }, onClick: () => on || hubAct(action) }, label);
const LiveMapFrame = /* @__PURE__ */ defineComponent({
  __name: "LiveMapFrame",
  props: { hub: Object },
  emits: ["close"],
  setup(props, { emit }) {
    return () => createVNode("div", { class: "pointer-events-auto absolute inset-0 text-white", style: { background: "#0d0a16" } }, [
      createVNode("div", { class: "flex items-center justify-between px-4", style: { height: "40px", borderBottom: "1px solid rgba(139,92,246,0.45)" } }, [
        createVNode("div", { class: "flex items-center gap-2 text-sm" }, [createVNode("b", null, "Live map"), createVNode("b", { style: { color: "#a78bfa" } }, props.hub.shown || props.hub.server || ""), props.hub.shown && props.hub.server ? createVNode("span", { class: "text-xs", style: { color: props.hub.shown === props.hub.server ? "#4ade80" : "#fbbf24" } }, props.hub.shown === props.hub.server ? "your server" : \`you are on \${props.hub.server}\`) : null, createVNode("span", { class: "text-xs text-white/45" }, \`click = ping, right click = clear, wheel = zoom\`)]),
        createVNode("div", { class: "flex items-center gap-3" }, [
          createVNode("button", { type: "button", class: "btn !px-3 !py-1 text-xs", title: "M opens the client's own map from now on", onClick: () => hubAct("map:client") }, "Switch to client map"),
          createVNode("button", { type: "button", class: "btn btn-ghost !px-3 !py-1 text-xs", onClick: () => emit("close") }, [createVNode(X, { class: "h-3.5 w-3.5" }), createTextVNode(" Close (Esc)")])
        ])
      ]),
      props.hub.panel === "ready" ? null : createVNode("div", { class: "absolute inset-x-0 top-1/2 text-center text-sm text-white/60" }, "Loading the live map\\u2026")
    ]);
  }
});
const CratesFrame = /* @__PURE__ */ defineComponent({
  __name: "CratesFrame",
  props: { crates: Object, hub: Object },`);
rep("ov", 'const c = props.crates || {}, known = c.cc != null;', 'const c = props.crates || {}, hub = props.hub || {}, site = hub.tab === "site", panel = site ? hub.panel : c.panel, known = c.cc != null;');
rep("ov", '          createVNode("div", { class: "flex items-center gap-2 text-sm" }, [createVNode("b", null, "Crates"), createVNode("span", { class: "text-xs text-white/45" }, "main.dinoden.gg")]),', '          createVNode("div", { class: "flex items-center gap-1" }, [HubTab("Main", !site, "tab:crates"), HubTab("The Den", site, "tab:site"), createVNode("span", { class: "ml-2 text-xs text-white/45" }, site ? "den.dinoden.gg" : "main.dinoden.gg")]),');
rep("ov", '            c.signedIn === false ? createVNode("button"', '            c.signedIn === false && !site ? createVNode("button"');
rep("ov", '        c.panel === "ready" ? null :', '        panel === "ready" ? null :');
rep("ov", 'c.panel === "failed" ? [createVNode("div", { class: "mb-3" }, "The crates page could not be loaded."), createVNode("button", { type: "button", class: "btn !px-3 !py-1 text-xs", onClick: () => act("retry") }, "Try again")] : "Loading the crates\\u2026")', 'panel === "failed" ? [createVNode("div", { class: "mb-3" }, "The page could not be loaded."), createVNode("button", { type: "button", class: "btn !px-3 !py-1 text-xs", onClick: () => site ? hubAct("retry") : act("retry") }, "Try again")] : site ? "Loading den.dinoden.gg\\u2026" : "Loading main.dinoden.gg\\u2026")');
rep("ov", '          crates: runtime.value.crates,\n          onClose: closeMode\n        }, null, 8, ["crates"])', '          crates: runtime.value.crates,\n          hub: runtime.value.hub,\n          onClose: closeMode\n        }, null, 8, ["crates", "hub"])');
rep("ov", ': mode.value === "map" ? (openBlock(), createBlock(_sfc_main$a, {', ': mode.value === "map" && runtime.value.hub?.where === "map" && ["loading", "ready"].includes(runtime.value.hub.panel) ? (openBlock(), createBlock(LiveMapFrame, { key: 11, hub: runtime.value.hub, onClose: closeMode }, null, 8, ["hub"])) : mode.value === "map" ? (openBlock(), createBlock(_sfc_main$a, {');
rep("ov", '                V("button", { type: "button", class: "ccm-map-btn-ghost ccm-btn-sm", title: "Close (Esc)"', '                props.self.server?.den ? V("button", { type: "button", class: "ccm-map-btn-ghost ccm-btn-sm", title: "The Dino Den\'s live map; M opens it from now on", onClick: () => window.crackedClient.overlay.hub("map:live") }, "Live map") : null,\n                V("button", { type: "button", class: "ccm-map-btn-ghost ccm-btn-sm", title: "Close (Esc)"');
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("den hub ok");
