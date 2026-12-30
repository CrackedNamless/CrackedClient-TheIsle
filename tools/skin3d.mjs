// Cosmetics (F7, Skins): skins for all dinosaurs are drawn on the dinosaur being played instead of showing the picture of their box. Only cards in sight are drawn. Usage: node skin3d.mjs <src>
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2]; let f, t;
const open = (n) => { f = path.join(S, n); t = fs.readFileSync(f, "utf8"); }, save = () => fs.writeFileSync(f, t);
const rep = (a, b) => { const c = t.split(a).length - 1; if (c !== 1) throw new Error(`skin3d: expected 1, found ${c}: ${a.slice(0, 90)}`); t = t.replace(a, () => b); };
open("out/main/index.js");
rep("  const data = await auth.apiFetch(`/me/inventory/skins?${params.toString()}`);\n", `  const data = await auth.apiFetch(\`/me/inventory/skins?\${params.toString()}\`);
  const free = (data.items || []).filter((s) => !s.species);
  console.log(\`[Inventory] skins: \${(data.items || []).length}, for all dinosaurs \${free.length}, of these with colours \${free.filter((s) => s.skinPattern && typeof s.skinPattern === "object" && Object.keys(s.skinPattern).some((k) => /Color$/.test(k))).length}\`);
`);
save();
open("out/renderer/assets/overlay-R-SB6i0q.js");
// Baryonyx: its 3D files are on the server since December 2026, the original client does not know them.
rep('  "austro",\n  "beipi",\n', '  "austro",\n  "bary",\n  "beipi",\n');
rep('  beipiaosaurus: "beipi",\n', '  baryonyx: "bary",\n  bary: "bary",\n  beipiaosaurus: "beipi",\n');
// A card out of sight is not drawn: every picture takes a moment, and there can be 60 on a page.
rep(`    async function load() {
      const t = ++token;
      snapshot.value = null;
      if (!renderable.value) {`, `    const root = ref(null), seen = ref(false);
    let watcher = null;
    onMounted(() => {
      watcher = new IntersectionObserver((l) => {
        if (!l.some((e) => e.isIntersecting)) return;
        watcher.disconnect();
        seen.value = true;
      }, { rootMargin: "120px" });
      watcher.observe(root.value);
    });
    onBeforeUnmount(() => {
      token++;
      watcher?.disconnect();
    });
    async function load() {
      const t = ++token;
      snapshot.value = null;
      if (!seen.value) return;
      if (!renderable.value) {`);
rep("        const url = await getDinoSnapshot(props.dinosaurClass, props.skinData);\n", "        const url = await getDinoSnapshot(props.dinosaurClass, props.skinData, () => t === token);\n");
rep(`      return key ? skinCacheKey(key, props.skinData) : "";
    }, load, { immediate: true });
    return (_ctx2, _cache2) => {
      return openBlock(), createElementBlock("div", _hoisted_1$7, [`, `      return seen.value + (key ? skinCacheKey(key, props.skinData) : "");
    }, load, { immediate: true });
    return (_ctx2, _cache2) => {
      return openBlock(), createElementBlock("div", { ref_key: "root", ref: root, class: "relative h-full w-full" }, [`);
rep('const _hoisted_1$7 = { class: "relative h-full w-full" };\n', "");
// Nobody waits any more (panel closed, other species): the picture is skipped. The same picture asked twice is drawn if one of the two still wants it.
rep("function getDinoSnapshot(dinosaurClass, skinData) {", "const _wanted = /* @__PURE__ */ new Map();\nfunction getDinoSnapshot(dinosaurClass, skinData, wanted = () => true) {");
rep("  const pending = _inflight.get(cacheKey);\n  if (pending) return pending;\n", "  const pending = _inflight.get(cacheKey);\n  if (pending) {\n    _wanted.get(cacheKey)?.push(wanted);\n    return pending;\n  }\n  const askers = [wanted];\n  _wanted.set(cacheKey, askers);\n");
rep("      () => renderSnapshot({ modelKey, colors, patternIndex, female })\n    );\n    await idbPut", "      () => askers.some((f) => f()) ? renderSnapshot({ modelKey, colors, patternIndex, female }) : null\n    );\n    if (dataUrl) await idbPut");
rep("  void job.finally(() => _inflight.delete(cacheKey));\n", "  job.finally(() => {\n    _inflight.delete(cacheKey);\n    _wanted.delete(cacheKey);\n  }).catch(() => {\n  });\n");
// A short pause after each picture, so the rest of the overlay keeps moving.
rep("  _renderChain = run.then(() => {\n  }, () => {\n  });\n", "  const pause = () => new Promise((r) => setTimeout(r, 40));\n  _renderChain = run.then(pause, pause);\n");
// The dinosaur that wears the skin: the skin's own species, else the one being played, else the last one played.
rep("    function skinBlock(s) {\n", `    const lastClass = ref(localStorage.getItem("ccm.skinDino") || "");
    watch(liveClass, (c) => {
      if (!c || c === lastClass.value || !resolveSkinModelKey(c)) return;
      lastClass.value = c;
      localStorage.setItem("ccm.skinDino", c);
    }, { immediate: true });
    /** "" = no model, or a skin without usable colours: the picture of the box stays. */
    function wearer(s) {
      if (s.species) return s.species;
      const c = liveClass.value || lastClass.value;
      return resolveSkinModelKey(c) && extractSkinColors(s.skinPattern) && !isGlitchSkin(s.skinPattern) ? c : "";
    }
    function skinBlock(s) {
`);
rep(`              selectedSkin.value.species ? (openBlock(), createBlock(_sfc_main$6, {
                key: selectedSkin.value.id + skinGender.value,
                "dinosaur-class": selectedSkin.value.species,`, `              wearer(selectedSkin.value) ? (openBlock(), createBlock(_sfc_main$6, {
                key: selectedSkin.value.id + skinGender.value,
                "dinosaur-class": wearer(selectedSkin.value),`);
rep('selectedSkin.value.species ? (openBlock(), createElementBlock("div", _hoisted_28, "Drag to rotate · scroll to zoom"))', 'wearer(selectedSkin.value) ? (openBlock(), createElementBlock("div", _hoisted_28, "Shown on " + toDisplayString(unref(prettyDino)(wearer(selectedSkin.value))) + " · Drag to rotate · scroll to zoom", 1))');
rep(`s.species ? (openBlock(), createBlock(_sfc_main$7, {
                          key: 0,
                          "dinosaur-class": s.species,`, `wearer(s) ? (openBlock(), createBlock(_sfc_main$7, {
                          key: 0,
                          "dinosaur-class": wearer(s),`);
save();
