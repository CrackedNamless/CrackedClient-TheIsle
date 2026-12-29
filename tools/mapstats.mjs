// Stats of the group only on the big maps (client map, The Dino Den map): no widget of their own in the game. Usage: node mapstats.mjs <src>
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2]; let f, t;
const open = (n) => { f = path.join(S, "out/renderer/assets", n); t = fs.readFileSync(f, "utf8"); }, save = () => fs.writeFileSync(f, t);
const cut = (a, b, by = "") => { const i = t.indexOf(a), j = t.indexOf(b, i + a.length); if (i < 0 || j < 0 || t.indexOf(a, i + 1) >= 0) throw new Error("mapstats: " + a.slice(0, 90)); t = t.slice(0, i) + by + t.slice(j); };

open("index-B4mhdEDq.js");
cut(`,
            createVNode(_sfc_main$h, {
              modelValue: unref(st).s.overlay.showGroupStats !== false,`, "\n          ], 64)) : createCommentVNode(\"\", true),");
cut("Health, stamina, growth, food and water, above the name on the minimap and the client map.", " Only between group members", "Health, stamina, growth, food and water of your group, on the big maps.");
save();
open("overlay-R-SB6i0q.js");
cut(`      { key: "group", label: "Group", get: `, `      { key: "chat", label: "Clan chat"`);
cut(`      else if (id === "group") `, "\n", "");
cut("    const groupMates = computed(", "    const showTracker = computed(");
cut("            showGroupStats.value ? (openBlock(), createBlock(", "            showChat.value ? (openBlock(), createBlock(");
save();
cut("const GROUP_SAMPLE = [", "/** What each mutation does");
save();
open("SocialHub-Bs_qHbVL.js");
cut("  { id: \"group\", label: \"Group\" },\n", "  { id: \"chat\"");
save();
console.log("mapstats ok");
