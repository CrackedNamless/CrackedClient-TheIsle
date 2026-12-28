/* Where a name will be when the next picture is shown. The picture of the screen is always a little old, but the mouse
   says how the view is turning before the game shows it: how far a name moves per step of the mouse, and how much later, is
   learned from the pictures. Without a clear link (menus, gamepad) only the speed of the name counts. */
function nameMotion() {
  const LAGS = Array.from({ length: 23 }, (_, i) => -30 + i * 5), SOFT = [0, 20, 40, 70, 120], FORGET = 0.994, SPAN_MS = 120, KV = 0.1, EASE = 28, mouse = [], names = new Map();
  const sums = SOFT.flatMap((soft, n) => LAGS.map((lag) => ({ lag, n, x: { xx: 0, xy: 0, yy: 0 }, y: { xx: 0, xy: 0, yy: 0 } })));
  let link = null, now = 0;
  /** Steps of the mouse since the start, at time t. n: how much the camera of the game softens them (SOFT, in ms). */
  function steps(t, n = 0) {
    let i = mouse.length - 1;
    while (i >= 0 && mouse[i][0] > t) i--;
    const a = mouse[i], b = mouse[i + 1];
    if (!a) return b ? [b[1], b[2]] : [0, 0];
    if (n) {
      const k = Math.exp(-(t - a[0]) / SOFT[n]), c = a[3][n];
      return [a[1] + (c[0] - a[1]) * k, a[2] + (c[1] - a[2]) * k];
    }
    // The newest steps are still on their way: go on as before for a moment.
    if (!b && now - a[0] < 9 && t > a[0]) {
      let j = i;
      while (j > 0 && a[0] - mouse[j][0] < 8) j--;
      const p = mouse[j], d = a[0] - p[0], far = Math.min(t - a[0], 9);
      return d > 0 && d < 25 ? [a[1] + (a[1] - p[1]) / d * far, a[2] + (a[2] - p[2]) / d * far] : [a[1], a[2]];
    }
    // Between two messages the mouse moved evenly, unless it had been still for long.
    if (!b || b[0] - a[0] > 40) return [a[1], a[2]];
    const k = (t - a[0]) / (b[0] - a[0]);
    return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  }
  function learn(x, y, from, to) {
    for (const s of sums) {
      const a = steps(from - s.lag, s.n), b = steps(to - s.lag, s.n);
      for (const [q, m, d] of [[s.x, b[0] - a[0], x], [s.y, b[1] - a[1], y]]) {
        if (!m && Math.abs(d) < 1.5) continue;
        q.xx = q.xx * FORGET + m * m;
        q.xy = q.xy * FORGET + m * d;
        q.yy = q.yy * FORGET + d * d;
      }
    }
    let best = null;
    sums.forEach((s) => {
      const how = (q) => q.xx > 0 && q.yy > 40 ? q.xy * q.xy / (q.xx * q.yy) : 0, rx = how(s.x), ry = how(s.y), w = s.x.yy + s.y.yy, v = w ? (rx * s.x.yy + ry * s.y.yy) / w : 0;
      if (!best || v > best.v) best = { v, lag: s.lag, n: s.n, gx: rx > 0.5 ? s.x.xy / s.x.xx : 0, gy: ry > 0.5 ? s.y.xy / s.y.xx : 0 };
    });
    link = best.v > 0.55 ? best : null;
  }
  return {
    mouse(t, x, y) {
      const p = mouse[mouse.length - 1];
      mouse.push([t, x, y, SOFT.map((soft, n) => n && p ? steps(t, n) : [x, y])]);
      while (mouse.length > 2 && mouse[1][0] < t - 1500) mouse.shift();
    },
    /** The name was at x, y (px) in the picture taken at time at. */
    seen(name, x, y, at) {
      const o = names.get(name);
      if (!o || at - o.at > 150 || at <= o.at) return names.set(name, { x, y, at, vx: 0, vy: 0, ex: 0, ey: 0, shown: null, past: [[x, y, at]] });
      now = 0;
      const dt = at - o.at, dx = x - o.x, dy = y - o.y, was = o.shown && this.at(name, o.shown[2]);
      // Over several pictures: the time of one alone is not exact enough.
      while (o.past.length > 1 && o.past[1][2] <= at - SPAN_MS) o.past.shift();
      const f = o.past[0];
      learn(x - f[0], y - f[1], f[2], at);
      o.past.push([x, y, at]);
      const a = steps(o.at - (link?.lag || 0), link?.n), b = steps(at - (link?.lag || 0), link?.n);
      const rx = (dx - (link ? link.gx * (b[0] - a[0]) : 0)) / dt, ry = (dy - (link ? link.gy * (b[1] - a[1]) : 0)) / dt;
      const how = link ? KV : 0.35;
      o.vx += (rx - o.vx) * how;
      o.vy += (ry - o.vy) * how;
      Object.assign(o, { x, y, at });
      // A correction is spread over a few pictures instead of a jump.
      if (was) {
        o.ex = o.ey = 0;
        const now = this.at(name, o.shown[2]);
        o.ex = was[0] - now[0];
        o.ey = was[1] - now[1];
        o.et = o.shown[2];
        if (Math.hypot(o.ex, o.ey) > 160) o.ex = o.ey = 0;
      }
    },
    /** Where it is at time t. */
    at(name, t) {
      const o = names.get(name);
      if (!o) return null;
      const far = Math.max(0, Math.min(90, t - o.at)), a = steps(o.at - (link?.lag || 0), link?.n), b = steps(t - (link?.lag || 0), link?.n), slow = Math.hypot(o.vx, o.vy) < 0.03 ? 0 : 1, k = o.et ? Math.exp(-Math.max(0, t - o.et) / EASE) : 0;
      return [o.x + (link ? link.gx * (b[0] - a[0]) : 0) + o.vx * far * slow + o.ex * k, o.y + (link ? link.gy * (b[1] - a[1]) : 0) + o.vy * far * slow + o.ey * k];
    },
    show(name, t, at = 0) {
      now = at;
      const p = this.at(name, t), o = names.get(name);
      if (o) o.shown = [p[0], p[1], t];
      return p;
    },
    forget: (name) => names.delete(name),
    link: () => link
  };
}
