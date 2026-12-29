// The arrow of the minimap turns with the mouse at once, not when the server says so. Usage: node mouseturn.mjs <src>
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2]; let f, t;
const open = (n) => { f = path.join(S, n); t = fs.readFileSync(f, "utf8"); }, save = () => fs.writeFileSync(f, t);
const rep = (a, b) => { const c = t.split(a).length - 1; if (c !== 1) throw new Error(`mouseturn: expected 1, found ${c}: ${a.slice(0, 90)}`); t = t.replace(a, () => b); };

open("out/preload/index.js");
rep("  overlay: {\n", "  overlay: {\n    onViewMouse: (cb) => on(\"view:mouse\", cb),\n    onViewKeys: (cb) => on(\"view:keys\", cb),\n");
save();

open("out/main/index.js");
// Turning the minimap is a matter of taste, not of the server: the same everywhere.
rep('"layoutKey", "layoutName"];', '"layoutKey", "layoutName", "minimapRotate"];');
rep("...load ? structuredClone(saved.overlay) : {}, layoutKey: key", "...load ? pickLayout(saved.overlay) : {}, layoutKey: key");
rep("    fns = {\n      FindWindowExW", "    koffi.struct(\"RAWINPUTDEVICE\", { page: \"uint16\", usage: \"uint16\", flags: \"uint32\", target: \"uintptr_t\" });\n    fns = {\n      FindWindowExW");
rep("      IsWindow: user32", `      RegisterRawInputDevices: user32.func("bool __stdcall RegisterRawInputDevices(RAWINPUTDEVICE* list, uint32 count, uint32 size)"),
      GetRawInputData: user32.func("uint32 __stdcall GetRawInputData(uintptr_t input, uint32 what, _Out_ uint8* data, _Inout_ uint32* size, uint32 header)"),
      GetCursorInfo: user32.func("bool __stdcall GetCursorInfo(_Inout_ uint8* info)"),
      IsWindow: user32`);
rep("let uIOhook = null;\n", `/** Steps of the mouse to the side as Windows reports them to every program that asks, only while the minimap is shown in the game: they tell how the view is turning. Read only, kept nowhere. */
const mouseSteps = {
  on: false,
  /** Steps that turned the view: while the game shows its cursor (menus, inventory) the mouse does not. */
  turn: 0,
  queue: [],
  timer: null,
  sent: 0,
  hooked: null,
  failed: false,
  cursor: { at: 0, on: false },
  count: 0,
  heavy: 0,
  start() {
    if (this.on || this.failed || !overlayWin || overlayWin.isDestroyed() || overlayHwnd === null || !ensureNative$1()) return;
    try {
      if (this.hooked !== overlayWin) {
        const buf = Buffer.alloc(64);
        overlayWin.hookWindowMessage(255, (_w, l) => {
          if (!this.on) return;
          const size = [64];
          if (fns.GetRawInputData(l.readBigUInt64LE(0), 268435459, buf, size, 24) < 44 || size[0] > 64 || buf.readUInt32LE(0) !== 0 || buf.readUInt16LE(24) & 1) return;
          this.add(buf.readInt32LE(36));
        });
        this.hooked = overlayWin;
      }
      this.on = this.register(256, overlayHwnd);
      this.keys();
      if (this.on) overlayWin.webContents.send("view:mouse", null);
      if (!this.on) {
        this.failed = true;
        console.log("[Minimap] the mouse cannot be read");
      }
    } catch (e) {
      this.failed = true;
      console.log("[Minimap] mouse:", e.message);
    }
  },
  register(flags, target) {
    return fns.RegisterRawInputDevices([{ page: 1, usage: 2, flags, target }], 1, 16);
  },
  stop() {
    if (!this.on) return;
    this.on = false;
    this.keys();
    try {
      this.register(1, 0);
    } catch {
    }
  },
  cursorShown() {
    try {
      const b = Buffer.alloc(24);
      b.writeUInt32LE(24, 0);
      return fns.GetCursorInfo(b) && !!(b.readUInt32LE(4) & 1);
    } catch {
      return false;
    }
  },
  add(dx) {
    this.count++;
    if (!dx) return;
    const now = performance.timeOrigin + performance.now(), last = this.queue[this.queue.length - 1];
    if (now - this.cursor.at > 40) this.cursor = { at: now, on: this.cursorShown() };
    if (this.cursor.on) return;
    this.turn += dx;
    // A mouse can report 8000 times a second.
    if (last && now - last[0] < 1.5) last[1] = this.turn;
    else this.queue.push([now, this.turn]);
    // At once, but not more often than a fast screen can show. The timer only for the last steps: it is not exact.
    if (now - this.sent >= 5) this.send(now);
    else this.timer ||= setTimeout(() => this.send(performance.timeOrigin + performance.now()), 6);
  },
  send(now) {
    clearTimeout(this.timer);
    this.timer = null;
    this.sent = now;
    const l = this.queue;
    this.queue = [];
    if (l.length && overlayWin && !overlayWin.isDestroyed()) overlayWin.webContents.send("view:mouse", l);
  },
  walk: 0,
  /** The keys that move the player, as one number: they carry the own marker on until the server tells the place. Not while writing. */
  keys() {
    let m = 0;
    if (this.on && !hotkeys.chatOpen && !hotkeys.typingFocus) for (const [name, bit] of [["W", 1], ["A", 2], ["S", 4], ["D", 8], ["Shift", 16], ["ShiftRight", 16], ["Ctrl", 32]]) if (hotkeys.pressed.has("key:" + UiohookKey[name])) m |= bit;
    if (m === this.walk) return;
    this.walk = m;
    if (overlayWin && !overlayWin.isDestroyed()) overlayWin.webContents.send("view:keys", m);
  },
  /** Several times a second: is it needed now? */
  look() {
    const o = settings.get().overlay;
    // A mouse that reports many thousand times a second costs too much for an arrow.
    if (this.count > 525 && ++this.heavy === 16) console.log("[Minimap] this mouse reports too often: the arrow follows the server");
    this.count = 0;
    if (this.heavy < 16 && o.enabled && o.showMinimap && overlayMode === "none" && overlayWin && !overlayWin.isDestroyed() && overlayWin.isVisible() && gameWindow.state.foreground && live.self.online && !live.self.isDead) this.start();
    else this.stop();
  }
};
let uIOhook = null;
`);
rep("        this.pressed.delete(id);\n      }\n", "        this.pressed.delete(id);\n      }\n      if (e.type === \"key\") setImmediate(() => mouseSteps.keys());\n");
rep("    groupStats.start();\n", "    groupStats.start();\n    mouseLook ||= setInterval(() => mouseSteps.look(), 150);\n");
rep("    groupStats.stop();\n", "    groupStats.stop();\n    clearInterval(mouseLook);\n    mouseLook = null;\n    mouseSteps.stop();\n");
rep("const mouseSteps = {\n", "let mouseLook = null;\nconst mouseSteps = {\n");
save();

