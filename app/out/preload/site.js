"use strict";
// Tells the client when a text field of the page has the keyboard, so that typing does not trigger hotkeys.
const { ipcRenderer, webFrame } = require("electron");
const isText = (el) => !!el?.matches?.("input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]), textarea, [contenteditable=true]");
window.addEventListener("focusin", (e) => ipcRenderer.send("site:typing", isText(e.target)), true);
window.addEventListener("focusout", () => ipcRenderer.send("site:typing", false), true);

// Yellowtones map: tells the client which marker was placed, clicked or deleted.
if (location.origin === "https://yellowtones.com" && location.pathname.startsWith("/map")) {
  const read = () => {
    try {
      const l = JSON.parse(localStorage.getItem("yt-map-markers") || "[]");
      return Array.isArray(l) ? l.filter((m) => m && Number.isFinite(m.x) && Number.isFinite(m.y)) : [];
    } catch {
      return [];
    }
  };
  let known = read();
  const send = (op, m) => ipcRenderer.send("site:waypoint", op, m ? { x: m.x, y: m.y } : null);
  // One click on the map is enough, like on the client's own map (a drag is not a click).
  let down = null, clicked = false;
  const onMap = (e) => e.isTrusted && e.button === 0 && !!e.target?.matches?.("canvas[data-map]");
  window.addEventListener("pointerdown", (e) => {
    down = onMap(e) ? { x: e.clientX, y: e.clientY } : null;
    // With a card open the page would only close it: closed first, so every click counts.
    const card = down && document.querySelector("[data-card]");
    if (card && !card.hidden) [...card.querySelectorAll("button")].find((b) => b.textContent.trim() === "\u00d7")?.click();
  }, true);
  window.addEventListener("click", (e) => {
    clicked = onMap(e) && !!down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6;
  }, true);
  const check = () => {
    const spot = clicked;
    clicked = false;
    const now = read(), added = now.filter((m) => !known.some((k) => k.id === m.id)), gone = known.filter((k) => !now.some((m) => m.id === k.id));
    known = now;
    for (const m of gone) send("remove", m);
    if (added.length) return send("set", added[added.length - 1]);
    // A place on the map or an existing marker (its card has a Delete button) was clicked.
    const card = document.querySelector("[data-card]");
    if (!card || card.hidden || !spot && !card.querySelector(".card-actions .btn--light")) return;
    const at = /Lat (-?[\d,]+) \u00b7 Long (-?[\d,]+)/.exec(card.querySelector(".card-where")?.textContent || "");
    if (!at) return;
    const [y, x] = at.slice(1).map((v) => Number(v.replace(/,/g, "")));
    const m = now.find((k) => Math.round(k.x) === x && Math.round(k.y) === y);
    if (m || spot) send("set", m || { x, y });
  };
  const later = () => setTimeout(check, 60);
  for (const e of ["click", "pointerup", "keyup"]) window.addEventListener(e, later, true);
  window.addEventListener("contextmenu", (e) => {
    if (!e.target?.matches?.("canvas[data-map]")) return;
    e.preventDefault();
    send("clear");
  }, true);
}

