// Overlay that costs the game less: the minimap is drawn at most 40 times a second while it turns, about 8 while it only glides, (it followed the monitor, 240 Hz), and glides evenly from one position to the next, no blur behind see-through widgets, no endless animations in game. Usage: node lighter.mjs <src> (after denkeep.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], A = "out/renderer/assets/", F = { sh: A + "SocialHub-Bs_qHbVL.js", ov: A + "overlay-R-SB6i0q.js", css: A + "overlay-CDU3fmQB.css", css2: A + "SocialHub-NctZCXN1.css", ix: A + "index-B4mhdEDq.js", main: "out/main/index.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
rep("sh", "function mmReadWaypoint() {", `const MM_FRAME_MS = 25;
/** Gliding without turning: a few pixels a second, so a few drawings a second show the same. */
const MM_SLOW_MS = 120;
/** True when the marker is visibly away from where it was drawn: \`eps\` in world units, about a seventh of a pixel. */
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
function mmReadWaypoint() {`);
rep("sh", "    function draw() {\n      raf = requestAnimationFrame(draw);\n", `    let nextDraw = null, painted = false, lastPaint = 0;
    function draw() {
      // Not on every refresh of the monitor: each frame of this window also costs the game.
      // Standing still: only a look now and then, without asking for a frame.
      nextDraw = painted ? setTimeout(() => raf = requestAnimationFrame(draw), MM_FRAME_MS - 1) : setTimeout(draw, 33);
      painted = false;
`);
rep("sh", "      const animSelf = mmStep(selfTrack, now);\n      let animMates = false;\n      for (const tr of mates.values()) if (mmStep(tr, now)) animMates = true;\n", `      const eps = props.rangeMeters * 100 / props.size / 7;
      mmStep(selfTrack, now);
      const animSelf = mmShifted(selfTrack, eps);
      let animMates = false;
      for (const tr of mates.values()) {
        mmStep(tr, now);
        if (mmShifted(tr, eps)) animMates = true;
      }
`);
rep("sh", "now - lastFlow > 33;", "now - lastFlow > 95;");
rep("sh", "      if (wp) lastFlow = now;\n      dirty = false;\n", "      if (wp) lastFlow = now;\n      dirty = false;\n      painted = turning;\n      lastPaint = now;\n      mmDrawn(selfTrack);\n      for (const tr of mates.values()) mmDrawn(tr);\n");
rep("sh", "      if (raf !== null) cancelAnimationFrame(raf);\n", "      clearTimeout(nextDraw);\n      if (raf !== null) cancelAnimationFrame(raf);\n");
/* movement: an even glide that lasts as long as the pause between two positions. It used to guess the speed: a message without a new position (only food changed) stopped it and pulled it back, and it turned in 0.1 s and then waited. */
{ const s = T.sh, i = s.indexOf("function mmTrack() {"), j = s.indexOf("const MM_FRAME_MS = "); if (i < 0 || j < i || j - i > 3500) throw new Error("track functions not found"); T.sh = s.slice(0, i) + `function mmTrack() {
  return { sx: 0, sy: 0, ta: 0, fx: 0, fy: 0, fa: 0, px: 0, py: 0, pa: 0, t0: 0, T: 1e3, x: 0, y: 0, a: 0, lf: 0, last: 0, iv: 1e3, init: false };
}
function mmSnap(tr, x, y, a, now) {
  tr.sx = tr.fx = tr.px = tr.x = x;
  tr.sy = tr.fy = tr.py = tr.y = y;
  tr.ta = tr.fa = tr.pa = tr.a = a;
  tr.t0 = tr.last = tr.lf = now;
}
function mmPush(tr, x, y, a, now) {
  if (!tr.init) {
    mmSnap(tr, x, y, a, now);
    tr.init = true;
    return;
  }
  // Nothing new about the movement: let the glide go on.
  if (Math.abs(x - tr.sx) + Math.abs(y - tr.sy) < 1 && Math.abs(mmAngleDiff(tr.ta, a)) < 1e-3) return;
  if (Math.hypot(x - tr.x, y - tr.y) > MM_TELEPORT_UNITS) {
    mmSnap(tr, x, y, a, now);
    return;
  }
  mmGlide(tr, now);
  const dt = now - tr.last;
  tr.last = now;
  if (dt < 4 * tr.iv && dt < 6e3) tr.iv = Math.min(MM_IV_MAX, Math.max(MM_IV_MIN, tr.iv * 0.75 + dt * 0.25));
  tr.fx = tr.px;
  tr.fy = tr.py;
  tr.fa = tr.pa;
  tr.sx = x;
  tr.sy = y;
  tr.ta = a;
  tr.t0 = now;
  // A little longer than the usual pause, so that it does not stop when a message is late.
  tr.T = tr.iv * 1.15;
}
function mmGlide(tr, now) {
  const age = Math.max(0, now - tr.t0), k = Math.min(1, age / tr.T);
  tr.px = tr.fx + (tr.sx - tr.fx) * k;
  tr.py = tr.fy + (tr.sy - tr.fy) * k;
  tr.pa = tr.fa + mmAngleDiff(tr.fa, tr.ta) * Math.min(1, age / Math.min(tr.T, MM_TURN_MAX));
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
const MM_TURN_MAX = 300;
const MM_SOFT_MS = 70;
` + s.slice(j); }
rep("sh", "      const dpr = window.devicePixelRatio || 1;\n      const size = props.size;\n      const W", "      const turning = mmTurned(selfTrack, 4e-3);\n      if (!turning && now - lastPaint < MM_SLOW_MS) return;\n      const dpr = window.devicePixelRatio || 1;\n      const size = props.size;\n      const W");
/* bars: jump to the new value. The 0.3 s slide repainted at the monitor's rate every time stamina changed. */
rep("ov", "transition-[height] duration-75", ""); rep("ov", "transition-[width] duration-300", ""); rep("ov", "transition-[width] duration-500", "", 2); rep("sh", "transition-[width] duration-300", "");
/* full map: 60 a second are enough */
rep("ov", "    function frame(now) {\n      raf = requestAnimationFrame(frame);\n", "    function frame(now) {\n      raf = requestAnimationFrame(frame);\n      if (now - lastT < 14) return;\n");
/* nothing of the game is ever blurred by these: they only cost */
{ let n = 0; T.css = T.css.replace(/\s*backdrop-filter: blur\(6px\);?/g, () => { n++; return ""; }); if (n !== 4) throw new Error("css: expected 4 blurs, found " + n); } { let n = 0; T.css2 = T.css2.replace(/\s*backdrop-filter: blur\(8px\);?/g, () => { n++; return ""; }); if (n !== 1) throw new Error("css2: expected 1 blur, found " + n); }
T.ov = T.ov.replace(/, "backdrop-filter": "blur\(\d+px\)"/, () => { T.done = 1; return ""; }); if (!T.done) throw new Error("server widget blur not found"); delete T.done;
rep("css", " animation: vital-pulse-62e6999c 1.2s ease-in-out infinite;", " box-shadow: 0 6px 18px rgba(0,0,0,0.5), 0 0 0 3px rgba(239,68,68,0.3);");
/* the main window kept painting while closed to the tray (its minimap, and the microphone meters 240 times a second); its script and sound go on */
rep("main", '  mainWin.on("maximize", () =>', `  const paint = () => {
    if (!mainWin || mainWin.isDestroyed()) return;
    const on = mainWin.isVisible() && !mainWin.isMinimized();
    mainWin.webContents.executeJavaScript(\`document.body.style.contentVisibility = "\${on ? "" : "hidden"}"\`).catch(() => {
    });
  };
  for (const ev of ["show", "hide", "minimize", "restore"]) mainWin.on(ev, paint);
  mainWin.webContents.on("did-finish-load", paint);
  mainWin.on("maximize", () =>`);
