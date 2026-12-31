/** Place of the chat of the game in 1440p units from the lower left corner of its window: only the messages, the tabs above and the bar below stay free. */
const COVER = { x: 69, y: 1058, w: 794, h: 334 };
const COVER_PAGE = `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><style>
html,body{margin:0;height:100%;overflow:hidden;background:#100e17;color:#fff;font-family:"Segoe UI",sans-serif;cursor:default;user-select:none}
#l{box-sizing:border-box;height:100%;padding:.25em .6em .35em;overflow:hidden auto;line-height:1.36}#l::-webkit-scrollbar{width:.35em}#l::-webkit-scrollbar-thumb{background:#5b5670;border-radius:1em}
#l div{overflow-wrap:anywhere;margin-top:.22em}b{font-weight:600;color:#7fd3f0;margin-right:.5em}.o{color:#a9a6b5}
#n{position:absolute;right:1.2em;bottom:.4em;padding:.15em .7em;background:#3b2f63;font-size:.8em}#n[hidden]{display:none}</style><div id="l"></div><div id="n" hidden>Pi\u00f9 recenti in basso</div>`;
/** Runs in the page: all words go in as text. What the player is reading stays where it is, at the end it follows the new messages. */
const COVER_DRAW = (rows, size, note, down) => {
  const l = document.getElementById("l"), end = down || l.scrollHeight - l.scrollTop - l.clientHeight < 12, top = [...l.children].find((d) => d.dataset.id && d.offsetTop + d.offsetHeight > l.scrollTop), id = top?.dataset.id, was = top && top.offsetTop - l.scrollTop;
  document.body.style.fontSize = size + "px";
  l.replaceChildren(...rows.map((r) => {
    const d = document.createElement("div"), b = document.createElement("b"), s = document.createElement("span");
    d.dataset.id = r.id;
    b.textContent = r.name + ":";
    s.textContent = r.it || r.text;
    if (!r.it) s.className = "o";
    d.append(b, s);
    return d;
  }));
  if (note) {
    const d = document.createElement("div");
    d.className = "o";
    d.textContent = note;
    l.append(d);
  }
  const again = !end && [...l.children].find((d) => d.dataset.id === id);
  l.scrollTop = again ? again.offsetTop - was : l.scrollHeight;
  document.getElementById("n").hidden = l.scrollHeight - l.scrollTop - l.clientHeight < 12;
};
const COVER_SCROLL = (lines) => {
  const l = document.getElementById("l");
  l.scrollTop += lines * parseFloat(getComputedStyle(l).fontSize) * 1.58;
  document.getElementById("n").hidden = l.scrollHeight - l.scrollTop - l.clientHeight < 12;
};
/**
 * The Italian in place of the messages of the game, in its own window: pictures of the screen do not
 * contain it, so the reader still sees the chat below. Clicks go through to the game.
 */
const chatCover = {
  win: null,
  ready: false,
  drawn: "",
  wheelAt: 0,
  open() {
    if (this.win) return;
    const win = this.win = new electron.BrowserWindow({ width: 400, height: 200, show: false, frame: false, focusable: false, alwaysOnTop: true, skipTaskbar: true, resizable: false, movable: false, minimizable: false, maximizable: false, fullscreenable: false, hasShadow: false, thickFrame: false, backgroundColor: "#100e17", webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, backgroundThrottling: false } });
    win.setMenuBarVisibility(false);
    win.setContentProtection(true);
    win.setIgnoreMouseEvents(true);
    win.setAlwaysOnTop(true, "screen-saver");
    win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    win.webContents.on("will-navigate", (e) => e.preventDefault());
    win.on("closed", () => {
      if (this.win === win) this.win = null;
      this.ready = false;
      this.drawn = "";
    });
    win.loadURL("data:text/html;charset=utf-8," + encodeURIComponent(COVER_PAGE)).then(() => {
      this.ready = true;
      this.sync();
    }, () => {
    });
  },
  close() {
    this.win?.destroy();
    this.win = null;
    this.ready = false;
    this.drawn = "";
  },
  /** Only over a chat that was read and can be translated: otherwise the one of the game stays to be seen. */
  wanted() {
    const s = settings.get(), g = gameWindow.state;
    return !!chatIta.mod && chatIta.ready && !chatIta.error && chatIta.open && chatIta.lines().length > 0 && s.overlay.enabled && s.overlay.showChatIta !== false && g.found && !!g.bounds && (overlayMode === "write" || overlayMode === "none" && g.foreground && !gamePage.open());
  },
  async sync() {
    if (!chatIta.mod) return this.win && this.close();
    if (!this.win) return chatIta.ready && this.open();
    if (!this.ready) return;
    const win = this.win;
    if (!this.wanted()) {
      if (win.isVisible()) win.hide();
      return;
    }
    const g = gameWindow.state.bounds, p = chatIta.place, k = g.height / 1440 * p.s, at = { x: g.x + Math.round(p.x * g.height + COVER.x * k), y: g.y + Math.round(p.y * g.height + COVER.y * k), width: Math.round(COVER.w * k), height: Math.round(COVER.h * k) }, b = win.getBounds();
    if (b.x !== at.x || b.y !== at.y || b.width !== at.width || b.height !== at.height) win.setBounds(at);
    const rows = chatIta.lines().map((r) => ({ id: r.id, name: r.name, text: r.text, it: chatIta.cache.get(chatKey(r.text)) || r.it || "" })), down = !win.isVisible() || this.tab !== chatIta.tab, note = chatIta.webWait > Date.now() && rows.some((r) => !r.it) ? "Limite gratuito raggiunto, riprendo tra poco" : "", draw = JSON.stringify(rows) + k + note + chatIta.tab;
    if (draw !== this.drawn || down) {
      this.drawn = draw;
      this.tab = chatIta.tab;
      await win.webContents.executeJavaScript(`(${COVER_DRAW})(${JSON.stringify(rows)}, ${20 * k}, ${JSON.stringify(note)}, ${down})`).catch(() => this.drawn = "");
      if (this.win !== win || !this.wanted()) return;
    }
    if (!win.isVisible()) {
      win.showInactive();
      win.setAlwaysOnTop(true, "screen-saver");
    }
  },
  scroll(lines) {
    if (this.win?.isVisible() && Number.isFinite(lines)) this.win.webContents.executeJavaScript(`(${COVER_SCROLL})(${Math.max(-60, Math.min(60, lines))})`).catch(() => {
    });
  },
  /** The mouse wheel anywhere: only over the messages it is meant for them. */
  wheel(e) {
    if (!this.win?.isVisible() || e.direction === 4) return;
    const b = this.win.getBounds(), p = electron.screen.screenToDipPoint({ x: e.x, y: e.y });
    if (p.x < b.x || p.x >= b.x + b.width || p.y < b.y || p.y >= b.y + b.height) return;
    this.wheelAt = Date.now();
    this.scroll(Math.sign(e.rotation) * 3);
  }
};
