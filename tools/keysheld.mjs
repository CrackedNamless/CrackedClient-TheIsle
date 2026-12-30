// Keys that Windows no longer holds down are let go: a missed release (Alt+Tab, Windows key, a window with more rights) kept a key "held" for ever, and lines for the chat waited for it. Usage: node keysheld.mjs <src>
import fs from "node:fs"; import path from "node:path";
const f = path.join(process.argv[2], "out/main/index.js"); let t = fs.readFileSync(f, "utf8");
const rep = (a, b, n = 1) => { const c = t.split(a).length - 1; if (c !== n) throw new Error(`keysheld: expected ${n}, found ${c}: ${a.slice(0, 90)}`); t = t.split(a).join(b); };
rep('      IsWindow: user32.func("bool __stdcall IsWindow(void* hwnd)"),\n', '      GetAsyncKeyState: user32.func("int16 __stdcall GetAsyncKeyState(int vk)"),\n      MapVirtualKeyW: user32.func("uint32 __stdcall MapVirtualKeyW(uint32 code, uint32 type)"),\n      IsWindow: user32.func("bool __stdcall IsWindow(void* hwnd)"),\n');
rep("  pressed = /* @__PURE__ */ new Set();\n  typingFocus = false;", `  pressed = /* @__PURE__ */ new Set();
  /** Since when each of them is held. */
  downAt = /* @__PURE__ */ new Map();
  /** What Windows says: true, false, or null when it does not know the key. */
  reallyDown(id) {
    if (!fns?.GetAsyncKeyState) return null;
    const [type, n] = id.split(":"), code = Number(n);
    // The codes are scan codes; 0x0E, 0xE0 and 0xEE in front stand for the extended keys.
    const vk = type === "mouse" ? [0, 1, 2, 4, 5, 6][code] : fns.MapVirtualKeyW(code > 255 ? 57344 | code & 255 : code, 3);
    // The number pad goes by two names, depending on Num Lock.
    const pad = type === "key" && { 71: 103, 72: 104, 73: 105, 75: 100, 76: 101, 77: 102, 79: 97, 80: 98, 81: 99, 82: 96, 83: 110 }[code];
    return vk ? [vk, pad].some((k) => k && (fns.GetAsyncKeyState(k) & 32768) !== 0) : null;
  }
  /** Forgets keys whose release was missed. */
  tidy() {
    const now = Date.now();
    for (const id of this.pressed) {
      const since = now - (this.downAt.get(id) || 0);
      // Windows notes a key a moment after this client hears of it.
      if (since < 200) continue;
      const down = this.reallyDown(id);
      if (down === true || down === null && since < 15e3) continue;
      this.pressed.delete(id);
      console.log("[Hotkeys] release missed:", id);
    }
  }
  typingFocus = false;`);
rep("        if (this.pressed.has(id)) return;\n        this.pressed.add(id);\n", "        if (this.pressed.has(id)) return;\n        this.pressed.add(id);\n        this.downAt.set(id, Date.now());\n");
rep("      uIOhook.start();\n      this.started = true;\n", "      uIOhook.start();\n      this.started = true;\n      setInterval(() => this.pressed.size && this.tidy(), 300);\n");
fs.writeFileSync(f, t); console.log("keysheld ok");
