// A map of the user's own as background of the minimap, the map of the client and The Dino Den's live map: mods/<name>/basemap/ with basemap.json, overview.webp and tiles <x>_<y>.webp. None comes with the client. Usage: node basemap.mjs <src>
import fs from "node:fs"; import path from "node:path";
const edit = (file, work) => {
  const f = path.join(process.argv[2], file); let t = fs.readFileSync(f, "utf8");
  work((a, b) => { const c = t.split(a).length - 1; if (c !== 1) throw new Error(`basemap: ${file}: expected 1, found ${c}: ${a.slice(0, 80)}`); t = t.replace(a, () => b); });
  fs.writeFileSync(f, t);
};
/* The folder of the mod: followed like its other files. */
edit("out/main/index.js", (rep) => {
  rep("  /** A page was loaded. */\n  async put(wc, part, first) {", String.raw`  /** Own map of the first mod that has one: { dir, url, x, y, width, height (world, cm), size, tile, cols, overview (pixels), sea, credit }, or null. */
  map: null,
  readMap() {
    this.map = null;
    for (const name of this.names()) {
      const dir = path.join(this.dir(), name, "basemap"), label = name + "/basemap", file = path.join(dir, "basemap.json");
      try {
        if (!fs.existsSync(file)) continue;
        const j = JSON.parse(fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "")), num = (k, min, max) => {
          if (!(Number.isFinite(j[k]) && j[k] >= min && j[k] <= max)) throw new Error('"' + k + '" is missing or wrong');
          return j[k];
        };
        const m = { x: num("x", -5e6, 5e6), y: num("y", -5e6, 5e6), width: num("width", 1e4, 1e7), height: num("height", 1e4, 1e7), size: num("size", 256, 32768), tile: num("tile", 64, 2048), overview: num("overview", 256, 4096) };
        if (!fs.existsSync(path.join(dir, "overview.webp"))) throw new Error("overview.webp is missing");
        this.map = { ...m, dir, cols: Math.ceil(m.size / m.tile), sea: /^#[0-9a-f]{6}$/i.test(j.sea) ? j.sea : "#0b2651", credit: typeof j.credit === "string" ? j.credit.slice(0, 60) : "", url: require("node:url").pathToFileURL(dir).href + "/", stamp: fs.statSync(file).mtimeMs };
        this.note(label + " loaded");
        return;
      } catch (e) {
        this.note(label + " not used: " + e.message);
      }
    }
  },
  /** What the pages are told: never where it is on this PC. */
  mapFor(site) {
    if (!this.map) return null;
    const { dir, url, ...m } = this.map;
    return site ? m : { ...m, url };
  },
  tellMap() {
    const was = JSON.stringify(this.map);
    this.readMap();
    if (JSON.stringify(this.map) === was) return;
    for (const wc of electron.webContents.getAllWebContents()) {
      if (wc.isDestroyed()) continue;
      const part = this.pages.get(wc)?.part;
      if (part) wc.send("mods:map", this.mapFor(part !== "app" && part !== "overlay"));
    }
  },
  /** A page was loaded. */
  async put(wc, part, first) {`);
  rep('      out.push(name);\n      for (const part of MOD_PARTS)', '      out.push(name);\n      try {\n        out.push(fs.statSync(path.join(this.dir(), name, "basemap", "basemap.json")).mtimeMs);\n      } catch {\n      }\n      for (const part of MOD_PARTS)');
  rep("      this.applied = now;\n", "      this.applied = now;\n      this.tellMap();\n");
  rep('    setInterval(() => this.check(), 1500);\n', '    this.readMap();\n    setInterval(() => this.check(), 1500);\n');
  rep("function registerIpc() {\n", String.raw`function registerIpc() {
  // The own map of the user: only the page of the live map and the client's own pages ask for it.
  const ownPage = (e) => !!e.sender && [mainWin, overlayWin].some((w) => w && !w.isDestroyed() && w.webContents === e.sender);
  const denMap = (e) => denHub.view?.webContents === e.sender && e.senderFrame === e.sender.mainFrame && new URL(e.senderFrame.url).origin === HUB_ORIGIN;
  electron.ipcMain.handle("mods:map", (e) => ownPage(e) ? mods.mapFor(false) : denMap(e) ? mods.mapFor(true) : null);
  electron.ipcMain.handle("mods:map-image", async (e, name) => {
    if (!denMap(e) || !mods.map || typeof name !== "string" || !/^(overview|\d{1,3}_\d{1,3})$/.test(name)) return null;
    return fs.promises.readFile(path.join(mods.map.dir, name + ".webp")).catch(() => null);
  });
`);
});
edit("out/preload/index.js", (rep) => rep('electron.contextBridge.exposeInMainWorld("crackedClient", api);', String.raw`/** The own map of the user (see mods), now and whenever it changes. */
api.mods.onMap = (cb) => {
  let told = false;
  const h = (_e, m) => {
    told = true;
    cb(m);
  };
  electron.ipcRenderer.on("mods:map", h);
  electron.ipcRenderer.invoke("mods:map").then((m) => told || !m || cb(m)).catch(() => {
  });
  return () => electron.ipcRenderer.removeListener("mods:map", h);
};
electron.contextBridge.exposeInMainWorld("crackedClient", api);`));
/* Minimap: the same coordinates as before, only the picture has its own place in them. */
edit("out/renderer/assets/SocialHub-Bs_qHbVL.js", (rep) => {
  rep("function pixelsPerMeter(imageSize) {", String.raw`/** Own map of the user with its place in the coordinates of worldToImage: u, v, w, h. */
let mmOwn = null;
const mmOwnUsers = /* @__PURE__ */ new Set();
function mmOwnPlace(m) {
  if (!m) return null;
  const a = worldToImage(m.x, m.y), b = worldToImage(m.x + m.width, m.y + m.height);
  return { ...m, u: a.u, v: a.v, w: b.u - a.u, h: b.v - a.v };
}
window.crackedClient?.mods?.onMap?.((m) => {
  mmOwn = mmOwnPlace(m);
  for (const f of mmOwnUsers) f();
});
function pixelsPerMeter(imageSize) {`);
  rep("      img = getSharedImage(assetUrl(MINIMAP_IMAGE_PATH));", '      img = getSharedImage(mmOwn ? `${mmOwn.url}overview.webp?${mmOwn.stamp}` : assetUrl(MINIMAP_IMAGE_PATH));');
  rep("      return assetUrl(MINIMAP_TILES_PATH);", "      return mmOwn ? mmOwn.url.slice(0, -1) : assetUrl(MINIMAP_TILES_PATH);");
  rep("      tiles = { ...MINIMAP_TILES_DEFAULT, base, images: /* @__PURE__ */ new Map(), order: [] };\n", "      tiles = { ...MINIMAP_TILES_DEFAULT, base, images: /* @__PURE__ */ new Map(), order: [] };\n      if (mmOwn) return void Object.assign(tiles, { size: mmOwn.size, tile: mmOwn.tile, cols: mmOwn.cols });\n");
  rep("        const N = img.naturalWidth;\n        const NH = img.naturalHeight || N;\n", "        // An own map covers another part of the world: N is what the whole of the usual coordinates measures in its pixels.\n        const own = mmOwn, IN = img.naturalWidth, N = own ? IN / own.w : IN;\n        const NH = own ? IN : img.naturalHeight || N;\n");
  rep("        ctx.translate(-cx, -cy);\n        ctx.imageSmoothingEnabled = true;", "        ctx.translate(-cx, -cy);\n        const stretch = own ? own.h / own.w : 1, mx = own ? cx - own.u * N : cx, my = own ? (cy - own.v * N) / stretch : cy;\n        if (own) {\n          ctx.translate(own.u * N, own.v * N);\n          ctx.scale(1, stretch);\n        }\n        ctx.imageSmoothingEnabled = true;");
  rep("        drawMapLayer(ctx, drawable, N, NH, cx, cy, scale, reach);\n", "        drawMapLayer(ctx, drawable, IN, NH, mx, my, scale, reach * 1.01);\n");
  rep("          const r = N / tiles.size;", "          const r = IN / tiles.size;");
  rep("Math.floor((cx - reach) / r / t)), x1 = Math.min(tiles.cols - 1, Math.floor((cx + reach) / r / t));", "Math.floor((mx - reach) / r / t)), x1 = Math.min(tiles.cols - 1, Math.floor((mx + reach) / r / t));");
  rep("Math.floor((cy - reach) / r / t)), y1 = Math.min(tiles.cols - 1, Math.floor((cy + reach) / r / t));", "Math.floor((my - reach * 1.01) / r / t)), y1 = Math.min(tiles.cols - 1, Math.floor((my + reach * 1.01) / r / t));");
  rep('      ctx.fillStyle = "rgba(11, 9, 18, 0.85)";\n      ctx.fillRect(0, 0, size, size);\n      const rot =', '      ctx.fillStyle = mmOwn ? mmOwn.sea : "rgba(11, 9, 18, 0.85)";\n      ctx.fillRect(0, 0, size, size);\n      const rot =');
  rep("      loadImage();\n      ensureTiles();\n      draw();\n    });\n    onBeforeUnmount(() => {\n      offMouse?.();", "      mmOwnUsers.add(ownChanged);\n      loadImage();\n      ensureTiles();\n      draw();\n    });\n    const ownChanged = () => {\n      loadImage();\n      ensureTiles();\n    };\n    onBeforeUnmount(() => {\n      mmOwnUsers.delete(ownChanged);\n      offMouse?.();");
});
/* Map of the client: may be moved and zoomed out as far as the own map goes. */
edit("out/renderer/assets/overlay-R-SB6i0q.js", (rep) => {
  rep("const CCM_FULL = 10192;", String.raw`/** Own map of the user as a layer, with its place in the coordinates of the map: u, v, w, h. */
const ccmOwn = ref(null);
window.crackedClient?.mods?.onMap?.((m) => {
  if (!m) return void (ccmOwn.value = null);
  const a = worldToImage(m.x, m.y), b = worldToImage(m.x + m.width, m.y + m.height), have = [];
  for (let y = 0; y < m.cols; y++) for (let x = 0; x < m.cols; x++) have.push(x + "_" + y);
  // Frozen: not turned into something reactive down to the last tile.
  ccmOwn.value = Object.freeze({ url: m.url, sea: m.sea, credit: m.credit, u: a.u, v: a.v, w: b.u - a.u, h: b.v - a.v, m: { w: m.size, h: m.size, tile: m.tile, cols: m.cols, rows: m.cols, overview: m.overview, overviewH: m.overview, haveSet: new Set(have) } });
});
const ccmExtent = () => {
  const o = ccmOwn.value;
  return o ? { u0: Math.min(0, o.u), v0: Math.min(0, o.v), u1: Math.max(1, o.u + o.w), v1: Math.max(1, o.v + o.h) } : { u0: 0, v0: 0, u1: 1, v1: 1 };
};
const CCM_FULL = 10192;`);
  rep("      const def = CCM_LAYERS[key];\n", '      const def = key === "own" ? ccmOwn.value : CCM_LAYERS[key];\n');
  // As far out as all of the map is on the screen, not further.
  rep("      const fit = Math.log2(Math.max(200, Math.min(view.W, view.H) * 0.92) / CCM_FULL);\n      return Math.min(-4, fit);", "      const e = ccmExtent();\n      return Math.log2(Math.max(200, Math.min(view.W / (e.u1 - e.u0), view.H / (e.v1 - e.v0)) * 0.98) / CCM_FULL);");
  rep("      view.u = Math.min(1, Math.max(0, view.u));\n      view.v = Math.min(1, Math.max(0, view.v));", "      // Far out all of the map stays on the screen; the closer, the nearer its edge may come to the middle.\n      const e = ccmExtent(), t = Math.min(1, Math.max(0, view.z - minZoom())), s = scale();\n      const at = (p, from, to, half, pad = 0) => {\n        const a = Math.min(to - half, from + half), b = Math.max(a, to - half, from + half - pad);\n        return Math.min(b + (to - b) * t, Math.max(a + (from - a) * t, p));\n      };\n      // Not below the list on the left, if there is room beside it.\n      const list = sidebarOpen.value ? 350 : 0;\n      view.u = at(view.u, e.u0, e.u1, view.W / 2 / s, (e.u1 - e.u0) * s + list <= view.W ? list / s : 0);\n      view.v = at(view.v, e.v0, e.v1, view.H / 2 / s);");
  rep("        if (me && (Math.abs(me.u - view.u) > 1e-7 || Math.abs(me.v - view.v) > 1e-7)) {\n          view.u = me.u;\n          view.v = me.v;\n          baseDirty = true;\n        }", "        if (me) {\n          const { u, v } = view;\n          view.u = me.u;\n          view.v = me.v;\n          clampView();\n          if (Math.abs(u - view.u) > 1e-7 || Math.abs(v - view.v) > 1e-7) baseDirty = true;\n          else view.u = u, view.v = v;\n        }");
  rep("    function drawLayer(ctx, img, s, o) {", "    function drawLayer(ctx, img, s, o, sh = s) {");
  rep("kx = mip.w / s, ky = mip.h / s;", "kx = mip.w / s, ky = mip.h / sh;");
  rep("    function drawTiled(ctx, L, s, o) {", "    function drawTiled(ctx, L, s, o, sh = s) {");
  rep("drawLayer(ctx, L.ov, s, o);", "drawLayer(ctx, L.ov, s, o, sh);");
  rep("const sx = s / m.w, sy = s / m.h, T = m.tile;\n      const a = toUV(0, 0), b = toUV(view.W, view.H);", "const sx = s / m.w, sy = sh / m.h, T = m.tile;\n      const a = { u: -o.x / s, v: -o.y / sh }, b = { u: (view.W - o.x) / s, v: (view.H - o.y) / sh };");
  rep("      ctx.fillStyle = CCM_SEA;\n", "      const own = ccmOwn.value;\n      ctx.fillStyle = own ? own.sea : CCM_SEA;\n");
  rep("      drawTiled(ctx, layers.base, s, o);\n      if (showWater.value) {\n        ctx.globalAlpha = 0.8;", "      if (own) drawTiled(ctx, layers.own ||= makeLayer(\"own\"), s * own.w, { x: o.x + own.u * s, y: o.y + own.v * s }, s * own.h);\n      else drawTiled(ctx, layers.base ||= makeLayer(\"base\"), s, o);\n      if (showWater.value) {\n        ctx.globalAlpha = own ? 0.45 : 0.8;");
  rep('      layers.base = makeLayer("base");\n', "");
  rep("    let ro = null;\n    onMounted(() => {\n      layers.water", '    // A map put into the folder, changed or taken away while this one is open.\n    watch(ccmOwn, () => {\n      const L = layers.own;\n      delete layers.own;\n      if (L) {\n        for (const im of L.tiles.values()) im.src = "";\n        L.ov.src = "";\n      }\n      view.tz = Math.max(minZoom(), view.tz);\n      clampView();\n      baseDirty = overDirty = true;\n    });\n    const whole = () => {\n      const e = ccmExtent();\n      return [(e.u0 + e.u1) / 2, (e.v0 + e.v1) / 2, minZoom()];\n    };\n    let ro = null;\n    onMounted(() => {\n      layers.water');
  rep("      if (!me) {\n        flyTo(0.5, 0.5, minZoom());", "      if (!me) {\n        flyTo(...whole());");
  rep("      follow.value = false;\n      flyTo(0.5, 0.5, minZoom());", "      follow.value = false;\n      flyTo(...whole());");
  rep("      } else {\n        view.z = view.tz = minZoom();\n      }", "      } else {\n        [view.u, view.v] = whole();\n        view.z = view.tz = minZoom();\n      }");
  rep('style: { filter: CCM_BASE_FILTER } }),', 'style: { filter: ccmOwn.value ? "none" : CCM_BASE_FILTER } }),\n          ccmOwn.value?.credit ? V("div", { style: { position: "absolute", right: "80px", bottom: "26px", zIndex: 3, pointerEvents: "none", font: "600 11px/1 Rajdhani, sans-serif", color: "rgba(255,255,255,.7)", textShadow: "0 1px 2px #000" } }, ccmOwn.value.credit) : null,');
});
/* The Dino Den's live map: drawn below its markers. The stage itself moves by a share of its own size, so that what lies further west can be scrolled to and the zoom of the page stays right. */
edit("out/preload/site.js", (rep) => {
  rep("  const zoom = (v, deltaY, clientX, clientY) =>", String.raw`  let ownMap = null, ownBox = null, ownTiles = new Map(), ownNext = 0;
  const OWN_TILES = 60;
  const ownStyle = document.createElement("style");
  const ownRect = () => ({ x: (ownMap.x - MAP.x) / MAP.size, y: (ownMap.y - MAP.y) / MAP.size, w: ownMap.width / MAP.size, h: ownMap.height / MAP.size });
  /** How far the stage is moved, as a share of its size. */
  const ownShift = () => ownMap ? { x: Math.max(0, -ownRect().x), y: Math.max(0, -ownRect().y) } : { x: 0, y: 0 };
  const ownDrop = () => {
    for (const c of ownTiles.values()) c.width = 0;
    ownTiles = new Map();
    ownBox?.remove();
    ownBox = null;
  };
  const ownImage = async (name, c, side) => {
    const m = ownMap, bytes = await ipcRenderer.invoke("mods:map-image", name);
    if (!bytes || m !== ownMap) return false;
    const b = await createImageBitmap(new Blob([bytes], { type: "image/webp" }));
    c.width = side || b.width;
    c.height = side || b.height;
    c.getContext("2d").drawImage(b, 0, 0, c.width, c.height);
    b.close();
    return true;
  };
  const ownSet = (m) => {
    ownDrop();
    ownMap = m;
    const r = ownMap && ownRect(), s = ownShift(), pc = (v) => (v * 100).toFixed(4) + "%";
    ownStyle.textContent = !ownMap ? "" : "html.cc-base .lm-stage { transform: translate(" + pc(s.x) + ", " + pc(s.y) + "); } html.cc-base .lm-viewport { background: " + ownMap.sea + " !important; } html.cc-base .lm-map { visibility: hidden !important; } html.cc-base .lm-tiles { display: none !important; } .cc-own { position: absolute; pointer-events: none; left: " + pc(r.x) + "; top: " + pc(r.y) + "; width: " + pc(r.w) + "; height: " + pc(r.h) + "; } .cc-own canvas { position: absolute; left: 0; top: 0; width: 100%; height: 100%; }";
    document.documentElement?.setAttribute("data-cc-shift", s.x + "," + s.y);
    ownDraw();
  };
  const ownDraw = () => {
    if (!ownMap || !document.documentElement) return void document.documentElement?.classList.remove("cc-base");
    const stage = document.querySelector(".lm-stage"), v = stage?.closest(".lm-viewport");
    if (!v || !location.pathname.startsWith("/map")) return;
    if (!ownStyle.isConnected) document.head.append(ownStyle);
    if (!ownBox) {
      const m = ownMap, box = ownBox = document.createElement("div"), c = document.createElement("canvas");
      box.className = "cc-own";
      box.append(c);
      // The map of the page stays until this one is there.
      ownImage("overview", c).then((ok) => ok && m === ownMap && document.documentElement.classList.add("cc-base")).catch(() => {
      });
    }
    if (ownBox.parentNode !== stage) stage.prepend(ownBox);
    const r = ownBox.getBoundingClientRect(), p = v.getBoundingClientRect(), n = ownMap.size / ownMap.tile, side = r.width / n;
    // The overview is sharp enough up to its own size.
    if (r.width * (window.devicePixelRatio || 1) <= ownMap.overview * 1.05) return;
    const at = (a, b, from, size) => [Math.max(0, Math.floor((a - from) / size)), Math.min(ownMap.cols - 1, Math.floor((b - from) / size))];
    const [x0, x1] = at(p.left, p.right, r.left, side), [y0, y1] = at(p.top, p.bottom, r.top, r.height / n);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const key = x + "_" + y;
      let c = ownTiles.get(key);
      if (c) ownTiles.delete(key);
      else {
        c = document.createElement("canvas");
        c.width = c.height = 1;
        // A hair larger: no seams between two of them.
        c.style.cssText = "left:" + x / n * 100 + "%;top:" + y / n * 100 + "%;width:calc(" + 100 / n + "% + .6px);height:calc(" + 100 / n + "% + .6px)";
        ownBox.append(c);
        ownImage(key, c).catch(() => {
        });
      }
      ownTiles.set(key, c);
    }
    for (const [key, c] of ownTiles) {
      if (ownTiles.size <= OWN_TILES) break;
      ownTiles.delete(key);
      c.width = 0;
      c.remove();
    }
  };
  document.addEventListener("scroll", () => {
    if (ownMap && !ownNext) ownNext = requestAnimationFrame(() => {
      ownNext = 0;
      ownDraw();
    });
  }, { capture: true, passive: true });
  // Only the live map page: told by the client when it is there.
  const ownAsk = () => ipcRenderer.invoke("mods:map").then(ownSet).catch(() => {
  });
  ipcRenderer.on("mods:map", (_e, m) => ownSet(m));
  void ownAsk();
  // "Find me" and the drops of the page scroll to a place of the stage as if it began at 0.
  webFrame.executeJavaScript("(() => { const f = Element.prototype.scrollTo; Element.prototype.scrollTo = function (o, ...a) { const h = document.documentElement; if (o && typeof o === 'object' && h.classList.contains('cc-base') && this.classList.contains('lm-viewport')) { const s = this.querySelector('.lm-stage'), d = (h.getAttribute('data-cc-shift') || '0,0').split(',').map(Number); if (s) o = { ...o, left: (o.left || 0) + s.offsetLeft + s.offsetWidth * d[0], top: (o.top || 0) + s.offsetTop + s.offsetHeight * d[1] }; } return f.call(this, o, ...a); }; })()").catch(() => {
  });
  const zoomPage = (v, deltaY, clientX, clientY) =>`);
  rep("  // Own marker and group: moved by the client's live data", String.raw`  /** The place under the pointer stays there: the page itself forgets that a narrow map is centred. */
  let aim = null;
  /** Is all of the map (A1 to H8 and what an own map shows around it) on the screen, also when it is k times as large? */
  const whole = (v, k = 1) => {
    const s = v.querySelector(".lm-stage"), all = ownMap ? Math.max(ownRect().w, ownRect().h) : 1;
    return s.offsetHeight * k * all <= v.clientHeight + 4 && s.offsetWidth * k * all <= v.clientWidth + 4;
  };
  const zoom = (v, deltaY, clientX, clientY) => {
    // That is as far out as it goes.
    if (deltaY > 0 && whole(v)) return;
    const stage = v.querySelector(".lm-stage"), a = stage.getBoundingClientRect(), t = performance.now();
    // As long as the map is too narrow to be moved, the place is only remembered.
    if (!aim || t - aim.t > 1500 || Math.hypot(clientX - aim.x, clientY - aim.y) > 4) aim = { x: clientX, y: clientY, u: (clientX - a.left) / a.width, w: (clientY - a.top) / a.height };
    aim.t = t;
    const { u, w } = aim;
    zoomPage(v, deltaY, clientX, clientY);
    setTimeout(() => {
      const b = stage.getBoundingClientRect();
      if (b.width === a.width) return;
      v.scrollLeft += b.left + u * b.width - clientX;
      v.scrollTop += b.top + w * b.height - clientY;
      ownDraw();
    });
  };
  // Own marker and group: moved by the client's live data`);
  rep('const { ipcRenderer } = require("electron");', 'const { ipcRenderer, webFrame } = require("electron");');
  rep("    const v = view(e), r = v?.getBoundingClientRect();\n    down =", "    const v = view(e), r = v?.getBoundingClientRect();\n    aim = null;\n    down =");
  rep("    draw();\n    drawLive();\n    if (now) refresh();", "    draw();\n    drawLive();\n    ownDraw();\n    if (now) refresh();");
  rep("|| fitted === v) return;\n    const r = v.getBoundingClientRect();", ") return;\n    const r = v.getBoundingClientRect();");
  rep("    if (s.offsetHeight * 1.15 <= v.clientHeight && s.offsetWidth * 1.15 <= v.clientWidth) zoom(", "    // Never smaller than the screen allows, however it got there.\n    if (whole(v, 1.17)) zoom(");
  rep("    else fitted = v;\n", "    else if (fitted !== v && !whole(v) && s.offsetWidth > 400) zoom(v, 1, r.x + r.width / 2, r.y + r.height / 2);\n    else fitted = v;\n");
  rep('  window.addEventListener("wheel", (e) => {\n    const v = view(e);\n', '  // The other ways the page has to zoom out.\n  const stop = (e) => {\n    e.preventDefault();\n    e.stopImmediatePropagation();\n  };\n  window.addEventListener("click", (e) => {\n    const v = document.querySelector(".lm-viewport");\n    if (v && e.target?.closest?.(".lm-zoom button[aria-label=\'Zoom out\']") && whole(v)) stop(e);\n    // "Fit the map to the screen": all of it.\n    if (e.target?.closest?.(".lm-zoom-v")) fitted = null;\n  }, true);\n  window.addEventListener("keydown", (e) => {\n    const v = document.querySelector(".lm-viewport");\n    if (v && e.key === "-" && !isText(e.target) && whole(v)) stop(e);\n    if (e.key === "0" && !isText(e.target)) fitted = null;\n  }, true);\n  window.addEventListener("wheel", (e) => {\n    const v = view(e);\n    if (v && e.isTrusted && e.ctrlKey && e.deltaY > 0 && whole(v)) return stop(e);\n');
  rep("    if (!(u >= 0 && u <= 1 && w >= 0 && w <= 1)) return;", "    const e0 = ownMap ? ownRect() : { x: 0, y: 0, w: 1, h: 1 };\n    if (!(u >= Math.min(0, e0.x) && u <= Math.max(1, e0.x + e0.w) && w >= Math.min(0, e0.y) && w <= Math.max(1, e0.y + e0.h))) return;");
});
console.log("basemap ok");
