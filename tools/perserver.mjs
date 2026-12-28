// Overlay: only the widgets, vitals and options that work on the current server. Test copies open on the second screen. Usage: node perserver.mjs <src> (after players.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js", ix: "out/renderer/assets/index-B4mhdEDq.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
const OFFERS = `/** Widgets that have something to show on this server ({ kind, den }). */
function serverOffers(server, key) {
  if (server?.den) return key !== "prime";
  return key === "minimap" || key === "vitals" || server?.kind === "yellowtones" && (key === "server" || key === "prime");
}
/** Health can only be read where the server sends it. */
function offeredVitals(all, self) {
  return all.filter((v) => v.key !== "health" || self.server?.den || (self.local || self).health != null);
}
`;
/* overlay */
rep("ov", "const _sfc_main$8 = /* @__PURE__ */ defineComponent({\n  __name: \"ArrangePanel\",", OFFERS + "const _sfc_main$8 = /* @__PURE__ */ defineComponent({\n  __name: \"ArrangePanel\",");
rep("ov", "    const confirmReset = ref(false);\n    const chips = computed(() => [", "    const live = useLive();\n    const confirmReset = ref(false);\n    const chips = computed(() => [");
rep("ov", `        st.s.overlay.showNotifications = v;
      } }
    ]);`, `        st.s.overlay.showNotifications = v;
      } }
    ].filter((c) => serverOffers(live.self.server, c.key)));
    const vitals = computed(() => offeredVitals(VITALS, live.self));`);
rep("ov", "renderList(unref(VITALS), (v) => {", "renderList(vitals.value, (v) => {");
rep("ov", "VITALS.filter((v) => st.s.overlay.vitals[v.key] !== false && (edit.value", "offeredVitals(VITALS, live.self).filter((v) => st.s.overlay.vitals[v.key] !== false && (edit.value");
rep("ov", "st.s.overlay.showPrime !== false && (edit.value || !!mapSelf.value.dino)", "st.s.overlay.showPrime !== false && serverOffers(live.self.server, \"prime\") && (edit.value || !!mapSelf.value.dino)");
rep("ov", "const showNotifications = computed(() => st.s.overlay.showNotifications && (", "const showNotifications = computed(() => st.s.overlay.showNotifications && serverOffers(live.self.server, \"notifications\") && (");
/* Overlay page */
rep("ix", "const _sfc_main$8 = /* @__PURE__ */ defineComponent({\n  __name: \"OverlayView\",\n  setup(__props) {\n    const live = useLive();\n", OFFERS + "const _sfc_main$8 = /* @__PURE__ */ defineComponent({\n  __name: \"OverlayView\",\n  setup(__props) {\n    const live = useLive();\n    const vitals = computed(() => offeredVitals(VITALS, live.self));\n");
rep("ix", "renderList(unref(VITALS), (v) => {", "renderList(vitals.value, (v) => {");
rep("ix", 'hint: `Your position, heading and clan mates. Toggle with ${unref(st).s.hotkeys.toggleMinimap?.label ?? "no key set"}. Full map: ${unref(st).s.hotkeys.toggleMap?.label ?? "no key set"}, quick actions: ${unref(st).s.hotkeys.quickActions?.label ?? "no key set"}.`',
  'hint: `${unref(live).self.server?.den ? "Your position, heading and clan mates" : "Your position and heading"}. Toggle with ${unref(st).s.hotkeys.toggleMinimap?.label ?? "no key set"}. Full map: ${unref(st).s.hotkeys.toggleMap?.label ?? "no key set"}${unref(live).self.server?.den ? `, quick actions: ${unref(st).s.hotkeys.quickActions?.label ?? "no key set"}` : ""}.`');
rep("ix", 'unref(live).self.server?.kind !== "den" ? (openBlock(), createBlock(_sfc_main$h, {\n            key: "overlay.showPrime"', 'serverOffers(unref(live).self.server, "prime") ? (openBlock(), createBlock(_sfc_main$h, {\n            key: "overlay.showPrime"');
rep("ix", 'hint: "Conditions and mutations of your dinosaur. Needs a server that shares them (Yellowtones live position)."', 'hint: "Conditions and mutations of your dinosaur. Needs Yellowtones live position (below)."');
// a plain toggle -> shown only when `cond`
const only = (setting, cond) => {
  const at = T.ix.indexOf(`          createVNode(_sfc_main$h, {\n            modelValue: ${setting}`);
  if (at < 0 || T.ix.indexOf(`          createVNode(_sfc_main$h, {\n            modelValue: ${setting}`, at + 1) >= 0) throw new Error("toggle " + setting);
  const m = /\n          \}, null, 8, \[[^\]\n]*\]\)/.exec(T.ix.slice(at)), end = at + m.index + m[0].length;
  const block = T.ix.slice(at, end).replace("          createVNode(_sfc_main$h, {\n", `          ${cond} ? (openBlock(), createBlock(_sfc_main$h, {\n            key: ${JSON.stringify(setting.match(/overlay\.\w+/)[0])},\n`);
  T.ix = T.ix.slice(0, at) + block + ') : createCommentVNode("", true)' + T.ix.slice(end);
};
const DEN = "unref(live).self.server?.den";
only("unref(st).s.overlay.showGroup,", DEN); only("unref(st).s.overlay.showAllies,", DEN); only("unref(st).s.overlay.minimapNames,", DEN);
only("unref(st).s.overlay.otherServers !== false", "!" + DEN);
only("unref(st).s.overlay.yellowtonesLive === true", `!${DEN} && !(unref(live).self.server?.kind === "other" && unref(live).self.server.name)`);
/* test copies: main window on the second screen and without taking the focus; hidden when there is only one screen */
rep("main", "    if (!settings.get().general.startMinimized) mainWin?.show();", `    if (process.env.CRACKED_HEADLESS) {
      const second = electron.screen.getAllDisplays().find((d) => d.id !== electron.screen.getPrimaryDisplay().id);
      if (!second || !mainWin) return;
      const a = second.workArea, [w, h] = mainWin.getSize();
      mainWin.setBounds({ x: a.x + 20, y: a.y + 20, width: Math.min(w, a.width - 40), height: Math.min(h, a.height - 40) });
      return mainWin.showInactive();
    }
    if (!settings.get().general.startMinimized) mainWin?.show();`);
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("perserver ok");
