// The overlay is out of the way while the game's own page (Tab: Status Report, Group, Mutations, Nest) is open. Usage: node tabhide.mjs <src> (after names.mjs, before redesign.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", ps: "out/main/screenreader.ps1" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 110)}`); T[k] = T[k].split(a).join(b); };

/* reader: two long bright lines, the bottom of the frame and the top of the bar with "Back" */
rep("ps", "  public static double Growth() {\n", `  static bool Line(Color c) { return c.G > 150 && c.B > 150 && c.B - c.R > 40 && c.G - c.R > 35; }
  // 0: no page of the game is open, 1: only the bar with "Back", 2: the frame of the Tab page.
  public static int Page() {
    using (Bitmap b = Grab(W / 2.0, -1200, 1284, 2400, 48, 1200, 48)) {
      int frame = 0, bar = 0, n = 0;
      for (int x = 20; x < 1180; x += 29) {
        n++;
        if (Line(b.GetPixel(x, 2)) || Line(b.GetPixel(x, 26)) || Line(b.GetPixel(x, 46))) continue;
        if (Line(b.GetPixel(x, 13)) || Line(b.GetPixel(x, 14))) frame++;
        if (Line(b.GetPixel(x, 37)) || Line(b.GetPixel(x, 38)) || Line(b.GetPixel(x, 39))) bar++;
      }
      return frame > n * 0.6 ? 2 : bar > n * 0.6 ? 1 : 0;
    }
  }
  public static double Growth() {
`);
rep("ps", "$o.open = [SR]::PanelOpen(); Emit $o", "$o.open = [SR]::PanelOpen(); $o.page = [SR]::Page(); Emit $o");
rep("ps", "$nextHud = 0; $nextPanel = 0;", "$page = 0; $pageAt = 0; $nextHud = 0; $nextPanel = 0;");
rep("ps", "    if (-not $HudOnly -and $now -ge $nextPanel", "    $p = [SR]::Page()\n    if ($p -ne $page -or ($p -and $now - $pageAt -ge 1000)) { $page = $p; $pageAt = $now; Emit @{ t = 'page'; page = $p } }\n    if (-not $HudOnly -and $now -ge $nextPanel");

rep("main", "class LocalPosition extends node_events.EventEmitter {", `/** The key hides the overlay at once; if the page is not on the screen by then, it comes back. */
const PAGE_GUESS_MS = 900;
const PAGE_STALE_MS = 5e3;
/** Whether the game's own page (Tab) is open: the overlay would cover it. */
const gamePage = {
  seen: 0,
  at: 0,
  guessUntil: 0,
  timer: null,
  open() {
    const now = Date.now();
    return !!this.seen && now - this.at < PAGE_STALE_MS || now < this.guessUntil;
  },
  update(page) {
    if (page && !this.seen || !page && this.seen) console.log("[Overlay] game page " + (page ? "open" : "closed"));
    this.seen = page;
    this.at = Date.now();
    if (page) this.guessUntil = 0;
    this.sync();
  },
  /** Tab was pressed in the game. */
  key() {
    if (this.open() || !localPosition.reader || !localPosition.readerReady) return;
    this.guessUntil = Date.now() + PAGE_GUESS_MS;
    this.sync();
  },
  sync() {
    clearTimeout(this.timer);
    const now = Date.now(), until = Math.max(this.guessUntil, this.seen ? this.at + PAGE_STALE_MS : 0);
    if (until > now) this.timer = setTimeout(() => this.sync(), until - now + 5);
    const open = this.open();
    if (open === this.was) return;
    this.was = open;
    syncOverlay();
  },
  was: false
};
class LocalPosition extends node_events.EventEmitter {`);
rep("main", "  onMessage(m) {\n    if (live.self.online) {\n", `  onMessage(m) {
    if (m.t === "ready") this.readerReady = true;
    if (m.t === "page") {
      // The icons cannot be seen behind the page: that is not leaving the server.
      if (m.page === 2 && this.inWorld) {
        this.goneSince = 0;
        this.statsAt = Date.now();
      }
      return gamePage.update(m.page);
    }
    if (live.self.online) {
`);
rep("main", "      this.look(seen);\n", "      if (seen || gamePage.seen !== 2) this.look(seen);\n");
rep("main", "(den ? o.showVitals !== false : o.otherServers !== false);", "(den || o.otherServers !== false);");
rep("main", "    this.reader = child;\n    let buf", "    this.reader = child;\n    this.readerReady = false;\n    let buf");
rep("main", "    this.reader = null;\n    if (child) child.kill();\n", "    this.reader = null;\n    if (child) child.kill();\n    if (gamePage.seen) gamePage.update(0);\n");
rep("main", "      this.reader = null;\n      this.failures++;\n", "      this.reader = null;\n      this.failures++;\n      if (gamePage.seen) gamePage.update(0);\n");
rep("main", "(g.foreground || overlayMode !== \"none\");\n  if (g.bounds) {", "(g.foreground && !gamePage.open() || overlayMode !== \"none\");\n  if (g.bounds) {");
rep("main", "    if (!e.down || suppressed) return;\n", "    if (e.down && e.type === \"key\" && e.code === UiohookKey.Tab && !this.chatOpen && !this.typingFocus && overlayMode === \"none\" && gameWindow.state.foreground && ![UiohookKey.Alt, UiohookKey.AltRight, UiohookKey.Meta].some((c) => this.pressed.has(\"key:\" + c))) gamePage.key();\n    if (!e.down || suppressed) return;\n");
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("tabhide ok");