rep("sh", "      const c = canvas.value;\n      if (!c) return;\n      const now = performance.now();\n      const eps", "      const c = canvas.value;\n      if (!c || !c.checkVisibility()) return;\n      const now = performance.now();\n      const eps");
/* the microphone bar in game: only while talking, in steps, a few times a second (every small noise repainted the overlay) */
rep("main", '    overlayWin?.webContents.send("voice:state", snap);', `    const shown = { ...snap, incomingLevel: 0, micLevel: snap.transmitting ? Math.round((snap.micLevel || 0) * 8) / 8 : 0 }, rest = JSON.stringify({ ...shown, micLevel: 0 }), nowMs = Date.now();
    if (rest !== voiceShown.rest || shown.micLevel !== voiceShown.level && nowMs - voiceShown.at >= 150) {
      voiceShown = { rest, level: shown.micLevel, at: nowMs };
      overlayWin?.webContents.send("voice:state", shown);
    }`);
rep("main", '  electron.ipcMain.on("voice:snapshot", (_e, snap) => {', '  let voiceShown = { rest: "", level: 0, at: 0 };\n  electron.ipcMain.on("voice:snapshot", (_e, snap) => {');
/* voice meters: 40 looks a second (they also open the microphone in voice activation) */
rep("ix", "      meterRaf = requestAnimationFrame(tick);", "      meterRaf = setTimeout(tick, 25);");
rep("ix", "      cancelAnimationFrame(meterRaf);", "      clearTimeout(meterRaf);");
for (const k in T) fs.writeFileSync(path.join(S, F[k]), T[k]);
console.log("lighter overlay ok");
