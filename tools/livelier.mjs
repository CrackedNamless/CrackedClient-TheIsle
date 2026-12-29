// Live positions without the delay of the glide: the marker is drawn where the player is now, carried on with the last speed until the next message, instead of one message behind. Also on The Dino Den's own map (site.js). Usage: node livelier.mjs <src>
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2]; let f, t;
const open = (n) => { f = path.join(S, n); t = fs.readFileSync(f, "utf8"); }, save = () => fs.writeFileSync(f, t);
const rep = (a, b) => { const c = t.split(a).length - 1; if (c !== 1) throw new Error(`livelier: expected 1, found ${c}: ${a.slice(0, 90)}`); t = t.replace(a, () => b); };
const cut = (a, b, by) => { const i = t.indexOf(a), j = t.indexOf(b, i); if (i < 0 || j < 0 || t.indexOf(a, i + 1) >= 0) throw new Error("livelier: not found: " + a.slice(0, 80)); const old = t.slice(i, j); t = t.slice(0, i) + by + t.slice(j); return old; };

const PUSH = `/** \`stamp\`: when the message came in, if known: the same place in a new message means standing still. */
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
`;
open("out/renderer/assets/SocialHub-Bs_qHbVL.js");
rep("const MM_TURN_MAX = 300;\n", "const MM_TURN_MAX = 1400;\nconst MM_LEAD_MAX = 2500;\n");
// Minimap: drawn whenever something has moved by a ninth of a pixel, up to 30 times a second; nothing moves = nothing is drawn.
rep("const MM_SLOW_MS = 120;\n", "const MM_SLOW_MS = 30;\n");
rep("/** Gliding without turning: a few pixels a second, so a few drawings a second show the same. */\n", "/** Least time between two drawings. */\n");
rep("const eps = props.rangeMeters * 100 / props.size / 7;", "const eps = props.rangeMeters * 100 / props.size / 9;");
rep("now - lastPaint < (turning ? 60 : MM_SLOW_MS)) return;", "now - lastPaint < MM_SLOW_MS - 4) return;");
rep("      painted = turning && props.rotate;\n", "      painted = turning || animSelf || animMates;\n");
rep("  return { sx: 0, sy: 0, ta: 0,", "  return { vx: 0, vy: 0, ex: 0, ey: 0, ta0: 0, stamp: void 0, sx: 0, sy: 0, ta: 0,");
rep("  tr.t0 = tr.last = tr.lf = now;\n", "  tr.t0 = tr.ta0 = tr.last = tr.lf = now;\n");
cut("function mmPush(tr, x, y, a, now) {\n", "function mmStep(tr, now) {\n", PUSH);
const cell = "yawToScreenAngle(props.self.yaw ?? 0), performance.now());", mate = "mmPush(tr, a.position.x, a.position.y, yawToScreenAngle(a.yaw ?? 0), now);";
rep(cell, cell.replace("performance.now());", "performance.now(), props.self.seenAt);"));
rep(mate, mate.replace("now);", "now, a.seenAt);"));
const i = t.indexOf("const MM_TELEPORT_UNITS"), j = t.indexOf("function mmReadWaypoint"), math = t.slice(i, j);
save();

open("out/renderer/assets/overlay-R-SB6i0q.js");
rep("ccmmPush(fmSelf, s.position.x, s.position.y, s.external && s.yaw == null ? 0 : yawToScreenAngle(s.yaw ?? 0), performance.now());", "ccmmPush(fmSelf, s.position.x, s.position.y, s.external && s.yaw == null ? 0 : yawToScreenAngle(s.yaw ?? 0), performance.now(), s.seenAt);");
rep("ccmmPush(tr, a.position.x, a.position.y, yawToScreenAngle(a.yaw ?? 0), now);", "ccmmPush(tr, a.position.x, a.position.y, yawToScreenAngle(a.yaw ?? 0), now, a.seenAt);");
save();

