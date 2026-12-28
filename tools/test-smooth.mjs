// Evenness of the minimap movement, computed from the real functions. Usage: node test-smooth.mjs <src folder or extracted app>...
import fs from "node:fs";
const cut = (s) => { const i = s.indexOf("const MM_TELEPORT_UNITS"), j = s.indexOf("function mmReadWaypoint"); return new Function(s.slice(i, j) + "; return { mmTrack, mmPush, mmStep, mmAngleDiff };")(); };
// Player at 10 m/s in a circle; a message each `every` ms (+- jitter); with `extra`, also messages that repeat the last position.
for (const dir of process.argv.slice(2)) { const m = cut(fs.readFileSync(dir + "/out/renderer/assets/SocialHub-Bs_qHbVL.js", "utf8"));
  for (const every of [100, 250, 1000]) for (const extra of [false, true]) {
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const tr = m.mmTrack(), w = 0.25, R = 4000, pos = (t) => [R * Math.cos(w * t / 1000), R * Math.sin(w * t / 1000), w * t / 1000 % 6.2831853]; let next = 0, dup = every * 0.6, last = pos(0), px, py, pa; const sp = [], an = []; let back = 0, lag = 0;
    for (let t = 0; t < 40000; t += 1000 / 60) { if (t >= next) { last = pos(t); m.mmPush(tr, ...last, t); next += every * (0.85 + 0.3 * rnd()); } if (extra && t >= dup) { m.mmPush(tr, ...last, t); dup += every * 1.37; }
      m.mmStep(tr, t); if (t > 10000) { const v = Math.hypot(tr.x - px, tr.y - py), d = m.mmAngleDiff(pa, tr.a); sp.push(v); an.push(d); if ((tr.x - px) * -Math.sin(w * t / 1000) + (tr.y - py) * Math.cos(w * t / 1000) < 0) back++; lag = Math.max(lag, Math.abs(m.mmAngleDiff(tr.a, pos(t)[2]))); } px = tr.x; py = tr.y; pa = tr.a; }
    const cv = (a) => { const mean = a.reduce((s, x) => s + x, 0) / a.length; return (Math.sqrt(a.reduce((s, x) => s + (x - mean) ** 2, 0) / a.length) / Math.abs(mean) * 100).toFixed(0) + "%"; };
    console.log(dir.padEnd(14), `every ${every} ms${extra ? " + repeats" : ""}`.padEnd(24), "speed unevenness", cv(sp).padStart(5), "| turning", cv(an).padStart(5), "| frames going back", (back / sp.length * 100).toFixed(0) + "%", "| max turn delay", (lag * 57.3).toFixed(1) + "°"); } }
