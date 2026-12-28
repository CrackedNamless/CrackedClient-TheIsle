// Inventory on F4, decline on F7. Usage: node keys.mjs <src> (after quests.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", hub: "out/renderer/assets/SocialHub-Bs_qHbVL.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
for (const k of ["main", "hub"]) {
  rep(k, '    inventory: { type: "key", code: 65, label: "F7" },', '    inventory: { type: "key", code: 62, label: "F4" },');
  rep(k, '    decline: { type: "key", code: 62, label: "F4" },', '    decline: { type: "key", code: 65, label: "F7" },');
}
rep("main", "\n  hotkeys: {\n    toggleOverlay:", "\n  hotkeysVersion: 2,\n  hotkeys: {\n    toggleOverlay:");
rep("main", "      const oldVitals = raw?.overlay?.placements?.vitals;", `      // Once: inventory moved from F7 to F4. Keys changed by the user are left alone.
      if (raw?.hotkeys && !raw.hotkeysVersion && raw.hotkeys.inventory?.code === 65 && raw.hotkeys.decline?.code === 62) {
        raw.hotkeys.inventory = { type: "key", code: 62, label: "F4" };
        raw.hotkeys.decline = { type: "key", code: 65, label: "F7" };
      }
      const oldVitals = raw?.overlay?.placements?.vitals;`);
rep("main", 'uIOhook.on("keydown", (e) => emitEv({ type: "key", code: e.keycode, down: true,', 'uIOhook.on("keydown", (e) => emitEv({ type: "key", code: e.keycode, alt: !!e.altKey, down: true,');
rep("main", "    if (!e.down || suppressed) return;\n    if (this.matches(s.hotkeys.toggleOverlay", "    if (!e.down || suppressed) return;\n    // Alt+F4 closes the game, it is not a hotkey.\n    if (e.alt && e.type === \"key\" && e.code === 62) return;\n    if (this.matches(s.hotkeys.toggleOverlay");
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("keys ok");