const MOUSE = fs.readFileSync(new URL("./mouseturn-part.js", import.meta.url), "utf8");
open("out/renderer/assets/SocialHub-Bs_qHbVL.js");
rep("function mmReadWaypoint() {\n", MOUSE + "function mmReadWaypoint() {\n");
rep("    const selfTrack = mmTrack();\n", `    const selfTrack = mmTrack(), view = mmMouse(), walk = mmWalk();
    // Where the arrow points: the direction told by the server, and since then what the mouse has done.
    let shown = 0, drawnTurn = null, idle = true;
    const offKeys = window.crackedClient.overlay.onViewKeys?.((m) => walk.keys(m));
    const offMouse = window.crackedClient.overlay.onViewMouse?.((l) => {
      if (!l) return view.fresh(performance.now());
      if (!view.steps(l, performance.now()) || !idle) return;
      // The first step after a pause: not at the next look, now.
      idle = false;
      clearTimeout(nextDraw);
      raf = requestAnimationFrame(draw);
    });
`);
rep("      mmPush(selfTrack, p2.x, p2.y, ext && props.self.yaw == null ? 0 : yawToScreenAngle(props.self.yaw ?? 0), performance.now(), props.self.seenAt);\n", `      const at = performance.now(), told = ext && props.self.yaw == null ? 0 : yawToScreenAngle(props.self.yaw ?? 0);
      mmPush(selfTrack, p2.x, p2.y, ext ? told : view.told(told, props.self.seenAt, at), at, props.self.seenAt);
      if (!ext) walk.told(p2.x, p2.y, props.self.seenAt, at);
`);
rep("      nextDraw = painted ? setTimeout(() => raf = requestAnimationFrame(draw), MM_FRAME_MS - 1) : setTimeout(draw, 33);\n", `      // While the mouse turns the view: every frame is looked at, so that the arrow keeps up with it.
      const turnsNow = view.busy(performance.now());
      idle = !turnsNow && !painted;
      if (turnsNow) raf = requestAnimationFrame(draw);
      else nextDraw = painted ? setTimeout(() => raf = requestAnimationFrame(draw), MM_FRAME_MS - 1) : setTimeout(draw, 33);
`);
rep("      mmStep(selfTrack, now);\n", `      // The place from the server alone goes its own way below the one that is shown.
      if (selfTrack.rawx !== void 0) selfTrack.x = selfTrack.rawx, selfTrack.y = selfTrack.rawy;
      if (Math.hypot(selfTrack.px - selfTrack.x, selfTrack.py - selfTrack.y) > MM_TELEPORT_UNITS) selfTrack.x = selfTrack.px, selfTrack.y = selfTrack.py;
      mmStep(selfTrack, now);
      shown = selfTrack.a + view.angle(now);
      if (selfTrack.init) walk.step(now, shown), walk.place(selfTrack);
`);
rep("      const turning = mmTurned(selfTrack, 4e-3);\n      if (!(turning && props.rotate) && now - lastPaint < MM_SLOW_MS - 4) return;\n", `      const turning = selfTrack.init && !(Math.abs(mmAngleDiff(drawnTurn ?? 9, shown)) < (props.rotate ? 4e-3 : 8e-3));
      if (now - lastPaint < (turning && (turnsNow || props.rotate) ? 5.9 : MM_SLOW_MS - 4)) return;
`);
rep("if (!dirty && !animSelf && !animMates && !flow) return;", "if (!dirty && !turning && !animSelf && !animMates && !flow) return;");
rep("      mmDrawn(selfTrack);\n      for (const tr of mates", "      mmDrawn(selfTrack);\n      drawnTurn = shown;\n      // For scripts of mods that draw on top: what is shown now.\n      c.ccView = { rot: props.rotate ? -shown : 0, x: selfTrack.x, y: selfTrack.y };\n      for (const tr of mates");
rep("const rot = props.rotate ? -selfTrack.a : 0;", "const rot = props.rotate ? -shown : 0;");
rep("ctx.rotate(props.rotate ? 0 : selfTrack.a);", "ctx.rotate(props.rotate ? 0 : shown);");
rep("      clearTimeout(nextDraw);\n      if (raf !== null)", "      offMouse?.();\n      offKeys?.();\n      clearTimeout(nextDraw);\n      if (raf !== null)");
save();
console.log("mouseturn ok");