open("out/main/index.js");
rep("      this.self = data;\n      this.emit(\"self\", data);\n", "      if (data && typeof data === \"object\") data.seenAt = Date.now();\n      this.self = data;\n      this.emit(\"self\", data);\n");
rep("      this.self = data;\n      this.emit(\"self\", data);\n", "      livePace.add(data);\n      this.self = data;\n      this.emit(\"self\", data);\n");
rep("const live = new LiveFeed();\n", `/** How often the server tells where a moving player is: one line in the log for every 100 messages. */
const livePace = {
  gaps: [],
  was: null,
  add(d) {
    const p = d?.position, w = this.was, at = Date.now();
    this.was = p ? { x: p.x, y: p.y, at } : null;
    if (!p || !w || at - w.at > 1e4 || Math.hypot(p.x - w.x, p.y - w.y) < 50) return;
    this.gaps.push(at - w.at);
    if (this.gaps.length < 100) return;
    const g = this.gaps.sort((a, b) => a - b);
    console.log(\`[Live] position while moving: every \${g[50]} ms, 9 in 10 within \${g[90]} ms\`);
    this.gaps = [];
  }
};
const live = new LiveFeed();
`);
rep("      this.allies = data;\n      this.emit(\"allies\", data);\n", "      const seenAt = Date.now();\n      for (const m of [...data?.group || [], ...data?.allies || []]) if (m && typeof m === \"object\") m.seenAt = seenAt;\n      this.allies = data;\n      this.emit(\"allies\", data);\n");
rep("const at = (p) => p && Number.isFinite(p.x) && Number.isFinite(p.y) ? { x: p.x, y: p.y } : null, me = here ? at(live.self.position) : null,", "const at = (p) => p && Number.isFinite(p.x) && Number.isFinite(p.y) ? { x: p.x, y: p.y } : null, me = here && at(live.self.position) ? { ...at(live.self.position), seenAt: live.self.seenAt } : null,");
rep("name: String(m.name ?? \"\").slice(0, 40), ...at(m.position), dead:", "name: String(m.name ?? \"\").slice(0, 40), ...at(m.position), seenAt: m.seenAt, dead:");
// Clan mates too: the server sends them live like the group.
rep("const mates = !here ? [] : (groupStats.allies().group || []).filter((m) => m && at(m.position) && String(m.steamId) !== own).slice(0, 20).map((m) => ({", "const known = new Set([own]), fresh = (m) => m && at(m.position) && !known.has(String(m.steamId ?? m.name)) && known.add(String(m.steamId ?? m.name)), { group, allies: clan } = groupStats.allies();\n    const mates = !here ? [] : [...(group || []).filter(fresh).slice(0, 20), ...(clan || []).filter(fresh).slice(0, 40).map((m) => ({ ...m, clan: true }))].map((m) => ({ clan: !!m.clan,");
rep(".cc-mate.dead { opacity: .45; }\n", ".cc-mate.dead { opacity: .45; }\n.cc-mate.clan::before { background: radial-gradient(circle, rgba(221,214,254,.95), rgba(167,139,250,.55) 40%, rgba(109,40,217,.2) 65%, transparent 75%); }\n");
save();

/* The Dino Den's own map: same movement, 30 times a second while something moves. */
open("out/preload/site.js");
rep("  const mates = new Map();\n  const drawLive = () => {\n", `  const mates = new Map();
  ${math.trim().replace(/\n/g, "\n  ")}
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
`);
rep(`    if (me) {
      root.style.setProperty("--cc-x", pct(me.x, MAP.x));
      root.style.setProperty("--cc-y", pct(me.y, MAP.y));
    }
`, `    if (me) {
      const at = glide(own, me, t), x = pct(at.x, MAP.x), y = pct(at.y, MAP.y);
      if (x !== own.x) root.style.setProperty("--cc-x", own.x = x);
      if (y !== own.y) root.style.setProperty("--cc-y", own.y = y);
    } else own.tr = own.p = null;
`);
rep(`      q.el.style.left = pct(m.x, MAP.x);
      q.el.style.top = pct(m.y, MAP.y);
`, `      const at = glide(q, m, t);
      q.el.style.left = pct(at.x, MAP.x);
      q.el.style.top = pct(at.y, MAP.y);
`);
rep("const look = JSON.stringify([m.name, m.dead]);", "const look = JSON.stringify([m.name, m.dead, m.clan]);");
rep("q.el.classList.toggle(\"dead\", !!m.dead);\n", "q.el.classList.toggle(\"dead\", !!m.dead);\n        q.el.classList.toggle(\"clan\", !!m.clan);\n");
rep("    now = d;\n    drawLive();\n", "    now = d;\n    fed = performance.now();\n    drawLive();\n    animate();\n");
save();
console.log("livelier ok");
