// Matching of the group relay, without a network. Usage: node tools/test-relay.mjs
import crypto from "node:crypto"; import { Hub } from "../relay/hub.js";
const id = (t, s) => t + ":" + crypto.createHash("sha256").update(s).digest("hex").slice(0, 24); let bad = 0; const ok = (n, v) => { if (!v) bad++; console.log(v ? "ok  " : "FAIL", n); };
let now = 1e12; const hub = new Hub(); hub.now = () => now; hub.later = () => {};
const mk = () => { const s = { last: null, closed: 0, send(t) { s.last = JSON.parse(t).m; s.count = (s.count || 0) + 1; }, close(c) { s.closed = c; } }; hub.join(s); return s; };
const say = (s, o) => hub.message(s, JSON.stringify({ v: 1, srv: "EU3", st: { health: 50, stamina: 60, hunger: 70, thirst: 80, growth: 90 }, ...o }));
/* The Dino Den: steam ids */
const a = mk(), b = mk(), spy = mk();
say(a, { ids: [id("s", "A")], pos: [0, 0], grp: [{ k: "B", ids: [id("s", "B")], pos: [100, 0] }] }); say(b, { ids: [id("s", "B")], pos: [100, 0], grp: [{ k: "A", ids: [id("s", "A")], pos: [0, 0] }], st: { health: 11 } });
say(spy, { ids: [id("s", "S")], pos: [50, 0], grp: [{ k: "A", ids: [id("s", "A")], pos: [0, 0] }] }); hub.flush();
ok("both see each other", a.last.B?.health === 11 && a.last.B.stamina === null && b.last.A?.growth === 90); ok("who is not in the group sees nothing", !Object.keys(spy.last).length);
say(spy, { ids: [id("s", "B")], pos: [900000, 0], grp: [{ k: "A", ids: [id("s", "A")], pos: [0, 0] }] }); hub.flush(); ok("somebody else's id from another place", !Object.keys(spy.last).length);
const n = a.count; hub.flush(); ok("nothing sent without a change", a.count === n);
say(b, { srv: "EU2", ids: [id("s", "B")], pos: [100, 0], grp: [] }); hub.flush(); ok("other server: gone", !a.last.B);
say(b, { ids: [id("s", "B")], pos: [100, 0], grp: [{ k: "A", ids: [id("s", "A")], pos: [0, 0] }] }); hub.flush(); ok("back", !!a.last.B); hub.leave(b); hub.flush(); ok("closed: gone", !a.last.B);
/* Yellowtones: names that differ, three players side by side, positions up to 3 s old */
const P = ["X", "Y", "Z"].map((k) => ({ k, s: mk() })), at = (i, t) => [i * 1500 + Math.cos(t / 9 + i * 2) * 900 * i, t * 600 + i * 700]; let wrong = 0, right = 0;
for (let t = 0; t < 40; t++) { now += 1000; P.forEach((p, i) => say(p.s, { srv: "yt", ids: [id("n", "account" + i)], pos: at(i, t), st: { stamina: i * 10 }, grp: P.filter((q) => q !== p).map((q) => ({ k: q.k, ids: [id("n", "game" + q.k)], pos: at(P.indexOf(q), t - (t + i) % 3) })) })); hub.flush(); if (t > 12) P.forEach((p) => P.forEach((q, j) => { if (p === q) return; const v = p.s.last?.[q.k]; if (!v) return; v.stamina === j * 10 ? right++ : wrong++; })); }
ok(`by position: right ${right}, wrong ${wrong}`, right > 100 && !wrong);
const c = mk(), d = mk(); for (const [s, me, o] of [[c, "Ann", "Bob"], [d, "Bob", "Ann"]]) say(s, { srv: "yt", ids: [id("n", me)], pos: null, grp: [{ k: o, ids: [id("n", o)], pos: null }] }); hub.flush(); ok("same names: at once", !!c.last.Bob && !!d.last.Ann);
now += 60e3; hub.flush(); ok("silent for a minute: closed", c.closed === 1000 && !hub.clients.size);
const e = mk(); hub.message(e, "x".repeat(5000)); ok("too long", e.closed === 1008); const f = mk(); hub.message(f, "{"); ok("not json", f.closed === 1007); const g = mk(); for (let i = 0; i < 50; i++) say(g, {}); ok("too many", g.closed === 1008);
console.log(bad ? bad + " failed" : "relay: all passed"); process.exit(bad ? 1 : 0);
