/** How the mouse turns the view, learned by itself: the server's direction of every message against the steps of the mouse in between. Nothing learned yet or a controller: the arrow follows the server as before. */
function mmMouse() {
  const LAGS = 21, LAG_MS = 50, KEEP = 60, CAP = 0.6, OLD_MS = 1700, wrap = (d) => mmAngleDiff(0, d % (Math.PI * 2)), cost = (v) => Math.min(CAP, Math.abs(wrap(v)));
  // The usual speed to begin with. A speed that works is kept: worked out again from every message it wanders, and the map with it.
  let k = 0.00223, lag = 5, on = true, rest = null, frozen = 0, parked = false, heard = 0, other = 0, x = null, a = 0, at = -1e9, last = null, saved = "", doubt = [], judged = null, base = null, loose = 0;
  const hist = [], pairs = [], recent = [], sure = [];
  try {
    const s = JSON.parse(localStorage.getItem("cc:mouse-turn-5") || "null");
    if (s && Math.abs(s.k) > 5e-5 && Math.abs(s.k) < 0.03 && s.lag >= 0 && s.lag < LAGS) ({ k, lag } = s), on = true;
  } catch {
  }
  /** Steps (1) or angle (2) at a time. */
  const back = (t, i) => {
    let n = hist.length - 1;
    if (n < 0) return i === 1 ? x ?? 0 : a;
    while (n > 0 && hist[n][0] > t) n--;
    const p = hist[n], q = hist[n + 1];
    return !q || t <= p[0] ? p[i] : p[i] + (q[i] - p[i]) * (t - p[0]) / (q[0] - p[0]);
  };
  const keep = () => {
    const s = JSON.stringify({ k: +k.toPrecision(4), lag });
    if (s !== saved) try {
      localStorage.setItem("cc:mouse-turn-5", saved = s);
    } catch {
    }
  };
  /** From one rest of the mouse to a later one: how late the server is does not matter there, so only this may change a speed that works. */
  const settle = (yaw) => {
    const dx = rest ? x - rest.x : 0;
    if (rest && Math.abs(dx * k) < 0.35) return;
    if (rest && Math.abs(dx * k) < 2.6 && yaw !== rest.yaw) {
      sure.push((dx * k + wrap(yaw - rest.yaw - dx * k)) / dx);
      if (sure.length > 9) sure.shift();
      const mid = [...sure].sort((p, q) => p - q)[sure.length >> 1];
      if (sure.length >= 5 && sure.filter((v) => Math.abs(v / mid - 1) < 0.025).length >= Math.max(5, sure.length * 0.7) && Math.abs(mid / k - 1) > 0.004) k = mid, keep();
    }
    rest = { x, yaw };
  };
  const learn = () => {
    // A speed that was right before needs less proof than a new one.
    const big = pairs.filter((p) => Math.abs(p.dy) > 0.14).length;
    if (big < (k ? 4 : 8)) return;
    let all = 0, best = [1e9, 0, 0];
    for (const p of pairs) all += cost(p.dy) * p.w;
    const look = (from, to, by, sign, step) => {
      for (let q = from; q < to; q *= by) for (let l = 0; l < LAGS; l += step) {
        let s = 0;
        for (const p of pairs) s += cost(p.dy - sign * q * p.dx[l]) * p.w;
        if (s < best[0]) best = [s, sign * q, l];
      }
    };
    // Known: only how late the server is. Otherwise all speeds, both ways.
    if (k) look(Math.abs(k), Math.abs(k) * 1.001, 1.01, Math.sign(k), 1);
    if (!on && (!k || best[0] > all * 0.5 && big >= 12)) {
      best = [1e9, 0, 0];
      for (const sign of [1, -1]) look(1e-4, 0.02, 1.04, sign, 2);
      if (k && best[0] > all * 0.35) return;
    }
    // The speed was changed in the options: now and then all of them are tried, and one that fits far better twice in a row is taken.
    if (on && pairs.length >= 20 && ++heard % 6 === 0) {
      const kept = best, some = pairs.splice(0, pairs.length - 20);
      let few = 0, mine = 0, q = 0;
      for (const p of pairs) few += cost(p.dy) * p.w, mine += cost(p.dy - k * p.dx[lag]) * p.w;
      let fits = false;
      if (mine > few * 0.5) {
        best = [1e9, 0, 0];
        for (const sign of [1, -1]) look(1e-4, 0.02, 1.04, sign, 2);
        q = best[1];
        fits = best[0] < few * 0.35 && best[0] < mine * 0.5;
      }
      if (fits && other && Math.abs(q / other - 1) < 0.06) {
        // Exactly: the mouse alone turns the map, a small mistake adds up.
        look(Math.abs(q) * 0.96, Math.abs(q) * 1.04, 1.002, Math.sign(q), 1);
        k = best[1];
        lag = best[2];
        other = 0;
        sure.length = recent.length = 0;
        rest = null;
        return keep();
      }
      other = fits ? q : 0;
      pairs.unshift(...some);
      best = kept;
    }
    if (best[0] > all * 0.5) return;
    const was = on;
    if (!on) k = best[1];
    lag = on ? lag + Math.sign(best[2] - lag) : best[2];
    on = true;
    keep();
    if (!was) console.log(`[Minimap] the arrow follows the mouse: ${(k * 180 / Math.PI).toFixed(3)} degrees a step, server ${lag * LAG_MS} ms behind`);
  };
  return {
    /** Batch from the main process: [time, steps that turned the view so far]. True when the arrow has something to do. */
    steps(l, now) {
      for (const [t, turn] of l) {
        if (x === null) x = turn;
        if (turn === x) continue;
        const local = t - performance.timeOrigin, when = Math.max(hist.length ? hist[hist.length - 1][0] : 0, Math.abs(local - now) < 200 ? Math.min(local, now) : now);
        if (!hist.length || when - hist[hist.length - 1][0] > 30) hist.push([when - 1, x, a]);
        if (on && !parked) a += k * (turn - x), at = now;
        x = turn;
        hist.push([when, x, a]);
      }
      while (hist.length > 2 && hist[1][0] < now - 5e3) hist.shift();
      return on && now - at < 50;
    },
    /** The mouse was not read for a while (another window, a menu, a new life): the view may be anywhere. */
    fresh(now) {
      loose = now;
    },
    busy: (now) => now - at < 120,
    /** Turned so far, a blink ago: the steps come in small heaps, their times do not. */
    angle: (now) => now === void 0 || now - at > 60 ? a : back(now - 7, 2),
    state: () => ({ on, k, lag, pairs: pairs.length }),
    /** A direction from the server: what is left of it without the turning of the mouse. */
    told(yaw, stamp, now) {
      // The same message is handed over again whenever anything else changes: it says nothing about now.
      if (base !== null && stamp !== void 0 && stamp === last?.stamp) return base;
      // The same direction to the last digit although the mouse went on: the server has stopped sending new ones. That is no news.
      if (on && base !== null && last && yaw === last.yaw && (parked || Math.abs((x ?? 0) - last.dx[0]) * Math.abs(k) > 0.05)) {
        last.stamp = stamp;
        // For long: not the server, the player looks around without turning.
        if (++frozen > 12) parked = true, base = wrap(yaw - a);
        return base;
      }
      if (parked) parked = false, base = null;
      frozen = 0;
      const dx = [];
      for (let i = 0; i < LAGS; i++) dx.push(back(now - i * LAG_MS, 1));
      const w = last, dt = w ? now - w.now : 0, calm = Math.max(...dx) - Math.min(...dx) < 25, gap = !w || loose > w.now - 1500 || dt > 6e3;
      last = { stamp, now, yaw, dx, calm };
      if (!gap && dt > 250 && dt < 3500) {
        const p = { dy: wrap(yaw - w.yaw), dx: dx.map((v, i) => v - w.dx[i]), w: calm && w.calm ? 3 : 1 };
        if (Math.abs(p.dy) > 0.06 || Math.abs(p.dx[lag]) > 40) {
          pairs.push(p);
          if (pairs.length > KEEP) pairs.shift();
          learn();
        }
      }
      const told = wrap(yaw - back(now - lag * LAG_MS, 2));
      if (base === null || gap) {
        rest = null;
        judged = { yaw, a };
        // The view did not turn while the mouse was not read (menus, another window), and a silent server says nothing: what is shown stays, unless the next messages agree on something else.
        if (base === null) return doubt = [], base = told;
      }
      // The server repeats directions of up to a second and a half ago: of all the times it can be from, the one that agrees with what is shown.
      let near = 9, low = 1e9, high = -1e9;
      for (let d = 0; d <= OLD_MS; d += 10) {
        const q = back(now - d, 2), r = mmAngleDiff(base, wrap(yaw - q));
        if (Math.abs(r) < Math.abs(near)) near = r;
        if (q < low) low = q;
        if (q > high) high = q;
      }
      const still = high - low < 0.05 && now - loose > OLD_MS, off = mmAngleDiff(base, told);
      if (on && still) settle(yaw);
      if (!gap && (still || Math.abs(near) > 0.1)) {
        // Here it can be told whether the mouse still turns the view: a controller, or looking around without turning, says no.
        const turned = a - judged.a, moved = wrap(yaw - judged.yaw);
        if (k && Math.abs(turned) > 0.12) {
          recent.push([cost(still ? off : near), Math.max(cost(moved), cost(turned))]);
          if (recent.length > 16) recent.shift();
          const sum = (i) => recent.reduce((s, r) => s + r[i], 0);
          if (on && recent.length >= 15 && sum(0) > sum(1) * 0.95) on = false, rest = null, recent.length = 0, pairs.length = 0, sure.length = 0;
        }
        judged = { yaw, a };
      }
      // Mouse at rest for long: whatever turns the view, a controller perhaps, only the server knows it.
      const quiet = now - Math.max(loose, at, hist.length ? hist[hist.length - 1][0] : -1e9) > 4e3;
      if (!on || quiet) return doubt = [], base = told;
      const wide = high - low;
      if (Math.abs(near) < 0.3) {
        // Fits: the mouse alone turns the map. Put right only while it rests, or when the difference has grown.
        if (wide < 0.6) doubt = [];
        if (still) base += near * 0.5;
        else if (Math.abs(near) > 0.05) base += (near - Math.sign(near) * 0.05) * 0.5;
      } else {
        // Does not fit: an old message, unless another one of the last ones means the same direction, or none of them fits.
        const one = { now, wide, mid: wrap(yaw - (low + high) / 2) }, apart = (p) => Math.abs(mmAngleDiff(p.mid, one.mid)) - (p.wide + wide) / 2;
        doubt = doubt.filter((p) => now - p.now < 6e4);
        const same = doubt.find((p) => now - p.now > 900 && Math.min(p.wide, wide) < 0.8 && apart(p) < 0.15);
        doubt.push(one);
        if (same || doubt.length > 2 && wide < 0.3) base = same && same.wide < wide ? same.mid : one.mid, doubt = [];
      }
      return base = wrap(base);
    }
  };
}
/** The own place carried on with what the player does: the keys and the view say where to, the server has said how fast. Its messages (a second apart, more than half a second old) only put it right. */
function mmWalk() {
  const LAG = 600, hist = [], speed = [0, 0, 0, 0], good = [0, 0, 0, 0];
  let mask = 0, vx = 0, vy = 0, ux = 0, uy = 0, X = 0, Y = 0, UX = 0, UY = 0, t = 0, on = false, trust = 0.6, tx = 0, ty = 0, ex = 0, ey = 0, last = null, blocked = false, seen = 0;
  const back = (when) => {
    let n = hist.length - 1;
    while (n > 0 && hist[n][0] > when) n--;
    return hist[n];
  };
  const gait = (m) => (m & 16 ? 1 : 0) + (m & 32 ? 2 : 0);
  return {
    keys(m) {
      mask = m;
    },
    state: () => ({ on, trust, speed }),
    /** Every look: `angle` is where the arrow points. */
    step(now, angle) {
      const dt = now - t;
      t = now;
      if (dt > 400 || dt < 0) return hist.length = 0, on = false, last = null, void (vx = vy = ux = uy = 0);
      const f = (mask & 1 ? 1 : 0) - (mask & 4 ? 1 : 0), r = (mask & 8 ? 1 : 0) - (mask & 2 ? 1 : 0), g = gait(mask), go = f || r, h = go ? angle + Math.atan2(r, f) : 0, v = go && !blocked ? speed[g] : 0;
      // A body needs a moment to start, turn and stop.
      const s = 1 - Math.exp(-dt / 220), wx = go ? Math.sin(h) : 0, wy = go ? -Math.cos(h) : 0;
      ux += (wx - ux) * s;
      uy += (wy - uy) * s;
      vx += (wx * v - vx) * s;
      vy += (wy * v - vy) * s;
      X += vx * dt;
      Y += vy * dt;
      UX += ux * dt;
      UY += uy * dt;
      if (go) seen = now;
      const e = Math.exp(-dt / 600);
      ex *= e;
      ey *= e;
      const row = [now, X, Y, UX, UY, go ? g : -1];
      if (hist.length > 1 && now - hist[hist.length - 2][0] < 25) hist[hist.length - 1] = row;
      else hist.push(row);
      while (hist.length > 2 && hist[1][0] < now - 6e3) hist.shift();
    },
    /** A place from the server. */
    told(x, y, stamp, now) {
      if (!hist.length || last && stamp === last.stamp) return;
      const p = back(now - LAG), w = last;
      last = { x, y, stamp, now, p };
      const sx = tx + X + ex, sy = ty + Y + ey;
      tx = x - p[1];
      ty = y - p[2];
      if (w && now - w.now > 300 && now - w.now < 3500) {
        const dx = x - w.x, dy = y - w.y, qx = p[3] - w.p[3], qy = p[4] - w.p[4], u = Math.hypot(qx, qy), d = Math.hypot(dx, dy), span = now - w.now, one = p[5] >= 0 && hist.every((h) => h[0] < w.now - LAG || h[0] > now - LAG || h[5] === p[5]);
        if (d > 3e4) return on = false, void (ex = ey = 0);
        if (u > span * 0.5 && d > 80) trust += ((dx * qx + dy * qy) / (u * d) - trust) * 0.2;
        else if (u < span * 0.1 && d > span * 0.15) trust += (0 - trust) * 0.2;
        if (one && u > span * 0.6) {
          const v = Math.max(0, (dx * qx + dy * qy) / (u * u)), i = p[5];
          // Against a rock, or drinking: the keys do nothing.
          blocked = good[i] > 2 && v < speed[i] * 0.12;
          if (!blocked && v > 0.02 && v < 3) speed[i] += (v - speed[i]) / Math.min(5, ++good[i]);
        } else if (d > 80) blocked = false;
      }
      const was = on;
      on = trust > 0.35 && now - seen < 2e4 && speed.some((v) => v > 0);
      if (was && on) ex = sx - tx - X, ey = sy - ty - Y;
    },
    /** Puts the drawn place there; from one way to the other without a jump. */
    place(tr) {
      tr.rawx = tr.x;
      tr.rawy = tr.y;
      if (on !== !!tr.walks) {
        tr.walks = on;
        if (on) ex = (tr.sxs ?? tr.x) - tx - X, ey = (tr.sys ?? tr.y) - ty - Y;
        else tr.jx = tr.sxs - tr.x, tr.jy = tr.sys - tr.y, tr.jt = t;
      }
      if (on) tr.x = tx + X + ex, tr.y = ty + Y + ey;
      else if (tr.jt) {
        const q = Math.exp(-(t - tr.jt) / 400);
        tr.x += tr.jx * q;
        tr.y += tr.jy * q;
        if (q < 0.01) tr.jt = 0;
      }
      tr.sxs = tr.x;
      tr.sys = tr.y;
    }
  };
}
