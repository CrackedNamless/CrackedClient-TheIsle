/* Health, stamina, growth, food and water of a group member, as a plate on the name that the game shows over the dinosaur. */
(() => {
  const ICONS = {
    health: ["#e5604f", 1, "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"],
    stamina: ["#84c46c", 1, "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"],
    growth: ["#c4b5fd", 0, "M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4M5 21h14"],
    hunger: ["#e6a551", 0, "M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23M8.29 12.71l-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59"],
    thirst: ["#5cb0ea", 0, "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05zM12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"]
  };
  const css = document.createElement("style");
  css.textContent = `.nb-root{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:1}
.nb{position:absolute;left:0;top:0;will-change:transform;opacity:0;transition:opacity .14s linear}
.nb.on{opacity:1}
.nb-card{box-sizing:border-box;padding:.5em .6em .42em;border-radius:.3em;background:linear-gradient(180deg,rgba(20,18,28,.88),rgba(9,8,13,.82));border:1px solid rgba(255,255,255,.1);box-shadow:0 .12em .6em rgba(0,0,0,.45);font:700 1em/1 Rajdhani,sans-serif;color:#fff;font-variant-numeric:tabular-nums}
.nb svg{width:.95em;height:.95em;flex:none;display:block}
.nb-bar{display:flex;align-items:center;gap:.42em;height:.8em;margin-bottom:.26em}
.nb-track{position:relative;flex:1;height:.56em;border-radius:.16em;background:rgba(255,255,255,.12);overflow:hidden}
.nb-bar.thin .nb-track{height:.34em}
.nb-track i{position:absolute;inset:0 auto 0 0;border-radius:.16em 0 0 .16em;box-shadow:inset 0 .1em 0 rgba(255,255,255,.22)}
.nb-track::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent calc(25% - 1px),rgba(9,8,13,.7) 0 25%,transparent 0 calc(50% - 1px),rgba(9,8,13,.7) 0 50%,transparent 0 calc(75% - 1px),rgba(9,8,13,.7) 0 75%,transparent 0)}
.nb-bar b{width:1.55em;text-align:right;font-weight:700;font-size:.92em}
.nb-nums{display:flex;margin-top:.42em;padding-top:.4em;border-top:1px solid rgba(255,255,255,.09)}
.nb-nums span{flex:1;display:flex;align-items:center;justify-content:center;gap:.26em;font-size:.94em}
.nb-nums span+span{border-left:1px solid rgba(255,255,255,.09)}
.nb-nums small{font-size:.72em;font-weight:600;opacity:.6;margin-left:-.2em}
.nb .low{color:#ff7b7b}`;
  document.head.append(css);
  const root = document.createElement("div");
  root.className = "nb-root";
  document.body.prepend(root);
  const cards = new Map(), motion = nameMotion(), HOLD_MS = 180, clock = () => performance.timeOrigin + performance.now();
  /** How long a drawing needs to reach the screen, different on every PC: a tiny dark dot on the left edge changes its tone
      now and then, and the picture of the screen shows when that arrives. */
  const delay = {
    ms: 20,
    step: 8,
    dot: null,
    light: false,
    wait: 0,
    turns: [],
    got: [],
    last: null,
    lo: 255,
    hi: 0,
    blink(ts) {
      if (!this.dot || ts - (this.turns.at(-1)?.[0] || 0) < this.wait) return;
      // Never in step with the pictures, or the same mistake would come every time.
      this.wait = (this.got.length < 24 ? 110 : 900) + Math.random() * 50;
      this.light = !this.light;
      this.dot.style.background = this.light ? "#484848" : "#101010";
      this.turns.push([ts, this.light]);
      if (this.turns.length > 8) this.turns.shift();
    },
    seen(mark, at, edge) {
      if (mark == null || !edge) return;
      if (!this.dot) {
        this.dot = document.createElement("div");
        root.append(this.dot);
      }
      this.dot.style.cssText = `position:absolute;left:${edge[0]}px;top:${Math.round(edge[1]) - 2}px;width:4px;height:4px;background:${this.light ? "#484848" : "#101010"}`;
      this.lo = Math.min(this.lo + 0.2, mark);
      this.hi = Math.max(this.hi - 0.2, mark);
      const now = this.hi - this.lo < 20 ? null : mark > (this.hi + this.lo) / 2, was = this.last;
      this.last = [at, now];
      if (now == null || !was || was[1] == null || was[1] === now || at - was[0] > 60) return;
      const t = this.turns.findLast((x) => x[1] === now && performance.timeOrigin + x[0] < at);
      if (!t) return;
      // Between two pictures, and the last of the drawings in between is the one that shows.
      const d = (at + was[0]) / 2 + this.step / 2 - performance.timeOrigin - t[0];
      if (d > 120) return;
      this.got.push(d);
      if (this.got.length > 40) this.got.shift();
      if (this.got.length < 5) return;
      const l = [...this.got].sort((a, b) => a - b).slice(this.got.length / 5 | 0, Math.ceil(this.got.length * 0.8));
      this.ms = l.reduce((a, b) => a + b, 0) / l.length;
    },
    stop() {
      this.dot?.remove();
      this.dot = this.last = null;
      this.turns = [];
    }
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" fill="${ICONS[k][1] ? ICONS[k][0] : "none"}" stroke="${ICONS[k][0]}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${ICONS[k][2]}"/></svg>`;
  const num = (v) => typeof v === "number" ? Math.round(Math.max(0, Math.min(100, v))) : null;
  const FILL = { health: "linear-gradient(90deg,#c9403a,#ef6f5c)", stamina: "linear-gradient(90deg,#5fa04c,#96d67c)" };
  function html(s) {
    const low = (k) => k !== "growth" && num(s[k]) <= 20 ? ' class="low"' : "";
    const bars = ["health", "stamina"].filter((k) => num(s[k]) != null).map((k) => `<div class="nb-bar${k === "stamina" ? " thin" : ""}">${svg(k)}<div class="nb-track"><i style="width:${num(s[k])}%;background:${low(k) ? "#ff4d4d" : FILL[k]}"></i></div><b${low(k)}>${num(s[k])}</b></div>`).join("");
    const nums = ["growth", "hunger", "thirst"].filter((k) => num(s[k]) != null).map((k) => `<span${low(k)}>${svg(k)}${num(s[k])}<small>%</small></span>`).join("");
    return `<div class="nb-card">${bars}${nums ? `<div class="nb-nums">${nums}</div>` : ""}</div>`;
  }
  const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  let running = 0, drawn = 0, prev = 0, period = 8;
  /** Above the name; elsewhere when that would cover another name, because then the client could not see that one. */
  function place(c, b, labels, used) {
    const mid = b.x + b.w / 2 - c.w / 2, gap = Math.round(c.h * 0.06), side = b.y + b.h / 2 - c.h / 2;
    const spots = [[mid, b.y - c.h - gap], [mid, b.y + b.h + gap], [b.x + b.w + gap, side], [b.x - c.w - gap, side]].map(([x, y]) => ({ x, y, w: c.w, h: c.h }));
    const free = (s, m = 0) => {
      const r = { x: s.x - m, y: s.y - m, w: s.w + m * 2, h: s.h + m };
      return r.y >= 0 && r.y + r.h <= innerHeight && !labels.some((o) => o !== b && hit(r, o)) && !used.some((o) => hit(r, o));
    };
    if (!free(spots[c.side])) c.side = Math.max(0, spots.findIndex((s) => free(s)));
    else if (c.side && free(spots[0], 14)) c.side = 0;
    return spots[c.side];
  }
  function frame(ts) {
    running = 0;
    if (!cards.size) return delay.stop();
    running = requestAnimationFrame(frame);
    const dt = ts - prev;
    prev = ts;
    if (dt > 2 && dt < 40) period += (dt - period) * 0.05;
    // On fast screens every other picture is enough: each one costs the game a little.
    if (period < 7.5 && ts - drawn < period * 1.5) return;
    if (ts - drawn < 40) delay.step += (ts - drawn - delay.step) * 0.05;
    drawn = ts;
    delay.blink(ts);
    const now = clock(), when = performance.timeOrigin + ts + delay.ms, labels = [], used = [], list = [];
    for (const [n, c] of cards) {
      if (now - c.at > HOLD_MS) {
        c.el.classList.remove("on");
        motion.forget(n);
        cards.delete(n);
        setTimeout(() => c.el.remove(), 160);
        continue;
      }
      const p = motion.show(n, when, now);
      if (!p) continue;
      const b = { x: p[0], y: p[1], w: c.lw, h: c.lh };
      labels.push(b);
      list.push([c, b, p]);
    }
    for (const [c, b] of list) {
      const s = place(c, b, labels, used);
      used.push(s);
      // Whole pixels at rest, for a sharp picture; in between while it moves, for a smooth one.
      const moving = Math.hypot(s.x - (c.x ?? s.x), s.y - (c.y ?? s.y)) > 0.35;
      c.calm = moving ? 0 : (c.calm || 0) + 1;
      if (c.x != null && !moving && c.calm !== 6) continue;
      c.x = s.x;
      c.y = s.y;
      const q = c.calm >= 6 || c.drawn == null ? Math.round : (v) => Math.round(v * 4) / 4;
      c.drawn = `translate3d(${q(s.x)}px,${q(s.y)}px,0)`;
      if (c.el.style.transform !== c.drawn) c.el.style.transform = c.drawn;
      if (!c.on) {
        c.on = true;
        c.el.classList.add("on");
      }
    }
  }
  window.crackedClient.overlay.onNames(({ at, list, mark, edge }) => {
    const now = clock();
    if (list.length) delay.seen(mark, at, edge);
    for (const l of list) {
      let c = cards.get(l.name);
      if (!c) {
        c = { el: document.createElement("div"), key: "", side: 0 };
        c.el.className = "nb";
        cards.set(l.name, c);
      }
      const px = l.h * 0.45, key = JSON.stringify([l.stats, Math.round(px * 10), Math.round(l.w)]);
      c.lw = l.w;
      c.lh = l.h;
      c.at = now;
      if (c.key !== key) {
        c.key = key;
        c.el.style.fontSize = Math.max(10, px * 0.8) + "px";
        c.el.innerHTML = html(l.stats);
        c.el.firstChild.style.width = Math.round(Math.max(l.w, Math.max(10, px * 0.8) * 12)) + "px";
        if (!c.el.isConnected) root.append(c.el);
        c.w = c.el.offsetWidth;
        c.h = c.el.offsetHeight;
        c.calm = 0;
        c.x = null;
      }
      motion.seen(l.name, l.x, l.y, at);
    }
    if (cards.size && !running) running = requestAnimationFrame(frame);
  });
  window.crackedClient.overlay.onNamesMouse((l) => {
    for (const m of l) motion.mouse(...m);
  });
  window.nameBarsState = () => ({ link: motion.link(), period, delay: delay.ms, measured: delay.got.length, cards: cards.size });
})();
