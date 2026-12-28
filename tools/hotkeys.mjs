// Hotkeys are saved separately for each server, next to its overlay layout. Usage: node hotkeys.mjs <src> (after crates.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", idx: "out/renderer/assets/index-B4mhdEDq.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
rep("main", "/** The overlay layout of each server: { key: { name, usedAt, overlay } }, kept in layouts.json. */", "/** Overlay layout and hotkeys of each server: { key: { name, usedAt, overlay, hotkeys } }, kept in layouts.json. */");
rep("main", "  put(key, name, overlay) {\n    this.all[key] = { name, usedAt: Date.now(), overlay: pickLayout(overlay) };", "  put(key, name, overlay, bound) {\n    this.all[key] = { name, usedAt: Date.now(), overlay: pickLayout(overlay), hotkeys: structuredClone(bound) };");
rep("main", "  held = false;\n  current;", "  held = false;\n  /** Same for the hotkeys. */\n  heldKeys = false;\n  current;");
rep("main", "    const before = this.current.overlay;\n    next = mergeSettings(next);", "    const before = this.current.overlay, keys = this.current.hotkeys;\n    next = mergeSettings(next);");
rep("main", "if (layoutKey) this.layouts.put(layoutKey, layoutName, next.overlay);", "if (layoutKey) this.layouts.put(layoutKey, layoutName, next.overlay, next.hotkeys);\n      next.hotkeys = structuredClone(keys);");
rep("main", "    const before = this.current.overlay;\n    this.current = enforceLocked({", "    const before = this.current.overlay, keys = this.current.hotkeys;\n    this.current = enforceLocked({");
rep("main", "    this.keepLayout(before);\n", "    this.keepLayout(before, keys);\n", 2);
rep("main", `  /** Store the current layout for its server when it differs from \`before\`. */
  keepLayout(before) {
    const o = this.current.overlay;
    if (JSON.stringify(pickLayout(before)) === JSON.stringify(pickLayout(o))) return;
    if (this.unsettledAt) this.held = true;
`, `  /** Store the current layout and hotkeys for their server when they differ from \`before\` and \`keys\`. */
  keepLayout(before, keys) {
    const o = this.current.overlay;
    const moved = JSON.stringify(pickLayout(before)) !== JSON.stringify(pickLayout(o)), rebound = JSON.stringify(keys) !== JSON.stringify(this.current.hotkeys);
    if (!moved && !rebound) return;
    if (this.unsettledAt) {
      this.held ||= moved;
      this.heldKeys ||= rebound;
    }
`);
rep("main", "this.layouts.put(o.layoutKey, o.layoutName, o);", "this.layouts.put(o.layoutKey, o.layoutName, o, this.current.hotkeys);");
rep("main", 'if (this.held && this.current.overlay.layoutKey !== "other") this.useLayout("other", "Other servers", true);\n      this.unsettledAt = 0;\n      this.held = false;', 'if ((this.held || this.heldKeys) && this.current.overlay.layoutKey !== "other") this.useLayout("other", "Other servers", this.held, this.heldKeys);\n      this.unsettledAt = 0;\n      this.held = this.heldKeys = false;');
rep("main", "      const adopt = this.held;\n      this.unsettledAt = 0;\n      this.held = false;", "      const adopt = this.held, adoptKeys = this.heldKeys;\n      this.unsettledAt = 0;\n      this.held = this.heldKeys = false;");
rep("main", "this.useLayout(t.key, t.name, adopt);", "this.useLayout(t.key, t.name, adopt, adoptKeys);");
rep("main", 'this.useLayout("other", "Other servers", this.held);', 'this.useLayout("other", "Other servers", this.held, this.heldKeys);');
rep("main", "  /** `adopt`: keep what is on screen as the layout of this server, instead of loading the saved one. */\n  useLayout(key, name, adopt) {", "  /** `adopt`, `adoptKeys`: keep the current layout or hotkeys for this server, instead of loading the saved ones. */\n  useLayout(key, name, adopt, adoptKeys) {");
rep("main", "    this.current = { ...this.current, overlay: mergeSettings({ overlay }).overlay };\n    this.layouts.put(key, name, this.current.overlay);", "    const hotkeys2 = saved?.hotkeys && !adoptKeys ? saved.hotkeys : this.current.hotkeys;\n    this.current = { ...this.current, ...mergeLayout(overlay, hotkeys2) };\n    this.layouts.put(key, name, this.current.overlay, this.current.hotkeys);");
rep("main", "const normName = (name) =>", "const mergeLayout = (overlay, hotkeys2) => {\n  const m = mergeSettings({ overlay, hotkeys: structuredClone(hotkeys2) });\n  return { overlay: m.overlay, hotkeys: m.hotkeys };\n};\nconst normName = (name) =>");
// Keys that the Hotkeys page only shows on The Dino Den do nothing elsewhere, so they can be used for something else there.
for (const [ev, act] of [["accept", "void answer(true)"], ["decline", "void answer(false)"]]) rep("main", `  hotkeys.on("${ev}", () => ${act});`, `  hotkeys.on("${ev}", () => {\n    if (localPosition.server().den) ${act};\n  });`);
for (const ev of ["toggleMute", "toggleDeafen"]) rep("main", `  hotkeys.on("${ev}", () => mainWin?.webContents.send("voice:command", "${ev}"));`, `  hotkeys.on("${ev}", () => {\n    if (localPosition.server().den) mainWin?.webContents.send("voice:command", "${ev}");\n  });`);
/* Hotkeys page: whose keys these are */
rep("idx", '{ class: "eyebrow" }, "Global", -1)),\n        _cache[17] || (_cache[17] = createBaseVNode("h1", { class: "panel-title mt-1 mb-5 text-3xl" }, "Hotkeys", -1)),', `{ class: "eyebrow" }, "In game", -1)),
        _cache[17] || (_cache[17] = createBaseVNode("h1", { class: "panel-title mt-1 mb-5 text-3xl" }, "Hotkeys", -1)),
        unref(st).s.overlay.layoutName ? (openBlock(), createElementBlock("p", { key: "layout", class: "-mt-3 mb-5 text-sm text-white/60" }, [
          createTextVNode("Hotkeys for "),
          createBaseVNode("b", { class: "text-white/85" }, toDisplayString(unref(st).s.overlay.layoutName), 1),
          createTextVNode(toDisplayString(unref(st).s.overlay.layoutKey === "den" && !unref(live).self.server?.den ? ". Saved separately for each server. The keys of its own menus appear here while you are on it." : ". Saved separately for each server."), 1)
        ])) : createCommentVNode("", true),`);
rep("idx", '            hint: "Opens the large Gateway map with your position and clan mates. The game pauses input while it is open."\n          }, null, 8, ["modelValue"]),', '            hint: unref(live).self.server?.kind === "yellowtones" ? "Opens the map of the Yellowtones site. The game pauses input while it is open." : unref(live).self.server?.den ? "Opens the large Gateway map with your position and clan mates. The game pauses input while it is open." : "Opens the large Gateway map with your position. The game pauses input while it is open."\n          }, null, 8, ["modelValue", "hint"]),');
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("hotkeys ok");
