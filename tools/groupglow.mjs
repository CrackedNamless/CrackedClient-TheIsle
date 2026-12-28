// Members of the player's group get a glow on the minimap, the full map and the Yellowtones map; the Yellowtones group is now shown on the minimap. Usage: node groupglow.mjs <src> (after denidle.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], A = "out/renderer/assets/", F = { main: "out/main/index.js", ix: A + "index-B4mhdEDq.js", ov: A + "overlay-R-SB6i0q.js", sh: A + "SocialHub-Bs_qHbVL.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
/* the group sent by the Yellowtones map page */
rep("main", "  /** Prime Elder progress and mutations from the server's map page;", `  /** In-game group from the server's own map: only the members whose position it gives. */
  setGroup(list) {
    if (live.self.online) return;
    const within = (v, r) => typeof v === "number" && v >= r[0] && v <= r[1];
    const group = (Array.isArray(list) ? list : []).slice(0, 50).filter((m) => m && within(m.x, COORD_BOUNDS.long) && within(m.y, COORD_BOUNDS.lat)).map((m, i) => {
      const name = typeof m.name === "string" ? m.name.slice(0, 40) : "";
      return { steamId: "yt:" + (typeof m.key === "string" || typeof m.key === "number" ? String(m.key).slice(0, 80) : name || i), name, position: { x: m.x, y: m.y, z: 0 }, yaw: Number.isFinite(m.yaw) ? m.yaw : null, isDead: false };
    });
    if (JSON.stringify(group) === JSON.stringify(this.group)) return;
    this.group = group;
    this.emit("change");
  }
  /** Prime Elder progress and mutations from the server's map page;`);
rep("main", "  lastServer = \"\";\n", "  lastServer = \"\";\n  group = [];\n");
rep("main", "dino: this.dino ?? void 0 };", "dino: this.dino ?? void 0, group: this.tracking() ? this.group : [] };");
rep("main", "  clear() {\n    this.liveAt = 0;\n", "  clear() {\n    this.liveAt = 0;\n    this.group = [];\n");
rep("main", "      if (localPosition.pushLive(body.me)) this.lastMe = Date.now();\n", `      if (body.group?.[0]) this.logFields("group", body.group[0]);
      localPosition.setGroup(body.group);
      if (localPosition.pushLive(body.me)) this.lastMe = Date.now();
`);
/* the Yellowtones map draws the group itself: a halo behind the shapes that have the group's colour */
rep("main", "      this.view.webContents.insertCSS(YT_MAP_CSS).catch(() => {\n      });\n", `      this.view.webContents.insertCSS(YT_MAP_CSS).catch(() => {
      });
      this.view.webContents.executeJavaScript(YT_GROUP_GLOW).catch(() => {
      });
`);
rep("main", "const YT_MAP_CSS =", `const YT_GROUP_GLOW = \`(() => {
  const P = CanvasRenderingContext2D.prototype, fill = P.fill;
  if (P.ccmGlow) return;
  P.ccmGlow = true;
  P.fill = function(...a) {
    if (this.fillStyle === "#ffeb9e") {
      this.save();
      this.shadowColor = "#4db8ff";
      this.shadowBlur = 26 * (window.devicePixelRatio || 1);
      for (let i = 0; i < 3; i++) fill.apply(this, a);
      this.restore();
    }
    return fill.apply(this, a);
  };
})(); 0\`;
const YT_MAP_CSS =`);
/* minimap and full map */
const halo = (name) => `/** Soft light around a member of the player's group. */
function ${name}(ctx, radius) {
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  g.addColorStop(0, "rgba(190, 228, 255, 1)");
  g.addColorStop(0.35, "rgba(120, 200, 255, 0.9)");
  g.addColorStop(0.65, "rgba(60, 150, 255, 0.5)");
  g.addColorStop(1, "rgba(40, 120, 255, 0)");
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
}
`;
rep("sh", 'const GROUP_COLOR = "#7cc4f2";\n', 'const GROUP_COLOR = "#7cc4f2";\n' + halo("groupGlow"));
rep("ov", 'const GROUP_COLOR = "#7cc4f2";\n', 'const GROUP_COLOR = "#7cc4f2";\n' + halo("groupGlowMap"));
rep("sh", "        const drawMarker = (a, color) => {", "        const drawMarker = (a, color, glow = false) => {");
rep("sh", `          ctx.globalAlpha = a.isDead ? 0.4 : 1;
          if (clamped) {`, `          ctx.globalAlpha = a.isDead ? 0.4 : 1;
          if (glow && !a.isDead) groupGlow(ctx, clamped ? 15 : 20);
          if (clamped) {`);
