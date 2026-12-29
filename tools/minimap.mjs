// Minimap: the group as plain white dots, without names, glow or bars. Clan mates and the big maps stay as they are. Usage: node minimap.mjs <src>
import fs from "node:fs"; import path from "node:path";
const f = path.join(process.argv[2], "out/renderer/assets/SocialHub-Bs_qHbVL.js"); let t = fs.readFileSync(f, "utf8");
// In drawMarker "glow" is true for the group only.
for (const [a, b] of [
  ["          if (glow && !a.isDead) groupGlow(ctx, clamped ? 15 : 20);\n", ""],
  ["            if (props.showNames && a.name) {\n", "            if (props.showNames && a.name && !glow) {\n"],
  ["            if (a.stats && !a.isDead) drawMateStats(ctx, a.stats, props.showNames && a.name ? -22 : -11, true);\n", ""]
]) { if (t.split(a).length !== 2) throw new Error("minimap: not found once: " + a.trim()); t = t.replace(a, () => b); }
fs.writeFileSync(f, t); console.log("minimap ok");
