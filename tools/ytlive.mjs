// Yellowtones: only the map on M (no bars), and live data (position, growth, Prime Elder) as soon as the player is in game. Usage: node ytlive.mjs <src> (after rain.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
/* only the map */
rep("main", "/** Height of the overlay's own bar above the site map. */", `/** While shown in the overlay: without the site's own header and its Discord card. */
const YT_MAP_CSS = ".topbar, .hook { display: none !important; } .shell { grid-template-rows: 1fr !important; }";
/** Height of the overlay's own bar above the crates page. */`);
rep("main", `    if (this.map !== "ready" || !overlayWin || overlayWin.isDestroyed()) return;
    const [width, height] = overlayWin.getContentSize();
    this.view.setBounds({ x: 0, y: SITE_MAP_BAR, width, height: Math.max(1, height - SITE_MAP_BAR) });`, `    if (this.map !== "ready" || !overlayWin || overlayWin.isDestroyed()) return;
    const [width, height] = overlayWin.getContentSize();
    this.view.setBounds({ x: 0, y: 0, width, height });`);
rep("main", '    this.map = "ready";\n    this.layoutMap();\n', '    this.map = "ready";\n    if (!this.styled) {\n      this.styled = true;\n      this.view.webContents.insertCSS(YT_MAP_CSS).catch(() => {\n      });\n    }\n    this.layoutMap();\n');
rep("main", "      if (d.isMainFrame && !d.isSameDocument) broken = false;\n    });\n    wc.on(\"did-finish-load\"", "      if (!d.isMainFrame || d.isSameDocument) return;\n      broken = false;\n      if (this.view === view) this.styled = false;\n    });\n    wc.on(\"did-finish-load\"");
rep("main", "  loaded = false;\n  logged = ", "  loaded = false;\n  /** YT_MAP_CSS is in the loaded page. */\n  styled = false;\n  wasInWorld = false;\n  enteredAt = 0;\n  logged = ");
rep("ov", `      createVNode("div", { class: "flex items-center justify-between px-4", style: { height: "40px", borderBottom: "1px solid rgba(139,92,246,0.45)" } }, [
        createVNode("div", { class: "flex items-center gap-2 text-sm" }, [createVNode("b", null, "Yellowtones map"), createVNode("span", { class: "text-xs text-white/45" }, "yellowtones.com")]),
        createVNode("button", { type: "button", class: "btn btn-ghost !px-3 !py-1 text-xs", onClick: () => emit("close") }, [createVNode(X, { class: "h-3.5 w-3.5" }), createTextVNode(" Close (Esc)")])
      ]),
      props.loading`, "      props.loading");
rep("ov", '"Loading the Yellowtones map\\u2026")', '"Loading the Yellowtones map\\u2026 (Esc to close)")');
/* live data without opening the map */
rep("main", "const YT_IDLE_MS = 9e4;", "const YT_IDLE_MS = 9e4;\n/** After joining a server that may be Yellowtones: do not give up before this. */\nconst YT_JOIN_MS = 6e5;\nconst YT_ERROR_MS = 1e4;");
rep("main", `    if (!this.win) {
      if (now >= this.retryAt) this.open(false);
    } else if (now - this.lastMe > YT_IDLE_MS) {`, `    const inWorld = localPosition.inWorld, entered = inWorld && !this.wasInWorld;
    this.wasInWorld = inWorld;
    if (entered) {
      // Just joined: ask now. A fresh page asks for the dinosaur at once instead of once a minute.
      this.retryAt = 0;
      this.lastMe = this.enteredAt = now;
      if (this.win && !localPosition.dino) this.close();
    }
    const sv = localPosition.server(), maybeHere = inWorld && now - this.enteredAt < YT_JOIN_MS && !(sv.kind === "other" && sv.name);
    if (!this.win) {
      if (now >= this.retryAt) this.open(false);
    } else if (!maybeHere && now - this.lastMe > YT_IDLE_MS) {`);
rep("main", '    if (!needed) {\n      this.retryAt = 0;\n      return this.close();', '    if (!needed) {\n      this.retryAt = 0;\n      this.wasInWorld = false;\n      return this.close();');
rep("main", `    dbg.sendCommand("Network.enable").catch(() => {
    });
  }
  onAnswer(kind, status, body) {
    // Page open only`, `    dbg.sendCommand("Network.enable").catch(() => {
    });
    // The page only asks for live data while it is visible; a page in a window that was never shown counts as hidden.
    dbg.sendCommand("Emulation.setFocusEmulationEnabled", { enabled: true }).catch(() => {
    });
  }
  onAnswer(kind, status, body) {
    // Page open only`);
rep("main", "      broken = true;\n      this.failMap(text);", `      broken = true;
      this.failMap(text);
      if (this.view === view && !this.map && !this.signingIn) {
        this.retryAt = Date.now() + YT_ERROR_MS;
        this.close();
      }`);
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("ytlive ok");
