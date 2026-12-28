/* Health, stamina, growth, food and water of a group member, next to the name that the game shows over the dinosaur. */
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
.nb{position:absolute;left:0;top:0;box-sizing:border-box;padding:.36em .5em .34em;background:rgba(8,7,13,.72);will-change:transform;font:700 .78em/1 Rajdhani,sans-serif;color:#fff}
.nb-wrap{position:absolute;left:0;top:0}
.nb svg{width:1em;height:1em;flex:none;display:block}
.nb-bar{display:flex;align-items:center;gap:.4em;margin-bottom:.32em}
.nb-bar>div{flex:1;height:.44em;background:rgba(255,255,255,.18);overflow:hidden}
.nb-bar i{display:block;height:100%}
.nb-nums{display:flex;justify-content:space-between;gap:.5em}
.nb-nums span{display:flex;align-items:center;gap:.25em}`;
  document.head.append(css);
  const root = document.createElement("div");
  root.className = "nb-root";
  document.body.prepend(root);
  const cards = new Map(), HOLD_MS = 130;
  const svg = (k) => `<svg viewBox="0 0 24 24" fill="${ICONS[k][1] ? ICONS[k][0] : "none"}" stroke="${ICONS[k][0]}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${ICONS[k][2]}"/></svg>`;
  const num = (v) => typeof v === "number" ? Math.round(Math.max(0, Math.min(100, v))) : null;
  function html(s) {
    const low = (k) => k !== "growth" && num(s[k]) <= 20;
    return ["health", "stamina"].filter((k) => num(s[k]) != null).map((k) => `<div class="nb-bar">${svg(k)}<div><i style="width:${num(s[k])}%;background:${low(k) ? "#ff4d4d" : ICONS[k][0]}"></i></div></div>`).join("")
      + `<div class="nb-nums">${["growth", "hunger", "thirst"].filter((k) => num(s[k]) != null).map((k) => `<span style="color:${low(k) ? "#ff7b7b" : "#fff"}">${svg(k)}${num(s[k])}%</span>`).join("")}</div>`;
  }
  const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  let timer = null;
  function sweep() {
    timer = null;
    const now = performance.now();
    for (const [n, c] of cards) if (now - c.at > HOLD_MS) {
      c.el.remove();
      cards.delete(n);
    }
    if (cards.size) timer = setTimeout(sweep, HOLD_MS);
  }
  window.crackedClient.overlay.onNames((list) => {
    const W = innerWidth, H = innerHeight, now = performance.now(), px = H / 80, labels = list.map((l) => ({ x: l.x * W, y: l.y * H, w: l.w * W, h: l.h * H })), used = [];
    list.forEach((l, i) => {
      let c = cards.get(l.name);
      if (!c) {
        c = { el: document.createElement("div"), key: "", side: 0 };
        c.el.className = "nb";
        cards.set(l.name, c);
      }
      const b = labels[i], key = JSON.stringify([l.stats, Math.round(px * 10), Math.round(b.w)]);
      if (c.key !== key) {
        c.key = key;
        c.el.style.fontSize = px * 0.78 + "px";
        c.el.style.width = Math.round(Math.max(b.w, px * 9.2)) + "px";
        c.el.innerHTML = html(l.stats);
        if (!c.el.isConnected) root.append(c.el);
        c.w = c.el.offsetWidth;
        c.h = c.el.offsetHeight;
      }
      c.at = now;
      // Above the name; elsewhere when that would cover another name, because then the client could not see that one.
      const mid = b.x + b.w / 2 - c.w / 2, spots = [{ x: mid, y: b.y - c.h }, { x: mid, y: b.y + b.h }, { x: b.x + b.w, y: b.y + b.h / 2 - c.h / 2 }, { x: b.x - c.w, y: b.y + b.h / 2 - c.h / 2 }].map((s) => ({ ...s, w: c.w, h: c.h }));
      const free = (s) => s.y >= 0 && s.y + s.h <= H && !labels.some((o, j) => j !== i && hit(s, o)) && !used.some((o) => hit(s, o));
      if (!free(spots[c.side])) c.side = Math.max(0, spots.findIndex(free));
      else if (c.side && free({ ...spots[0], x: spots[0].x - 12, y: spots[0].y - 12, w: c.w + 24, h: c.h + 12 })) c.side = 0;
      const s = spots[c.side], pos = `translate(${Math.round(s.x)}px,${Math.round(s.y)}px)`;
      used.push(s);
      if (c.pos !== pos) c.el.style.transform = c.pos = pos;
    });
    if (cards.size && !timer) timer = setTimeout(sweep, HOLD_MS);
  });
})();
