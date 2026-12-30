// F9: menu of the installed mods, to see them, turn them on and off and start them again. The minimap has no key any more unless one is chosen. Usage: node modmenu.mjs <src> (after chatita.mjs)
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)), S = process.argv[2], F = { main: "out/main/index.js", pre: "out/preload/index.js", hub: "out/renderer/assets/SocialHub-Bs_qHbVL.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js", idx: "out/renderer/assets/index-B4mhdEDq.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`modmenu, ${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
for (const k of ["main", "hub"]) {
  rep(k, "    autoPrime: false,\n", "    autoPrime: false,\n    modsOff: [],\n");
  rep(k, '    toggleMinimap: { type: "key", code: 67, label: "F9" },\n', '    toggleMinimap: null,\n    mods: { type: "key", code: 67, label: "F9" },\n');
}
rep("main", "function mergeSettings(saved) {\n", `/** Saved before F9 was the menu of the mods: the minimap gives the key back. Somebody who uses F9 for something else keeps it. */
function freeModsKey(saved, keys) {
  if (!saved || saved.mods !== void 0) return;
  const f9 = (b) => b?.type === "key" && b.code === 67;
  if (f9(keys.toggleMinimap)) keys.toggleMinimap = null;
  if (Object.entries(keys).some(([k, b]) => k !== "mods" && f9(b))) keys.mods = null;
}
function mergeSettings(saved) {
`);
rep("main", "  merge(out, saved);\n", "  merge(out, saved);\n  freeModsKey(saved.hotkeys, out.hotkeys);\n");
/* the folder */
rep("main", `d.isDirectory() && !/^[_.]/.test(d.name)).map((d) => d.name).sort();`, `d.isDirectory() && !/^[_.]/.test(d.name) && !this.isOff(d.name) && !this.paused.has(d.name)).map((d) => d.name).sort();`);
rep("main", "  told: new Set(),\n  /** Open pages:", `  told: new Set(),
  /** Being started again: off for a moment. */
  paused: /* @__PURE__ */ new Set(),
  /** Scripts that stopped with an error: "<folder>/<part>" -> text. */
  failed: /* @__PURE__ */ new Map(),
  /** Open pages:`);
rep("main", "page.css.push({ text: c.text, key });", "page.css.push({ name: c.name, text: c.text, key });");
rep("main", "      page.js.delete(name);\n", "      page.js.delete(name);\n      this.failed.delete(name + \"/\" + page.part);\n");
rep("main", '      if (bad) this.note(name + "/" + page.part + ".js: " + bad);\n', '      if (bad) {\n        this.failed.set(name + "/" + page.part, page.part + ".js: " + bad);\n        this.note(name + "/" + page.part + ".js: " + bad);\n      }\n');
rep("main", `  /** Like after an update: not while a map, chat or sign-in is open. */
  again() {
    if (quitting || selfUpdate.busy || selfUpdate.installing || overlayMode`, `  isOff: (name) => (settings.get().general.modsOff || []).includes(name),
  /** All folders, also the ones that are off. "_name" is off too. */
  list() {
    let dirs = [];
    try {
      dirs = fs.readdirSync(this.dir(), { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith(".")).map((d) => d.name);
    } catch {
    }
    const pages = [...this.pages.values()], has = (...p) => fs.existsSync(path.join(this.dir(), ...p));
    return dirs.map((id) => {
      const name = id.replace(/^_+/, "") || id, parts = [];
      for (const [part, label] of [["overlay", "game overlay"], ["app", "client window"], ["map", "live map"], ["ytmap", "Yellowtones map"]]) if (has(id, part + ".css") || has(id, part + ".js")) parts.push({ id: part, label, active: pages.some((p) => p.part === part && (p.js.has(id) || p.css.some((c) => c.name === id))) });
      if (has(id, "basemap", "basemap.json")) parts.push({ id: "basemap", label: "map picture", one: true, active: this.map?.dir === path.join(this.dir(), id, "basemap") });
      if (has(id, "translate", "translate.json")) parts.push({ id: "translate", label: "chat translation", one: true, active: chatIta.mod?.name === id });
      const on = !id.startsWith("_") && !this.isOff(id), info = this.about(id);
      const problems = !on ? [] : [...[...this.told].filter((t) => t.startsWith(id + "/") && t.includes(" not used: ")).map((t) => t.slice(id.length + 1)), ...[...this.failed].filter(([k]) => k.startsWith(id + "/")).map(([, t]) => t), ...chatIta.mod?.name === id && chatIta.error ? [chatIta.error] : []];
      let files = "";
      if (!parts.length) try {
        files = fs.readdirSync(path.join(this.dir(), id)).slice(0, 4).join(", ").slice(0, 120);
      } catch {
      }
      return { id, name, title: info.title || name, version: info.version, author: info.author, description: info.description, on, parts, problems: [...new Set(problems)].map((t) => t.slice(0, 200)), unknown: !parts.length, files, stuck: this.stuck.has(id) };
    }).sort((a, b) => a.unknown - b.unknown || a.title.localeCompare(b.title));
  },
  /** What a mod says about itself in mod.json: title, description, version, author. */
  about(id) {
    const file = path.join(this.dir(), id, "mod.json");
    try {
      if (fs.statSync(file).size > 16384) return {};
      const j = JSON.parse(fs.readFileSync(file, "utf8").replace(/^\\uFEFF/, "")), text = (k, max) => ["string", "number"].includes(typeof j?.[k]) ? String(j[k]).replace(/\\s+/g, " ").trim().slice(0, max) : "";
      return { title: text("title", 60), description: text("description", 200), version: text("version", 20), author: text("author", 40) };
    } catch {
      return {};
    }
  },
  view() {
    return { mods: this.list(), restart: this.restart };
  },
  one(id) {
    const m = this.list().find((x) => x.id === id);
    if (!m) throw new Error("This mod is not in the folder any more.");
    return m;
  },
  /** Brings everything in line with the folder and the switches now. */
  async apply() {
    this.told.clear();
    this.seen = this.applied = this.state();
    this.tellMap();
    chatIta.lookAt = 0;
    if (chatIta.timer) chatIta.supervise();
    refreshTrayMenu();
    await Promise.all([...this.pages].map(([wc, page]) => this.sync(wc, page)));
  },
  async turn(id, on) {
    const m = this.one(id);
    let name = id;
    if (on && id.startsWith("_")) {
      name = m.name;
      if (fs.existsSync(path.join(this.dir(), name))) throw new Error("There is already a folder " + name + ".");
      fs.renameSync(path.join(this.dir(), id), path.join(this.dir(), name));
    }
    const off = (settings.get().general.modsOff || []).filter((n) => n !== name);
    if (!on) off.push(name);
    settings.patch("general", { modsOff: off });
    console.log("[Mods]", name, on ? "turned on" : "turned off");
    await this.apply();
    return this.view();
  },
  /** One mod, or all that are on: stopped, then started like at the beginning. */
  async renew(id) {
    const ids = id === null ? this.names() : [this.one(id).id].filter((n) => this.names().includes(n));
    console.log("[Mods] starting again:", ids.join(", "));
    for (const n of ids) this.paused.add(n);
    try {
      await this.apply();
    } finally {
      for (const n of ids) this.paused.delete(n);
    }
    await this.apply();
    return this.view();
  },
  /** Like after an update: not while a map, chat or sign-in is open. */
  again(now) {
    if (now && !quitting && !selfUpdate.busy && !selfUpdate.installing) {
      setOverlayMode("none");
      // The game gets the keyboard back first.
      this.idleAt = 1;
      return void setTimeout(() => this.again(), 600);
    }
    if (quitting || selfUpdate.busy || selfUpdate.installing || overlayMode`);
// One that cannot stop does not hold up the others.
rep("main", "      this.restart = true;\n    }\n    if (this.restart) return;\n", "      this.restart = true;\n      this.stuck.add(name);\n    }\n");
rep("main", "      if (page.js.has(name)) continue;\n", "      if (page.js.has(name) || this.stuck.has(name)) continue;\n");
rep("main", "  /** Scripts that stopped with an error:", "  /** Scripts that did not say how to stop: they wait for a fresh start of the client. */\n  stuck: /* @__PURE__ */ new Set(),\n  /** Scripts that stopped with an error:");
/* the key */
rep("main", '    if (this.matches(s.hotkeys.toggleMap, e)) this.emit("toggleMap");\n', '    if (this.matches(s.hotkeys.mods, e)) this.emit("mods");\n    if (this.matches(s.hotkeys.toggleMap, e)) this.emit("toggleMap");\n');
rep("main", '  hotkeys.on("editOverlay", () => {\n', '  hotkeys.on("mods", () => {\n    if (gameActive() && (overlayMode === "mods" || mods.list().length)) toggleOverlayMode("mods");\n  });\n  hotkeys.on("editOverlay", () => {\n');
rep("main", "  // For scripts of mods: the points of the live map", `  const modMenu = (name, f) => electron.ipcMain.handle(name, (e, ...a) => {
    if (!ownPage(e)) throw new Error("not from here");
    return f(...a);
  });
  modMenu("mods:list", () => mods.view());
  modMenu("mods:set", (id, on) => mods.turn(String(id), on === true));
  modMenu("mods:restart", (id) => mods.renew(id === null ? null : String(id)));
  modMenu("mods:restart-client", () => {
    mods.again(true);
    return mods.view();
  });
  modMenu("mods:folder", () => {
    setOverlayMode("none");
    mods.open();
  });
  // For scripts of mods: the points of the live map`);
rep("pre", 'api.mods = { points: () => electron.ipcRenderer.invoke("mods:points") };\n', 'api.mods = { points: () => electron.ipcRenderer.invoke("mods:points"), list: () => electron.ipcRenderer.invoke("mods:list"), set: (id, on) => electron.ipcRenderer.invoke("mods:set", id, on), restart: (id) => electron.ipcRenderer.invoke("mods:restart", id), restartClient: () => electron.ipcRenderer.invoke("mods:restart-client"), folder: () => electron.ipcRenderer.invoke("mods:folder") };\n');
/* the menu */
rep("ov", "const RAIN_SAMPLE = {", fs.readFileSync(path.join(here, "modmenu-part.js"), "utf8") + "const RAIN_SAMPLE = {");
rep("ov", 'mode.value === "write" ? (openBlock(), createBlock(ChatItaPanel, {', 'mode.value === "mods" ? (openBlock(), createBlock(ModsPanel, {\n          key: 13,\n          onClose: closeMode\n        })) : mode.value === "write" ? (openBlock(), createBlock(ChatItaPanel, {');
/* the page Hotkeys */
rep("idx", `          createVNode(KeyBindingInput, {
            modelValue: unref(st).s.hotkeys.toggleOverlay,`, `          createVNode(KeyBindingInput, {
            modelValue: unref(st).s.hotkeys.mods,
            "onUpdate:modelValue": ($event) => unref(st).s.hotkeys.mods = $event,
            label: "Mods",
            hint: "Your installed mods: turn them on and off or restart them. Does nothing while the mods folder is empty."
          }, null, 8, ["modelValue", "onUpdate:modelValue"]),
          createVNode(KeyBindingInput, {
            modelValue: unref(st).s.hotkeys.toggleOverlay,`);
rep("idx", 'Toggle with ${unref(st).s.hotkeys.toggleMinimap?.label ?? "no key set"}. Full map', '${unref(st).s.hotkeys.toggleMinimap ? `Toggle with ${unref(st).s.hotkeys.toggleMinimap.label}. ` : ""}Full map');
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]);
console.log("modmenu ok");