/* The group, from the client's own live data. */
const ICONS = {
  health: ["#e5604f", 1, "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"],
  stamina: ["#84c46c", 1, "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"],
  growth: ["#c4b5fd", 0, "M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4M5 21h14"],
  hunger: ["#e6a551", 0, "M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23m-7.11-2.92-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59"],
  thirst: ["#5cb0ea", 0, "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05zM12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"]
};
const make = (cls, text, ...kids) => {
  const e = document.createElement("span");
  e.className = cls;
  if (text) e.textContent = text;
  e.append(...kids);
  return e;
};
const icon = (k) => {
  const NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path"), [color, fill, d] = ICONS[k];
  for (const [a, v] of Object.entries({ viewBox: "0 0 24 24", fill: fill ? color : "none", stroke: color, "stroke-width": 2.6, "stroke-linecap": "round", "stroke-linejoin": "round" })) s.setAttribute(a, v);
  p.setAttribute("d", d);
  s.append(p);
  return s;
};
const statsOf = (s, values) => {
  const bars = ["health", "stamina"].filter((k) => s[k] != null).map((k) => {
    const fill = make("");
    fill.style.cssText = "width:" + s[k] + "%;background:" + (s[k] <= 20 ? "#ff4d4d" : ICONS[k][0]);
    return make("cc-bar", "", icon(k), make("cc-track", "", fill), ...values ? [make("cc-val", String(s[k]))] : []);
  });
  const nums = ["growth", "hunger", "thirst"].filter((k) => s[k] != null).map((k) => make("cc-num" + (k !== "growth" && s[k] <= 20 ? " low" : ""), "", icon(k), make("", s[k] + "%")));
  return make("cc-stats", "", ...bars, make("cc-nums", "", ...nums));
};
let panelLook = "";
/** List of the whole group at the side of the map. */
const drawGroup = (rows) => {
  let el = document.querySelector(".cc-group");
  const look = JSON.stringify(rows || []);
  if (el?.isConnected ? look === panelLook : !rows?.length) return;
  panelLook = look;
  if (!rows?.length) return el.remove();
  if (!el) document.body.append(el = make("cc-group" + (location.origin === "https://den.dinoden.gg" ? "" : " right")));
  el.replaceChildren(make("cc-group-head", "", make("", "Group"), make("cc-count", String(rows.length))), ...rows.map((r) => {
    const row = make("cc-row" + (r.dead ? " dead" : ""), "", make("cc-row-name", "", make("", r.name || "Group member"), ...r.me && r.name !== "You" ? [make("cc-you", "you")] : [], ...r.dead ? [make("cc-you", "dead")] : []));
    if (!r.dead) row.append(r.stats ? statsOf(r.stats, true) : make("cc-none", "No stats received"));
    return row;
  }));
};
let groupRows = null;
ipcRenderer.on("site:live", (_e, d) => {
  groupRows = d?.rows || null;
  drawGroup(groupRows);
});
// The page may rebuild itself.
setInterval(() => !document.hidden && groupRows && drawGroup(groupRows), 1e3);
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
  let ownMap = null, ownBox = null, ownTiles = new Map(), ownNext = 0;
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
  const zoomPage = (v, deltaY, clientX, clientY) => v.dispatchEvent(new WheelEvent("wheel", { deltaY, clientX, clientY, ctrlKey: true, bubbles: true, cancelable: true }));
  /** The place under the pointer stays there: the page itself forgets that a narrow map is centred. */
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
  // Own marker and group: moved by the client's live data, not by the refresh of the page.
  const pct = (v, from) => ((v - from) / MAP.size * 100).toFixed(3) + "%";
  let now = null;
  const mates = new Map();
  const MM_TELEPORT_UNITS = 3e4;
  const MM_IV_MIN = 40;
  const MM_IV_MAX = 4e3;
  const MM_MAX_SPEED = 6;
  const MM_EXTRAP = 1.6;
  const MM_CORRECT_MS = 380;
  const MM_TURN_MS = 110;
  const MM_EPS_UNITS = 3;
  const MM_PRESCALE_MAX = 4096;
  function mmAngleDiff(a, b) {
    let d = b - a;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }
  function mmTrack() {
    return { vx: 0, vy: 0, ex: 0, ey: 0, ta0: 0, stamp: void 0, sx: 0, sy: 0, ta: 0, fx: 0, fy: 0, fa: 0, px: 0, py: 0, pa: 0, t0: 0, T: 1e3, x: 0, y: 0, a: 0, lf: 0, last: 0, iv: 1e3, init: false };
  }
  function mmSnap(tr, x, y, a, now) {
    tr.sx = tr.fx = tr.px = tr.x = x;
    tr.sy = tr.fy = tr.py = tr.y = y;
    tr.ta = tr.fa = tr.pa = tr.a = a;
    tr.t0 = tr.ta0 = tr.last = tr.lf = now;
  }
  /** `stamp`: when the message came in, if known: the same place in a new message means standing still. */
  function mmPush(tr, x, y, a, now, stamp) {
    if (!tr.init) {
      mmSnap(tr, x, y, a, now);
      tr.vx = tr.vy = tr.ex = tr.ey = 0;
      tr.stamp = stamp;
      tr.init = true;
      return;
    }
    const same = Math.abs(x - tr.sx) + Math.abs(y - tr.sy) < 1, news = stamp !== void 0 && stamp !== tr.stamp;
    tr.stamp = stamp;
    // Nothing new about the movement: let it go on.
    if (same && !news && Math.abs(mmAngleDiff(tr.ta, a)) < 1e-3) return;
    if (Math.hypot(x - tr.x, y - tr.y) > MM_TELEPORT_UNITS) {
      mmSnap(tr, x, y, a, now);
      tr.vx = tr.vy = tr.ex = tr.ey = 0;
      return;
    }
    mmGlide(tr, now);
    tr.fa = tr.pa;
    tr.ta = a;
    tr.ta0 = now;
    // Only the view was turned.
    if (same && !news) return;
    const dt = now - tr.last;
    tr.last = now;
    if (dt < 4 * tr.iv && dt < 6e3) tr.iv = Math.min(MM_IV_MAX, Math.max(MM_IV_MIN, tr.iv * 0.75 + dt * 0.25));
    // Messages come a little early or late: the usual pause gives a steadier speed than the last one.
    const span = Math.max(MM_IV_MIN, dt > 2 * tr.iv || dt < tr.iv / 3 ? dt : (dt + tr.iv) / 2);
    const vx = same || dt > 6e3 ? 0 : (x - tr.sx) / span, vy = same || dt > 6e3 ? 0 : (y - tr.sy) / span;
    // Same direction as before: evened out. Turned, started or stopped: at once.
    const v = Math.hypot(vx, vy), w = Math.hypot(tr.vx, tr.vy), k = v && w && (vx * tr.vx + vy * tr.vy) / (v * w) > 0.9 && v > w * 0.6 && v < w * 1.7 ? 0.6 : 1;
    tr.vx += (vx - tr.vx) * k;
    tr.vy += (vy - tr.vy) * k;
    tr.sx = x;
    tr.sy = y;
    tr.t0 = now;
    const lead = mmLead(tr, 0);
    tr.ex = tr.px - x - tr.vx * lead;
    tr.ey = tr.py - y - tr.vy * lead;
  }
  /** How far ahead of the last message, in ms: as long as the next one is not late. Then back to the last known place: the player has stopped. */
  function mmLead(tr, age) {
    const top = Math.min(tr.iv, MM_LEAD_MAX), late = age - 1.5 * top;
    return Math.min(age + MM_SOFT_MS, top + MM_SOFT_MS) * (late > 0 ? Math.max(0, 1 - late / Math.max(300, top)) : 1);
  }
  function mmGlide(tr, now) {
    const age = Math.max(0, now - tr.t0), lead = mmLead(tr, age), off = Math.exp(-age / Math.min(350, Math.max(60, tr.iv * 0.35)));
    tr.px = tr.sx + tr.vx * lead + tr.ex * off;
    tr.py = tr.sy + tr.vy * lead + tr.ey * off;
    // Turns at once, then slows down until about the next message: no stop and go.
    const turn = 1 - Math.min(1, Math.max(0, now - tr.ta0) / Math.max(120, Math.min(tr.iv * 1.05, MM_TURN_MAX)));
    tr.pa = tr.fa + mmAngleDiff(tr.fa, tr.ta) * (1 - turn * turn);
  }
  function mmStep(tr, now) {
    if (!tr.init) return false;
    mmGlide(tr, now);
    // Rounds off the change of speed between two glides.
    const f = 1 - Math.exp(-Math.min(200, Math.max(0, now - tr.lf)) / MM_SOFT_MS);
    tr.lf = now;
    const mx = (tr.px - tr.x) * f, my = (tr.py - tr.y) * f, da = mmAngleDiff(tr.a, tr.pa) * f;
    tr.x += mx;
    tr.y += my;
    tr.a += da;
    return Math.abs(mx) + Math.abs(my) > MM_EPS_UNITS || Math.abs(da) > 1e-4;
  }
  const MM_TURN_MAX = 1400;
  const MM_LEAD_MAX = 2500;
  const MM_SOFT_MS = 70;
  const MM_FRAME_MS = 25;
  /** Least time between two drawings. */
  const MM_SLOW_MS = 30;
  /** True when the marker is visibly away from where it was drawn: `eps` in world units, about a seventh of a pixel. */
  function mmShifted(tr, eps) {
    return tr.init && !(Math.abs(tr.x - tr.dx) + Math.abs(tr.y - tr.dy) < eps && !mmTurned(tr, 2e-3));
  }
  function mmTurned(tr, by) {
    return tr.init && !(Math.abs(mmAngleDiff(tr.da, tr.a)) < by);
  }
  function mmDrawn(tr) {
    tr.dx = tr.x;
    tr.dy = tr.y;
    tr.da = tr.a;
  }
  const own = { tr: null };
  /** Where to draw: { x, y } now. */
  const glide = (q, p, t) => {
    if (!q.tr) q.tr = mmTrack();
    if (q.p !== p) mmPush(q.tr, p.x, p.y, 0, t, p.seenAt), q.p = p;
    if (mmStep(q.tr, t)) moving = true;
    return q.tr;
  };
  let moving = false, frame = 0, last = 0;
  const animate = () => {
    if (frame || document.hidden || !now) return;
    frame = requestAnimationFrame((t) => {
      frame = 0;
      if (t - last >= 30) {
        last = t;
        drawLive();
      }
      if (moving || performance.now() - fed < 6e3) animate();
    });
  };
  let fed = 0;
  const drawLive = () => {
    const t = performance.now();
    moving = false;
    const root = document.documentElement, stage = document.querySelector(".lm-stage"), me = now?.me;
    root.classList.toggle("cc-live", !!me);
    if (me) {
      const at = glide(own, me, t), x = pct(at.x, MAP.x), y = pct(at.y, MAP.y);
      if (x !== own.x) root.style.setProperty("--cc-x", own.x = x);
      if (y !== own.y) root.style.setProperty("--cc-y", own.y = y);
    } else own.tr = own.p = null;
    const seen = new Set();
    if (stage) for (const m of now?.mates || []) {
      seen.add(m.key);
      let q = mates.get(m.key);
      const look = JSON.stringify([m.name, m.dead, m.clan]);
      if (!q) mates.set(m.key, q = { el: make("cc-mate"), look: "" });
      if (q.look !== look) {
        q.look = look;
        q.el.replaceChildren(make("cc-label", "", make("cc-name", m.name)));
        q.el.classList.toggle("dead", !!m.dead);
        q.el.classList.toggle("clan", !!m.clan);
      }
      const at = glide(q, m, t);
      q.el.style.left = pct(at.x, MAP.x);
      q.el.style.top = pct(at.y, MAP.y);
      // Not on top of the user's own marker.
      const dx = me ? (me.x - m.x) / MAP.size * stage.offsetWidth : 1e9, dy = me ? (me.y - m.y) / MAP.size * stage.offsetHeight : 0;
      q.el.classList.toggle("below", Math.abs(dx) < 80 && dy < 4 && dy > -95);
      if (q.el.parentNode !== stage) stage.append(q.el);
    }
    for (const [k, q] of mates) if (!seen.has(k)) {
      q.el.remove();
      mates.delete(k);
    }
  };
  ipcRenderer.on("site:live", (_e, d) => {
    now = d;
    fed = performance.now();
    drawLive();
    animate();
  });
  // Everybody else comes from the page: its own "refresh now" button, as often as the page asks for the drops.
  let next = 0, refused = 0;
  try {
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (e.name.includes("/map/page.json")) {
        refused = e.responseStatus >= 400 ? Math.min(refused + 1, 6) : 0;
        if (refused) next = Date.now() + 15e3 * 2 ** (refused - 1);
      }
    }).observe({ type: "resource" });
  } catch {
  }
  const refresh = () => {
    const ring = document.querySelector(".lm-ring:not(.paused, .uav, [disabled])");
    if (!ring || Date.now() < next || !document.documentElement.classList.contains("cc-map")) return;
    next = Date.now() + 5e3;
    ring.click();
  };
  ipcRenderer.on("site:pin", (_e, p) => {
    pin = p;
    draw();
  });
  setInterval(() => {
    if (document.hidden || !location.pathname.startsWith("/map")) return;
    draw();
    drawLive();
    ownDraw();
    if (now) refresh();
    // The server the page itself has selected.
    const name = document.querySelector(".lm-srv.on .nm")?.textContent.trim() || "";
    if (name && name !== shown) ipcRenderer.send("site:server", shown = name);
    // Starts as large as the screen allows.
    const v = document.querySelector(".lm-viewport"), s = v?.querySelector(".lm-stage");
    if (!s || !document.documentElement.classList.contains("cc-map") ) return;
    const r = v.getBoundingClientRect();
    // Never smaller than the screen allows, however it got there.
    if (whole(v, 1.17)) zoom(v, -1, r.x + r.width / 2, r.y + r.height / 2);
    else if (fitted !== v && !whole(v) && s.offsetWidth > 400) zoom(v, 1, r.x + r.width / 2, r.y + r.height / 2);
    else fitted = v;
  }, 250);
  // The other ways the page has to zoom out.
  const stop = (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
  };
  window.addEventListener("click", (e) => {
    const v = document.querySelector(".lm-viewport");
    if (v && e.target?.closest?.(".lm-zoom button[aria-label='Zoom out']") && whole(v)) stop(e);
    // "Fit the map to the screen": all of it.
    if (e.target?.closest?.(".lm-zoom-v")) fitted = null;
  }, true);
  window.addEventListener("keydown", (e) => {
    const v = document.querySelector(".lm-viewport");
    if (v && e.key === "-" && !isText(e.target) && whole(v)) stop(e);
    if (e.key === "0" && !isText(e.target)) fitted = null;
  }, true);
  window.addEventListener("wheel", (e) => {
    const v = view(e);
    if (v && e.isTrusted && e.ctrlKey && e.deltaY > 0 && whole(v)) return stop(e);
    if (!v || !e.isTrusted || e.ctrlKey || !e.deltaY) return;
    e.preventDefault();
    e.stopPropagation();
    fitted = v;
    zoom(v, e.deltaY, e.clientX, e.clientY);
  }, { capture: true, passive: false });
  window.addEventListener("pointerdown", (e) => {
    const v = view(e), r = v?.getBoundingClientRect();
    aim = null;
    down = v && e.isTrusted && e.button === 0 && !e.target.closest("button, a") && e.clientX < r.left + v.clientLeft + v.clientWidth && e.clientY < r.top + v.clientTop + v.clientHeight ? { x: e.clientX, y: e.clientY, v } : null;
  }, true);
  window.addEventListener("pointerup", (e) => {
    const d = down, r = d?.v.querySelector(".lm-stage")?.getBoundingClientRect();
    down = null;
    if (!r || Math.hypot(e.clientX - d.x, e.clientY - d.y) >= 6) return;
    const u = (e.clientX - r.left) / r.width, w = (e.clientY - r.top) / r.height;
    const e0 = ownMap ? ownRect() : { x: 0, y: 0, w: 1, h: 1 };
    if (!(u >= Math.min(0, e0.x) && u <= Math.max(1, e0.x + e0.w) && w >= Math.min(0, e0.y) && w <= Math.max(1, e0.y + e0.h))) return;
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