rep("sh", "drawMarker(a, GROUP_COLOR);", "drawMarker(a, a.isDead ? GROUP_COLOR : \"#f0f9ff\", true);");
rep("sh", `            ctx.save();
            ctx.rotate(wa + rot);
            ctx.beginPath();
            ctx.moveTo(0, -9);
            ctx.lineTo(3, -4);
            ctx.lineTo(-3, -4);
            ctx.closePath();
            ctx.fillStyle = color;
            ctx.fill();
            ctx.restore();
`, `            if (a.yaw !== null) {
              ctx.save();
              ctx.rotate(wa + rot);
              ctx.beginPath();
              ctx.moveTo(0, -9);
              ctx.lineTo(3, -4);
              ctx.lineTo(-3, -4);
              ctx.closePath();
              if (glow) ctx.stroke();
              ctx.fillStyle = color;
              ctx.fill();
              ctx.restore();
            }
`);
rep("ov", "const drawMate = (a, color) => {", "const drawMate = (a, color, glow = false) => {");
rep("ov", `        ctx.globalAlpha = a.isDead ? 0.4 : 1;
        ctx.save();
        ctx.rotate(tr && tr.init`, `        ctx.globalAlpha = a.isDead ? 0.4 : 1;
        if (glow && !a.isDead) groupGlowMap(ctx, 30);
        ctx.save();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "rgba(0,0,0,0.7)";
        ctx.rotate(tr && tr.init`);
rep("ov", `        ctx.lineTo(-4, -5.5);
        ctx.closePath();
`, `        ctx.lineTo(-4, -5.5);
        ctx.closePath();
        if (glow) ctx.stroke();
`);
rep("ov", "drawMate(a, GROUP_COLOR);", "drawMate(a, a.isDead ? GROUP_COLOR : \"#f0f9ff\", true);");
rep("ov", "mapSelf.value.external ? { allies: [], group: [], groupId: 0, clan: null }", "mapSelf.value.external ? { allies: [], group: mapSelf.value.group || [], groupId: 0, clan: null }");
rep("ix", "group: !unref(live).self.online && unref(live).self.local ? [] : unref(live).allies.group,", "group: !unref(live).self.online && unref(live).self.local ? unref(live).self.local.group || [] : unref(live).allies.group,");
/* options where a group is known: The Dino Den and Yellowtones */
const at = 'unref(live).self.server?.den ? (openBlock(), createBlock(_sfc_main$h, {\n            key: "overlay.', has = '["den", "yellowtones"].includes(unref(live).self.server?.kind) ? (openBlock(), createBlock(_sfc_main$h, {\n            key: "overlay.';
rep("ix", at + "showGroup", has + "showGroup");
rep("ix", at + "minimapNames", has + "minimapNames");
rep("ix", "Players in your in-game group, shown in blue on the minimap and the full map.", "Players in your in-game group, with a blue glow around them on the minimap and the full map.");
rep("ix", `            hint: "Show clan mates' and group members' names next to their markers."
          }, null, 8, ["modelValue"])`, `            hint: unref(live).self.server?.den ? "Show clan mates' and group members' names next to their markers." : "Show your group members' names next to their markers."
          }, null, 8, ["modelValue", "hint"])`);
for (const k in T) fs.writeFileSync(path.join(S, F[k]), T[k]);
console.log("group glow ok");
