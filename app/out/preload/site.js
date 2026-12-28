"use strict";
// Tells the client when a text field of the page has the keyboard, so that typing does not trigger hotkeys.
const { ipcRenderer } = require("electron");
const isText = (el) => !!el?.matches?.("input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]), textarea, [contenteditable=true]");
window.addEventListener("focusin", (e) => ipcRenderer.send("site:typing", isText(e.target)), true);
window.addEventListener("focusout", () => ipcRenderer.send("site:typing", false), true);

// Yellowtones map: tells the client which marker was placed, clicked or deleted.
if (location.origin === "https://yellowtones.com" && location.pathname.startsWith("/map")) {
  const read = () => {
    try {
      const l = JSON.parse(localStorage.getItem("yt-map-markers") || "[]");
      return Array.isArray(l) ? l.filter((m) => m && Number.isFinite(m.x) && Number.isFinite(m.y)) : [];
    } catch {
      return [];
    }
  };
  let known = read();
  const send = (op, m) => ipcRenderer.send("site:waypoint", op, m ? { x: m.x, y: m.y } : null);
  // One click on the map is enough, like on the client's own map (a drag is not a click).
  let down = null, clicked = false;
  const onMap = (e) => e.isTrusted && e.button === 0 && !!e.target?.matches?.("canvas[data-map]");
  window.addEventListener("pointerdown", (e) => {
    down = onMap(e) ? { x: e.clientX, y: e.clientY } : null;
    // With a card open the page would only close it: closed first, so every click counts.
    const card = down && document.querySelector("[data-card]");
    if (card && !card.hidden) [...card.querySelectorAll("button")].find((b) => b.textContent.trim() === "\u00d7")?.click();
  }, true);
  window.addEventListener("click", (e) => {
    clicked = onMap(e) && !!down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6;
  }, true);
  const check = () => {
    const spot = clicked;
    clicked = false;
    const now = read(), added = now.filter((m) => !known.some((k) => k.id === m.id)), gone = known.filter((k) => !now.some((m) => m.id === k.id));
    known = now;
    for (const m of gone) send("remove", m);
    if (added.length) return send("set", added[added.length - 1]);
    // A place on the map or an existing marker (its card has a Delete button) was clicked.
    const card = document.querySelector("[data-card]");
    if (!card || card.hidden || !spot && !card.querySelector(".card-actions .btn--light")) return;
    const at = /Lat (-?[\d,]+) \u00b7 Long (-?[\d,]+)/.exec(card.querySelector(".card-where")?.textContent || "");
    if (!at) return;
    const [y, x] = at.slice(1).map((v) => Number(v.replace(/,/g, "")));
    const m = now.find((k) => Math.round(k.x) === x && Math.round(k.y) === y);
    if (m || spot) send("set", m || { x, y });
  };
  const later = () => setTimeout(check, 60);
  for (const e of ["click", "pointerup", "keyup"]) window.addEventListener(e, later, true);
  window.addEventListener("contextmenu", (e) => {
    if (!e.target?.matches?.("canvas[data-map]")) return;
    e.preventDefault();
    send("clear");
  }, true);
}

// The Dino Den's live map: click = waypoint of the minimap, right click = clear, wheel = zoom.
if (location.origin === "https://den.dinoden.gg") {
  const MAP = { x: -506654, y: -606540, size: 1113692 };
  const view = (e) => location.pathname.startsWith("/map") && e.target?.closest?.(".lm-viewport");
  let pin = null, down = null, fitted = null, shown = null;
  const draw = () => {
    const stage = document.querySelector(".lm-stage");
    let el = stage?.querySelector(".cc-pin");
    if (!stage || !pin) return el?.remove();
    if (!el) {
      el = document.createElement("span");
      el.className = "cc-pin";
      el.style.cssText = "position:absolute;z-index:3;width:14px;height:14px;box-sizing:border-box;border-radius:50%;background:#f59e0b;border:3px solid #1a1206;outline:2px solid #f59e0b;transform:translate(-50%,-50%);pointer-events:none";
      stage.append(el);
    }
    el.style.left = (pin.x - MAP.x) / MAP.size * 100 + "%";
    el.style.top = (pin.y - MAP.y) / MAP.size * 100 + "%";
  };
  const zoom = (v, deltaY, clientX, clientY) => v.dispatchEvent(new WheelEvent("wheel", { deltaY, clientX, clientY, ctrlKey: true, bubbles: true, cancelable: true }));
  ipcRenderer.on("site:pin", (_e, p) => {
    pin = p;
    draw();
  });
  setInterval(() => {
    if (document.hidden || !location.pathname.startsWith("/map")) return;
    draw();
    // The server the page itself has selected.
    const name = document.querySelector(".lm-srv.on .nm")?.textContent.trim() || "";
    if (name && name !== shown) ipcRenderer.send("site:server", shown = name);
    // Starts as large as the screen allows.
    const v = document.querySelector(".lm-viewport"), s = v?.querySelector(".lm-stage");
    if (!s || !document.documentElement.classList.contains("cc-map") || fitted === v) return;
    const r = v.getBoundingClientRect();
    if (s.offsetHeight * 1.15 <= v.clientHeight && s.offsetWidth * 1.15 <= v.clientWidth) zoom(v, -1, r.x + r.width / 2, r.y + r.height / 2);
    else fitted = v;
  }, 250);
  window.addEventListener("wheel", (e) => {
    const v = view(e);
    if (!v || !e.isTrusted || e.ctrlKey || !e.deltaY) return;
    e.preventDefault();
    e.stopPropagation();
    fitted = v;
    zoom(v, e.deltaY, e.clientX, e.clientY);
  }, { capture: true, passive: false });
  window.addEventListener("pointerdown", (e) => {
    const v = view(e), r = v?.getBoundingClientRect();
    down = v && e.isTrusted && e.button === 0 && !e.target.closest("button, a") && e.clientX < r.left + v.clientLeft + v.clientWidth && e.clientY < r.top + v.clientTop + v.clientHeight ? { x: e.clientX, y: e.clientY, v } : null;
  }, true);
  window.addEventListener("pointerup", (e) => {
    const d = down, r = d?.v.querySelector(".lm-stage")?.getBoundingClientRect();
    down = null;
    if (!r || Math.hypot(e.clientX - d.x, e.clientY - d.y) >= 6) return;
    const u = (e.clientX - r.left) / r.width, w = (e.clientY - r.top) / r.height;
    if (!(u >= 0 && u <= 1 && w >= 0 && w <= 1)) return;
    pin = { x: u * MAP.size + MAP.x, y: w * MAP.size + MAP.y };
    ipcRenderer.send("site:waypoint", "set", pin);
    draw();
  }, true);
  window.addEventListener("contextmenu", (e) => {
    if (!view(e)) return;
    e.preventDefault();
    pin = null;
    ipcRenderer.send("site:waypoint", "clear", null);
    draw();
  }, true);
}
