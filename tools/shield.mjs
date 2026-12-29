// Panels (F1, F5-F8, maps): what is clicked or typed in them never reaches the game, not even the click that closes them. Usage: node shield.mjs <src>
import fs from "node:fs"; import path from "node:path";
const f = path.join(process.argv[2], "out/main/index.js"); let t = fs.readFileSync(f, "utf8");
const rep = (a, b) => { const c = t.split(a).length - 1; if (c !== 1) throw new Error(`shield: expected 1, found ${c}: ${a.slice(0, 80)}`); t = t.replace(a, () => b); };
// When the mouse was last used, also for buttons that stay down.
rep("    const emitEv = (e) => {\n", "    const emitEv = (e) => {\n      if (e.type === \"mouse\") this.lastMouseAt = Date.now();\n");
rep("  lastKeyAt = 0;\n  /** Renderer reports", "  lastKeyAt = 0;\n  lastMouseAt = 0;\n  /** Renderer reports");
rep("    const foreground = fgAddr === gameAddr || this.overlayHwnds.has(fgAddr);\n", "    const foreground = fgAddr === gameAddr || this.overlayHwnds.has(fgAddr);\n    shield.watch(fgAddr === gameAddr);\n");
rep("  /** Native window handles of our own windows", `  inFront() {
    const fg = this.hwnd && fns.GetForegroundWindow();
    return !!fg && Number(fns.koffi.address(fg)) === Number(fns.koffi.address(this.hwnd));
  }
  /** Native window handles of our own windows`);
rep("function setOverlayMode(mode) {\n", String.raw`const SHIELD_QUIET_MS = 300;
const SHIELD_MAX_MS = 2e3;
const SHIELD_TRIES = 8;
/** Between the panels and the game. */
const shield = {
  timer: null,
  settling: null,
  tries: 0,
  /** A panel was opened. */
  open() {
    clearInterval(this.timer);
    this.timer = null;
    this.tries = 0;
  },
  /** Windows sometimes leaves the game in front when a panel opens: the keys would go there. */
  watch(gameInFront) {
    if (overlayMode === "none" || !gameInFront) return void (this.tries = 0);
    if (this.tries >= SHIELD_TRIES || !overlayWin || overlayWin.isDestroyed()) return;
    if (!this.tries++) console.log("[Overlay] the game was still in front of a panel");
    overlayWin.focus();
    if (overlayHwnd !== null) gameWindow.forceForeground(overlayHwnd);
    focusPanel();
  },
  /** A panel was closed: mouse and keyboard stay here until the click or key that closed it is over. */
  close() {
    clearInterval(this.timer);
    const since = Date.now(), held = () => hotkeys.pressed.has("key:" + (UiohookKey.Escape ?? 1)) || [...hotkeys.pressed].some((k) => k.startsWith("mouse:"));
    this.timer = setInterval(() => {
      const now = Date.now();
      if (now - since < SHIELD_MAX_MS && (held() || now - hotkeys.lastMouseAt < SHIELD_QUIET_MS)) return;
      clearInterval(this.timer);
      this.timer = null;
      this.release();
    }, 30);
  },
  release() {
    if (overlayMode !== "none" || !overlayWin || overlayWin.isDestroyed()) return;
    overlayWin.setIgnoreMouseEvents(true);
    // This brings up whatever window is next, so the game has to come after it: otherwise it loses the focus and the overlay hides.
    overlayWin.setFocusable(false);
    gameWindow.focusGame();
    this.settle();
  },
  /** Windows does not always do it at the first try: looks until the game stays in front. */
  settle() {
    clearInterval(this.settling);
    let ticks = 0, good = 0, tries = 0;
    const away = [UiohookKey.Alt, UiohookKey.AltRight, UiohookKey.Meta, UiohookKey.MetaRight].filter((c) => c !== void 0).map((c) => "key:" + c);
    this.settling = setInterval(() => {
      const front = gameWindow.inFront();
      good = front ? good + 1 : 0;
      // Alt+Tab or the Windows key: the user wants to leave the game.
      if (good >= 3 || ++ticks > 12 || overlayMode !== "none" || this.timer || away.some((k) => hotkeys.pressed.has(k))) return clearInterval(this.settling);
      if (front || tries >= 4) return;
      if (!tries++) console.log("[Overlay] the game was not in front after a panel, once more");
      gameWindow.focusGame();
    }, 50);
  }
};
function focusPanel() {
  if (yellowtonesLive.map === "ready") yellowtonesLive.view.webContents.focus();
  if (denSite.panel === "ready") denSite.view.webContents.focus();
  if (denHub.panel === "ready") denHub.view.webContents.focus();
}
function setOverlayMode(mode) {
`);
rep(`  if (mode !== "none") {
    overlayWin.setFocusable(true);`, `  if (mode !== "none") {
    shield.open();
    overlayWin.setFocusable(true);`);
rep(`    if (yellowtonesLive.map === "ready") yellowtonesLive.view.webContents.focus();
    if (denSite.panel === "ready") denSite.view.webContents.focus();
    if (denHub.panel === "ready") denHub.view.webContents.focus();
  } else {
    overlayWin.setIgnoreMouseEvents(true);
    overlayWin.setFocusable(false);
    overlayWin.blur();
    gameWindow.focusGame();
  }
`, `    focusPanel();
  } else shield.close();
`);
// Shown again while a panel was just closed: the shield decides.
rep('    if (overlayMode === "none") overlayWin.setIgnoreMouseEvents(true);\n  } else if (!shouldShow', '    if (overlayMode === "none" && !shield.timer) overlayWin.setIgnoreMouseEvents(true);\n  } else if (!shouldShow');
fs.writeFileSync(f, t); console.log("shield ok");
