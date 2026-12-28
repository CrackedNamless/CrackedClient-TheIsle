/* Finds the name labels that the game draws over group members, in the brightness of a picture of the screen.
   The game writes them in Montserrat Medium, a whole number of pixels high (18 on a 1440p screen), on a dark box 40/18 as high.
   px below is that number. */
const nameFinder = (() => {
  const INK = 165, FONT = "Montserrat, sans-serif";
  const glyphs = {};
  function glyph(ch, px) {
    const key = px + ch;
    if (glyphs[key]) return glyphs[key];
    const left = Math.ceil(px / 3), top = Math.ceil(px * 1.05), w = Math.ceil(px * 1.7) + left, h = top + Math.ceil(px * 0.32);
    const g = new OffscreenCanvas(w, h).getContext("2d", { willReadFrequently: true });
    g.fillStyle = "#000";
    g.fillRect(0, 0, w, h);
    g.fillStyle = "#fff";
    g.font = `500 ${px}px ${FONT}`;
    g.fillText(ch, left, top);
    const d = g.getImageData(0, 0, w, h).data, t = new Uint8Array(w * h);
    let x0 = w, x1 = -1, y0 = h, y1 = -1;
    for (let i = 0; i < t.length; i++) if ((t[i] = d[i * 4]) >= INK) {
      const x = i % w, y = (i - x) / w;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
    return glyphs[key] = { t, w, h, left, top, adv: Math.max(1, Math.round(g.measureText(ch).width)), ink: x1 < 0 ? null : { x0: x0 - left, x1: x1 - left, y0: y0 - top, y1: y1 - top } };
  }
  /** Letters that the font does not have are drawn by the game with another one: only the longest part without them is looked for. */
  const KNOWN = /(?:\p{Script=Latin}|\p{Script=Cyrillic}|[ -~\u00a1-\u00bf\u2013\u2014\u2018-\u201e\u2026\u20ac])+/gu;
  function readable(name) {
    const parts = [...String(name).trim().matchAll(KNOWN)].map((m) => ({ text: m[0].trim(), from: m.index + m[0].length - m[0].trimStart().length })).sort((a, b) => b.text.length - a.text.length), p = parts[0];
    if (!p || p.text.length < 2) return null;
    const all = String(name).trim();
    return { text: p.text, before: [...all.slice(0, p.from)].length, after: [...all.slice(p.from + p.text.length)].length };
  }
  /** What a name looks like. `at`: where each letter starts, when known from the picture. */
  function template(name, px, at = null) {
    const pad = 2, part = readable(name);
    if (!part) return null;
    const chars = [...part.text].slice(0, 40), pos = [];
    let x = 0;
    for (const [i, ch] of chars.entries()) {
      pos.push(at ? at[i] : x);
      x = pos[i] + glyph(ch, px).adv;
    }
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    chars.forEach((ch, i) => {
      const k = glyph(ch, px).ink;
      if (!k) return;
      x0 = Math.min(x0, pos[i] + k.x0);
      x1 = Math.max(x1, pos[i] + k.x1);
      y0 = Math.min(y0, k.y0);
      y1 = Math.max(y1, k.y1);
    });
    if (x1 - x0 < 4 || x1 - x0 > px * 60) return null;
    const w = x1 - x0 + 1 + pad * 2, h = y1 - y0 + 1 + pad * 2, t = new Float32Array(w * h), left = pad - x0, base = pad - y0;
    chars.forEach((ch, i) => {
      const g = glyph(ch, px);
      for (let r = 0; r < g.h; r++) for (let c = 0; c < g.w; c++) {
        const v = g.t[r * g.w + c], X = pos[i] - g.left + c + left, Z = r - g.top + base;
        if (v && X >= 0 && X < w && Z >= 0 && Z < h) t[Z * w + X] = Math.min(255, t[Z * w + X] + v);
      }
    });
    let sum = 0, sq = 0;
    for (const v of t) sum += v;
    for (let i = 0; i < t.length; i++) sq += (t[i] -= sum / t.length) * t[i];
    // Some points of the letters and next to them, to try many places quickly.
    const pts = [], step = Math.max(1, Math.round(t.length / 260));
    for (let i = 0; i < t.length; i += step) pts.push(i);
    return { name, px, chars, before: part.before, after: part.after, w, h, t, norm: Math.sqrt(sq), ink: { x0: pad, x1: w - pad - 1, y0: pad, y1: h - pad - 1 }, base, left, advance: x, pts, fitted: !!at };
  }
  /** The game rounds the width of every letter: follows the name letter by letter from x, baseline y. */
  function follow(Y, W, H, t, x, y, only = 0) {
    const at = [], px = t.px;
    let cost = 0;
    let X = x, bg = 0, n = 0;
    for (let c = 0; c < t.w; c += 3, n++) bg += Y[Math.max(0, y - t.base - 1) * W + Math.min(W - 1, x + c)] || 0;
    bg = Math.min(140, bg / n);
    for (const [i, ch] of (only ? t.chars.slice(0, only) : t.chars).entries()) {
      const g = glyph(ch, px);
      let best = [Infinity, X];
      if (g.ink) for (const d of i ? [0, 1, -1] : [0]) {
        const x0 = X + d;
        let e = 0;
        for (let r = g.ink.y0 - 1; r <= g.ink.y1 + 1; r++) for (let c = Math.min(0, g.ink.x0); c < g.adv; c++) {
          const v = Y[(y + r) * W + x0 + c] - bg - (g.t[(r + g.top) * g.w + c + g.left] || 0) * (255 - bg) / 255;
          e += v * v;
        }
        if (e < best[0]) best = [e, x0];
      }
      at.push(best[1] - x);
      if (g.ink) cost += best[0];
      X = best[1] + g.adv;
    }
    return only ? cost : at;
  }
  /** -1..1, how much the picture at x, y looks like the name. */
  function score(Y, W, H, t, x, y) {
    if (x < 0 || y < 0 || x + t.w > W || y + t.h > H) return -1;
    let s = 0, q = 0, dot = 0;
    for (let r = 0, i = 0; r < t.h; r++) {
      let p = (y + r) * W + x;
      for (let c = 0; c < t.w; c++, i++, p++) {
        const v = Y[p];
        s += v;
        q += v * v;
        dot += v * t.t[i];
      }
    }
    const varc = q - s * s / t.t.length;
    return varc < t.t.length * 60 ? -1 : dot / (Math.sqrt(varc) * t.norm);
  }
  function rough(Y, W, H, t, x, y) {
    if (x < 0 || y < 0 || x + t.w > W || y + t.h > H) return -1;
    let s = 0, q = 0, dot = 0, ts = 0, tq = 0;
    for (const i of t.pts) {
      const c = i % t.w, v = Y[(y + (i - c) / t.w) * W + x + c], k = t.t[i];
      s += v;
      q += v * v;
      dot += v * k;
      ts += k;
      tq += k * k;
    }
    const n = t.pts.length, a = q - s * s / n, b = tq - ts * ts / n;
    return a < n * 60 ? -1 : (dot - s * ts / n) / Math.sqrt(a * b);
  }
  function around(Y, W, H, t, x, y, r) {
    let best = { v: -1, x, y };
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
      const v = score(Y, W, H, t, x + i, y + j);
      if (v > best.v) best = { v, x: x + i, y: y + j };
    }
    return best;
  }
  /** Pieces of the picture that could be a line of white text on a dark box. */
  function lines(Y, W, H, px) {
    const k = px / 18, step = Math.max(2, Math.round(3 * k)), gap = Math.ceil(12 * k) + 1, minW = 12 * k, maxW = 520 * k, maxH = 26 * k, open = [], done = [];
    for (let y = 0; y < H; y += step) {
      const row = y * W, runs = [];
      let a = -1, b = 0, n = 0;
      for (let x = 0; x < W; x += 2) {
        if (Y[row + x] < INK) continue;
        if (a >= 0 && x - b > gap) {
          runs.push([a, b, n]);
          a = -1;
        }
        if (a < 0) {
          a = x;
          n = 0;
        }
        b = x;
        n++;
      }
      if (a >= 0) runs.push([a, b, n]);
      for (const [x0, x1, c] of runs) {
        // Sky, water and other bright surfaces are not text.
        if (x1 - x0 > maxW || x1 - x0 > 30 * k && c * 2 > (x1 - x0) * 0.85) continue;
        const hit = open.filter((o) => x0 <= o.x1 + gap && x1 >= o.x0 - gap);
        let o = hit[0];
        if (!o) open.push(o = { x0, x1, y0: y, y1: y, n: 0 });
        for (const z of hit.slice(1)) {
          o.x0 = Math.min(o.x0, z.x0);
          o.x1 = Math.max(o.x1, z.x1);
          o.y0 = Math.min(o.y0, z.y0);
          o.n += z.n;
          open.splice(open.indexOf(z), 1);
        }
        o.x0 = Math.min(o.x0, x0);
        o.x1 = Math.max(o.x1, x1);
        o.y1 = y;
        o.n += c;
      }
      for (let i = open.length - 1; i >= 0; i--) {
        const o = open[i];
        if (y - o.y1 < step * 2) continue;
        open.splice(i, 1);
        const w = o.x1 - o.x0, h = o.y1 - o.y0;
        if (w >= minW && w <= maxW && h >= 5 * k && h <= maxH && o.n * 2 * step < w * (h + step) * 0.8) done.push(o);
      }
    }
    return done;
  }
  /** templates: one per name; last: name -> what this returned for the picture before; fits: kept by the caller, the names as the game writes them; until: no search for new names after that time.
      Returns name -> { x, y, v, t }: corner and likeness of the template t. */
  function find(Y, W, H, templates, last = {}, fits = {}, until = Infinity) {
    if (!templates.length) return {};
    const out = {}, px = templates[0].px, k = px / 18, places = lines(Y, W, H, px).filter((p) => p.x0 > 20 && p.y0 > 20 && p.x1 < W - 20 && p.y1 < H - 20);
    for (const plain of templates) {
      const t = fits[plain.name] || plain, iw = t.ink.x1 - t.ink.x0;
      let best = { v: -1 };
      if (t.fitted) {
        for (const p of places) {
          if (Math.abs(p.x1 - p.x0 - iw) > 3) continue;
          const q = around(Y, W, H, t, p.x0 - t.ink.x0, p.y0 - t.ink.y0 - 1, 3);
          if (q.v > best.v) best = q;
        }
        // Close to where it was: also works with another label or something bright partly in the way.
        const l = last[t.name];
        if (best.v < 0.8 && l) {
          const R = Math.round(36 * k), gx = l.x + Math.round(l.vx || 0), gy = l.y + Math.round(l.vy || 0);
          let g = { v: -1 };
          for (let j = -R; j <= R; j += 2) for (let i = -R; i <= R; i += 2) {
            const v = rough(Y, W, H, t, gx + i, gy + j);
            if (v > g.v) g = { v, x: gx + i, y: gy + j };
          }
          if (g.v > 0.3) g = around(Y, W, H, t, g.x, g.y, 2);
          if (g.v > 0.7) best = g;
        }
        if (best.v > 0.7) {
          out[t.name] = { x: best.x, y: best.y, v: best.v, t };
          continue;
        }
      }
      if (Date.now() > until) continue;
      best = { v: -1 };
      const slack = 3 + Math.ceil(t.chars.length * 0.5), pw = plain.ink.x1 - plain.ink.x0, starts = [];
      const tryAt = (x0, y0) => {
        const x = x0 + plain.left - plain.ink.x0, y = y0 + plain.base - plain.ink.y0;
        if (x > 8 && x + pw + 30 * k < W) starts.push([follow(Y, W, H, plain, x, y, 3), x, y]);
      };
      for (const p of places) {
        const more = p.x1 - p.x0 - pw, from = starts.length;
        if (more < -slack || more > 90 * k) continue;
        for (let j = -Math.max(2, Math.round(3 * k)) - 1; j <= 2; j++) {
          for (let i = -3; i <= 2; i++) tryAt(p.x0 + i, p.y0 + j);
          // Something bright on the left of the name.
          if (more > slack) for (let i = -slack; i <= slack; i++) tryAt(p.x1 - pw + i, p.y0 + j);
        }
        // The places where its first letters fit best.
        for (const [, x, y] of starts.splice(from).sort((p, q) => p[0] - q[0]).slice(0, 4)) {
          const n = template(t.name, px, follow(Y, W, H, plain, x, y)), v = n ? score(Y, W, H, n, x - n.left, y - n.base) : -1;
          if (v > best.v) best = { v, x: x - n.left, y: y - n.base, t: n };
        }
      }
      if (best.v > 0.85) {
        out[t.name] = best;
        if (best.v > 0.9) fits[t.name] = best.t;
      }
    }
    // One label is one name.
    const all = Object.entries(out).sort((p, q) => q[1].v - p[1].v);
    all.forEach(([n, f], i) => {
      if (all.slice(0, i).some(([m, g]) => out[m] && Math.abs(g.y - f.y) < 8 * k && Math.abs(g.x - f.x) < 20 * k)) delete out[n];
    });
    return out;
  }
  /** The dark box of a name found at x, y. */
  function box(f) {
    const t = f.t, k = t.px / 18, other = t.px * 0.9;
    return { x: f.x + t.left - 14 * k - t.before * other, y: f.y + t.base - 26 * k, w: t.advance + 28.5 * k + (t.before + t.after) * other, h: 40 * k };
  }
  /** Heights to try on a screen with H lines, the likely ones first. */
  function sizes(H) {
    const s = H / 81;
    return [...new Set([s, H / 80, s - 1, s + 1, s * 0.75, s * 0.8, s * 0.85, s * 0.9, s * 1.1, s * 1.2, s * 1.25, s * 1.333, s * 1.5, 13, 18].map(Math.round))].filter((v) => v >= 9 && v <= 60);
  }
  return { template, find, box, sizes, lines, score, around };
})();
