// The arrow against the real view, simulated; with a file recorded in the game also on real turns. Usage: node test-mouseturn.mjs [turn-diag.jsonl]
import fs from "node:fs";
const s = fs.readFileSync("src/out/renderer/assets/SocialHub-Bs_qHbVL.js", "utf8"), i = s.indexOf("const MM_TELEPORT_UNITS"), j = s.indexOf("function mmReadWaypoint", i);
const store = {}; globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => store[k] = v };
const m = new Function(s.slice(i, j) + ";return { mmTrack, mmPush, mmStep, mmMouse, mmWalk, mmAngleDiff }")(), O = performance.timeOrigin, deg = 180 / Math.PI;
let bad = 0; const ok = (c, n) => { console.log(c ? "PASS" : "FAIL", n); if (!c) bad++; };
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
/** One minute and more of play; real: [t, turn] => degrees; tells mean and worst tenth of the error after `from`. */
function run({ k = 0.127, free = false, pad = false, fresh = true, secs = 120, from = 40, mouse = true, kLater = null, far = false, freeze = false, s0 = 7 }) {
  if (fresh) delete store["cc:mouse-turn-5"];
  seed = s0; let ks = [], back = 0; const v = m.mmMouse(), tr = m.mmTrack(); let x = 0, view = 0, speed = 0, next = 300, id = 0, err = [], sent = [], jump = 0, was = null, hold = 0, quietTo = 0;
  for (let t = 0; t < secs * 1e3; t += 8) {
    const kk = kLater && t > secs * 500 ? kLater : k;
    if (t % 400 === 0) speed = rnd() < 0.45 ? 0 : (rnd() - 0.5) * 24;
    if (speed) { const dx = Math.round(speed); if (!pad) x += dx; if (!free) view += dx * kk; if (mouse && !pad) v.steps([[O + t, x]], t); }
    sent.push(view);
    if (t >= next) { const late = far ? rnd() < 0.15 ? 1500 : 350 + rnd() * 650 : rnd() < 0.12 ? 1200 : 150 + rnd() * 100, told = sent[Math.max(0, Math.floor((t - late) / 8))] / deg; if (freeze && t > quietTo + 9e3 && rnd() < 0.06) quietTo = t + 3e3 + rnd() * 6e3; if (t >= quietTo) hold = m.mmAngleDiff(0, told % (Math.PI * 2)); m.mmPush(tr, 0, 0, v.told(hold, ++id, t), t, id); next += 1250 + rnd() * 80; }
    else if (id && t % 200 === 0) m.mmPush(tr, 0, 0, v.told(hold, id, t), t, id);
    m.mmStep(tr, t); const a = (tr.a + v.angle(t)) * deg;
    if (t > from * 1e3) { if (t % 1000 === 0) ks.push(v.state().k * deg); if (was !== null) { const d = m.mmAngleDiff(was / deg, a / deg) * deg; if (speed ? d * speed < 0 : Math.abs(d) > 0.03) back += Math.abs(d); } err.push(Math.abs(m.mmAngleDiff(a / deg, view / deg)) * deg); if (was !== null) jump = Math.max(jump, Math.abs(m.mmAngleDiff(was / deg, a / deg)) * deg); }
    was = a;
  }
  err.sort((a, b) => a - b); return { mean: +(err.reduce((a, b) => a + b, 0) / err.length).toFixed(2), p90: +err[Math.floor(err.length * 0.9)].toFixed(1), jump: +jump.toFixed(1), wrongWay: +(back / (secs - from)).toFixed(2), kFrom: +Math.min(...ks).toFixed(4), kTo: +Math.max(...ks).toFixed(4), ...v.state(), k: +(v.state().k * deg).toFixed(4) };
}
const say = (n, r) => (console.log(n, JSON.stringify(r)), r);
const before = say("without mouse", run({ mouse: false })), now = say("mouse", run({}));
ok(now.on && Math.abs(now.k - 0.127) < 0.004, "speed of the mouse learned"); ok(now.mean < 3 && now.mean < before.mean / 5, "arrow where the view is");
for (const s0 of [7, 21, 99]) { const bad1 = say("server far away, silent and late " + s0, run({ far: true, freeze: true, secs: 240, from: 20, s0 })); ok(bad1.on && bad1.mean < 3, "bad server: the arrow stays with the view"); }
run({}); const again = say("second start", run({ fresh: false, from: 2 })); ok(again.mean < 3, "right at the next start");
const other = say("speed changed in the options", run({ kLater: 0.21, secs: 200, from: 150 })); ok(Math.abs(other.k - 0.21) < 0.01 && other.mean < 4, "learned again");
run({}); const pad = say("controller", run({ pad: true, fresh: false })), pad0 = run({ pad: true }); ok(Math.abs(pad.mean - pad0.mean) < 1, "controller: as before"); ok(pad.mean < 46, "controller: the server is followed at once");
run({}); const free = say("mouse that does not turn", run({ free: true, fresh: false })); ok(free.mean < 1, "looking around without turning: follows the server");
/** The own place: running, turning, stopping; messages 1250 ms apart and 600 ms old. */
function stroll(input) {
  seed = 11; const w = m.mmWalk(), tr = m.mmTrack(); let x = 0, y = 0, a = 0, go = 0, turn = 0, next = 600, id = 0, sx = 0, sy = 0, e = [], jump = 0, was = null; const path = [];
  for (let t = 10; t < 120e3; t += 10) {
    if (t % 900 === 0) turn = (rnd() - 0.5) * 3; if (t % 2500 === 0) go = rnd() < 0.8 ? 17 : 0; w.keys(input ? go : 0);
    a += turn * 0.01; const v = go ? 6 : 0; sx += (v * Math.sin(a) - sx) * 0.045; sy += (-v * Math.cos(a) - sy) * 0.045; x += sx; y += sy; path.push([x, y]);
    if (tr.rawx !== undefined) tr.x = tr.rawx, tr.y = tr.rawy; m.mmStep(tr, t); if (tr.init) w.step(t, a), w.place(tr);
    if (t >= next) { const p = path[Math.max(0, path.length - 60)]; m.mmPush(tr, p[0], p[1], 0, t, ++id); w.told(p[0], p[1], id, t); next += 1250; }
    if (t > 30e3) { e.push(Math.hypot(tr.x - x, tr.y - y)); if (was) jump = Math.max(jump, Math.hypot(tr.x - was[0], tr.y - was[1])); } was = [tr.x, tr.y];
  }
  return { meters: +(e.reduce((p, c) => p + c, 0) / e.length / 100).toFixed(2), step: +jump.toFixed(0), on: w.state().on };
}
const p0 = say("place without keys", stroll(false)), p1 = say("place with keys", stroll(true)); ok(p1.on && p1.meters < p0.meters / 3, "own place follows the keys"); ok(p1.step < 25, "without jumps");
if (process.argv[2]) {
  delete store["cc:mouse-turn-5"];
  const L = fs.readFileSync(process.argv[2], "utf8").trim().split("\n").map(JSON.parse), v = m.mmMouse(), tr = m.mmTrack(); let id = 0, p = null; const e = [[], []];
  for (const l of L) {
    if (l.x !== undefined) v.steps([[O + l.t, l.x]], l.t);
    if (l.yaw === undefined) continue;
    const y = m.mmAngleDiff(0, l.yaw / deg % (Math.PI * 2)), before = tr.init ? tr.ta : null, on = v.state().on, r = v.told(y, ++id, l.t);
    if (before !== null && on && Math.abs(m.mmAngleDiff(p, y)) > 0.05) e[0].push(Math.abs(m.mmAngleDiff(p, y)) * deg), e[1].push(Math.abs(m.mmAngleDiff(before, r)) * deg);
    m.mmPush(tr, 0, 0, r, l.t, id); p = y;
  }
  const med = (a) => a.sort((x, y) => x - y)[a.length >> 1]?.toFixed(1);
  console.log("recorded:", L.filter((l) => l.yaw !== undefined).length, "messages; correction at a message, median", med(e[0]), "->", med(e[1]), "over", e[0].length, JSON.stringify(v.state()));
}
console.log(bad ? "FAILED " + bad : "ALL PASS"); process.exit(bad ? 1 : 0);
