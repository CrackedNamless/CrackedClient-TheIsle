// Group stats relay: passes a player's stats only to the members of the same in-game group, and only when both list each other.
// Nothing is stored: everything lives in memory and goes away with the connection.
const MAX_BYTES = 4096, MAX_MATES = 20, MAX_CLIENTS = 600, STALE_MS = 45e3, FLUSH_MS = 900;
/** Positions of the same player seen by two clients (cm): same id must not be farther than this, unknown ids must be closer than NEAR. */
const FAR = 40000, NEAR = 4000, STATS = ["health", "stamina", "hunger", "thirst", "growth"];
const num = (v, lo, hi) => typeof v === "number" && Number.isFinite(v) && v >= lo && v <= hi ? v : null;
const ids = (l) => (Array.isArray(l) ? l : []).filter((s) => typeof s === "string" && /^[sn]:[0-9a-f]{24}$/.test(s)).slice(0, 6);
const pos = (p) => Array.isArray(p) && num(p[0], -2e6, 2e6) !== null && num(p[1], -2e6, 2e6) !== null ? [p[0], p[1]] : null;
const dist = (a, b) => a && b ? Math.hypot(a[0] - b[0], a[1] - b[1]) : null;
/** "yes" same player, "no" surely another one, "" not known from the ids. */
function sameId(a, b) {
  if (a.some((x) => b.includes(x))) return "yes";
  return a.some((x) => x[0] === "s") && b.some((x) => x[0] === "s") ? "no" : "";
}
export class Hub {
  clients = new Map();
  timer = null;
  now = () => Date.now();
  join(sock) {
    if (this.clients.size >= MAX_CLIENTS) return sock.close(1013, "full");
    this.clients.set(sock, { sock, at: this.now(), srv: "", ids: [], pos: null, grp: [], st: null, sent: "", n: 0, sec: 0 });
  }
  leave(sock) {
    if (this.clients.delete(sock)) this.later();
  }
  message(sock, text) {
    const c = this.clients.get(sock);
    if (!c) return;
    const now = this.now(), sec = Math.floor(now / 1e4);
    if (c.sec !== sec) { c.sec = sec; c.n = 0; }
    if (typeof text !== "string" || text.length > MAX_BYTES || ++c.n > 40) return sock.close(1008, "limit");
    let m;
    try { m = JSON.parse(text); } catch { return sock.close(1007, "json"); }
    if (m?.v !== 1 || typeof m.srv !== "string" || !m.srv || m.srv.length > 60) return;
    const old = new Map(c.grp.map((g) => [g.k, g]));
    if (c.srv !== m.srv) old.clear();
    c.at = now;
    c.srv = m.srv;
    c.ids = ids(m.ids);
    c.pos = pos(m.pos);
    c.st = Object.fromEntries(STATS.map((k) => [k, num(m.st?.[k], 0, 100)]));
    c.grp = (Array.isArray(m.grp) ? m.grp : []).slice(0, MAX_MATES).filter((g) => g && typeof g.k === "string" && g.k.length <= 90).map((g) => ({ k: g.k, ids: ids(g.ids), pos: pos(g.pos), err: old.get(g.k)?.err || new Map(), bound: old.get(g.k)?.bound }));
    this.measure(c);
    this.later();
  }
  /** Without a common id: how far, on average, each other client is from where this member is seen. */
  measure(c) {
    for (const o of this.clients.values()) {
      if (o === c || o.srv !== c.srv) continue;
      for (const [a, b] of [[c, o], [o, c]]) for (const g of a.grp) {
        const d = sameId(g.ids, b.ids) === "" ? dist(g.pos, b.pos) : null;
        if (d === null) continue;
        const e = g.err.get(b.sock) || { avg: d, n: 0 };
        e.avg += (d - e.avg) * 0.3;
        e.n++;
        g.err.set(b.sock, e);
      }
    }
    for (const g of c.grp) for (const s of g.err.keys()) if (!this.clients.has(s)) g.err.delete(s);
  }
  /** Is member g of client a the player of client b? */
  is(a, g, b) {
    const same = sameId(g.ids, b.ids);
    if (same) return same === "yes" && (dist(g.pos, b.pos) ?? 0) <= FAR;
    const e = g.err.get(b.sock);
    if (!e || e.n < 4 || e.avg > NEAR) return false;
    if (a.grp.some((o) => o !== g && o.bound === b.sock)) return false;
    // Once recognised it stays so until another one fits clearly better.
    if (g.bound === b.sock) {
      for (const [s, x] of g.err) if (s !== b.sock && x.n >= 4 && this.clients.get(s)?.srv === b.srv && x.avg * 2 + 500 < e.avg) {
        g.bound = null;
        return false;
      }
      return true;
    }
    for (const [s, x] of g.err) if (s !== b.sock && this.clients.get(s)?.srv === b.srv && x.avg < e.avg * 2 + 500 && !a.grp.some((o) => o !== g && o.bound === s)) return false;
    g.bound = b.sock;
    return true;
  }
  flush() {
    this.timer = null;
    const now = this.now();
    for (const [s, c] of this.clients) if (now - c.at > STALE_MS) { this.clients.delete(s); s.close(1000, "idle"); }
    for (const c of this.clients.values()) {
      const m = {};
      for (const o of this.clients.values()) {
        if (o === c || o.srv !== c.srv || !o.st) continue;
        const g = c.grp.find((x) => this.is(c, x, o));
        if (g && o.grp.some((x) => this.is(o, x, c))) m[g.k] = o.st;
      }
      const text = JSON.stringify({ v: 1, m });
      if (text !== c.sent) { c.sent = text; try { c.sock.send(text); } catch {} }
    }
  }
  later() {
    this.timer ??= setTimeout(() => this.flush(), FLUSH_MS);
  }
}
