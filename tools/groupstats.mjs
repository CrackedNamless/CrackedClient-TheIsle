// Stats of the group members who use this client too: above their name on the minimap and the client map, and in the "Group" widget. Sent through relay/. Usage: node groupstats.mjs <src> (after selfupdate.mjs, before redesign.mjs)
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const S = process.argv[2], A = "out/renderer/assets/", F = { main: "out/main/index.js", ix: A + "index-B4mhdEDq.js", ov: A + "overlay-R-SB6i0q.js", sh: A + "SocialHub-Bs_qHbVL.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 110)}`); T[k] = T[k].split(a).join(b); };
// Kept outside the project, next to the signing key: the address is not part of the published sources.
const RELAY_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../release-key/relay.txt"), RELAY = fs.existsSync(RELAY_FILE) ? fs.readFileSync(RELAY_FILE, "utf8").trim() : "";
if (RELAY && !/^wss:\/\/[\w.-]+\/v1$/.test(RELAY)) throw new Error("bad address in relay.txt");
const ON = !!RELAY || process.env.GROUP_UI === "1"; // without a relay there is nothing to switch on: no options, no widget

/* ---------------------------------------------------------------- main */
rep("main", "    showPrime: true,\n", "    showPrime: true,\n    showGroupStats: true,\n");
rep("main", "    rainAuto: false\n", "    rainAuto: false,\n    shareGroupStats: true\n");
rep("main", "      prime: { corner: \"top-left\", x: 24, y: 340 },\n", "      prime: { corner: \"top-left\", x: 24, y: 340 },\n      group: { corner: \"bottom-left\", x: 24, y: 290 },\n");
const SPEC = "  prime: { base: { w: 260, h: 420 }, min: { w: 170, h: 80 }, max: { w: 600, h: 1000 }, fit: \"width\", hAuto: true },\n";
const GSPEC = SPEC + "  group: { base: { w: 200, h: 420 }, min: { w: 120, h: 60 }, max: { w: 520, h: 1000 }, fit: \"width\", hAuto: true },\n";
rep("main", SPEC, GSPEC);
rep("main", "let uIOhook = null;\n", `const GROUP_RELAY = process.env.CRACKED_HEADLESS ? process.env.CRACKED_GROUP_RELAY || "" : ${JSON.stringify(RELAY)};
/** The relay wants to hear from us at least this often. */
const GROUP_ALIVE_MS = 15e3;
/** Stats of the members of our group who use this client. Sent only while in a group on a server that tells us who is in it. */
class GroupStats {
  timer = null;
  ws = null;
  open = false;
  retryAt = 0;
  retryMs = 2e3;
  sentAt = 0;
  sentPos = null;
  sentBody = "";
  /** key of the member (steamId) -> stats 0..100 */
  mates = {};
  lostAt = 0;
  aloneAt = 0;
  logged = new Set();
  start() {
    if (!this.timer && GROUP_RELAY) this.timer = setInterval(() => this.tick(), 500);
  }
  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.close();
  }
  once(key, text) {
    if (this.logged.has(key)) return;
    this.logged.add(key);
    console.log("[Group]", text);
  }
  id(type, srv, value) {
    // The relay never sees names or Steam ids, only these.
    return type + ":" + require("node:crypto").createHash("sha256").update(\`crackedclient-group|\${srv}|\${value}\`).digest("hex").slice(0, 24);
  }
  idsOf(srv, steam, names) {
    const out = /^\\d{10,25}$/.test(String(steam ?? "")) ? [this.id("s", srv, String(steam))] : [];
    for (const n of names) {
      const v = normName(n);
      if (v && !out.includes(this.id("n", srv, v))) out.push(this.id("n", srv, v));
    }
    return out.slice(0, 6);
  }
  /** What the relay gets, or null when there is nobody to share with. */
  report() {
    if (settings.get().general.shareGroupStats === false || !gameWindow.state.found) return null;
    const server = localPosition.server(), p = selfPayload(), me = p.local || p;
    if (!me.online) return null;
    let srv = "", list = [], ids = [];
    if (live.self.online) {
      srv = "den:" + (denHub.server() || normName(live.self.serverName));
      list = live.allies.group || [];
      const u = auth.getUser() || {};
      ids = this.idsOf(srv, live.self.steamId ?? u.steamId, [live.self.name, live.self.playerName, u.username]);
      this.once("self", "self fields: " + Object.keys(live.self).join(", "));
      if (list[0]) this.once("member", "member fields: " + Object.keys(list[0]).join(", ") + " | own Steam id known: " + ids.some((x) => x[0] === "s"));
    } else if (server.kind === "yellowtones" && localPosition.tracking()) {
      srv = "yt";
      list = localPosition.group;
      ids = this.idsOf(srv, null, [yellowtonesLive.myName]);
    }
    const own = String(live.self.steamId ?? auth.getUser()?.steamId ?? "-");
    list = list.filter((m) => m && !m.isDead && (m.steamId ?? m.name) != null && String(m.steamId) !== own);
    if (!list.length) return null;
    const xy = (q) => q && Number.isFinite(q.x) && Number.isFinite(q.y) ? [Math.round(q.x), Math.round(q.y)] : null;
    const st = Object.fromEntries(VITAL_KEYS.map((k) => [k, typeof me[k] === "number" ? Math.round(Math.max(0, Math.min(1, me[k])) * 100) : null]));
    return { srv, ids, st, pos: xy(me.position), grp: list.slice(0, 20).map((m) => ({ k: String(m.steamId ?? m.name).slice(0, 90), ids: this.idsOf(srv, m.steamId, [m.name]), pos: xy(m.position) })) };
  }
  tick() {
    const now = Date.now(), r = this.report();
    if (this.lostAt && now - this.lostAt > 2e4) {
      this.lostAt = 0;
      this.set({});
    }
    if (!r) {
      // The live data can miss for a moment: the connection stays a little longer.
      this.aloneAt ||= now;
      if (now - this.aloneAt > 1e4 && this.ws) this.close();
      if (now - this.aloneAt > 1e4) this.set({});
      return;
    }
    this.aloneAt = 0;
    if (!this.ws) {
      if (now >= this.retryAt) this.connect();
      return;
    }
    if (!this.open) return;
    const body = JSON.stringify([r.srv, r.ids, r.st, r.grp.map((g) => [g.k, g.ids])]), gone = now - this.sentAt;
    const far = !r.pos !== !this.sentPos || r.pos && Math.hypot(r.pos[0] - this.sentPos[0], r.pos[1] - this.sentPos[1]) > 300;
    if (!(body !== this.sentBody && gone >= 1e3 || far && gone >= 2500 || gone >= GROUP_ALIVE_MS)) return;
    this.sentAt = now;
    this.sentBody = body;
    this.sentPos = r.pos;
    this.ws.send(JSON.stringify({ v: 1, ...r }));
  }
  connect() {
    let ws;
    try {
      ws = this.ws = new WebSocket(GROUP_RELAY);
    } catch (e) {
      this.once("bad", "relay address: " + e.message);
      this.retryAt = Infinity;
      return;
    }
    const over = () => {
      if (this.ws !== ws) return;
      if (this.open) console.log("[Group] relay connection lost");
      this.drop();
      this.lostAt = Date.now();
      this.retryAt = Date.now() + this.retryMs * (0.75 + Math.random() / 2);
      this.retryMs = Math.min(6e4, this.retryMs * 2);
    };
    ws.onopen = () => {
      if (this.ws !== ws) return ws.close();
      this.open = true;
      this.sentAt = 0;
      console.log("[Group] relay connected");
    };
    ws.onmessage = (e) => {
      if (this.ws !== ws) return;
      let m;
      try {
        m = JSON.parse(e.data)?.m;
      } catch {
      }
      if (!m || typeof m !== "object") return;
      this.retryMs = 2e3;
      this.lostAt = 0;
      const mates = {};
      for (const [k, v] of Object.entries(m).slice(0, 20)) {
        if (!v || typeof v !== "object") continue;
        mates[k] = Object.fromEntries(VITAL_KEYS.map((q) => [q, typeof v[q] === "number" && v[q] >= 0 && v[q] <= 100 ? Math.round(v[q]) : null]));
      }
      this.set(mates);
    };
    ws.onerror = over;
    ws.onclose = over;
  }
  drop() {
    const ws = this.ws;
    this.ws = null;
    this.open = false;
    try {
      ws?.close();
    } catch {
    }
  }
  close() {
    if (this.open) console.log("[Group] relay closed, no group");
    this.drop();
    this.retryAt = 0;
    this.retryMs = 2e3;
  }
  set(mates) {
    if (JSON.stringify(mates) === JSON.stringify(this.mates)) return;
    const n = Object.keys(mates).length;
    if (n !== Object.keys(this.mates).length) console.log(\`[Group] stats of \${n} member(s)\`);
    this.mates = mates;
    if (live.self.online) sendAll("live:allies", this.allies());
    else sendAll("live:self", selfPayload());
  }
  with(group) {
    if (!Object.keys(this.mates).length || settings.get().general.shareGroupStats === false) return group;
    return (group || []).map((m) => {
      const stats = m && this.mates[String(m.steamId ?? m.name).slice(0, 90)];
      return stats ? { ...m, stats } : m;
    });
  }
  allies() {
    return { ...live.allies, group: this.with(live.allies.group) };
  }
}
const groupStats = new GroupStats();
let uIOhook = null;
`);
rep("main", "  const local = live.self.online ? null : localPosition.payload();\n", "  const local = live.self.online ? null : localPosition.payload();\n  if (local?.group?.length) local.group = groupStats.with(local.group);\n");
rep("main", 'live.on("allies", (a) => sendAll("live:allies", a));', 'live.on("allies", () => sendAll("live:allies", groupStats.allies()));');
rep("main", "self: selfPayload(), allies: live.allies, server", "self: selfPayload(), allies: groupStats.allies(), server");
rep("main", "    yellowtonesPlayers.start();\n", "    yellowtonesPlayers.start();\n    groupStats.start();\n");
rep("main", "    yellowtonesPlayers.stop();\n", "    yellowtonesPlayers.stop();\n    groupStats.stop();\n");
rep("main", "      if (status === 200 && body.ok) this.proven = !!body.proven;\n", "      if (status === 200 && body.ok) this.proven = !!body.proven;\n      if (status === 200 && body.ok && typeof body.name === \"string\") this.myName = body.name.slice(0, 40);\n");

/* ------------------------------------------------- above the name, canvas */
const PAINT = `const MATE_ICONS = {
  health: ["M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"],
  stamina: ["M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"],
  growth: ["M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3", "M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4", "M5 21h14"],
  hunger: ["M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23", "m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59"],
  thirst: ["M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z", "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"]
};
const MATE_COLORS = { health: "#e5604f", stamina: "#84c46c", growth: "#c4b5fd", hunger: "#e6a551", thirst: "#5cb0ea" };
const matePaths = {};
function mateIcon(ctx, key, x, y, size) {
  const paths = matePaths[key] ||= MATE_ICONS[key].map((d) => new Path2D(d));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 24, size / 24);
  ctx.lineWidth = 2.6;
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.strokeStyle = ctx.fillStyle = MATE_COLORS[key];
  for (const p of paths) {
    if (key === "health" || key === "stamina") ctx.fill(p);
    ctx.stroke(p);
  }
  ctx.restore();
}
/** Stats of a member above the name; \`bottom\` is the top of the name. Small: only the two bars. Below: under the marker, from \`bottom\` down. */
function drawMateStats(ctx, s, bottom, small, below = false) {
  const bars = ["health", "stamina"].filter((k) => s[k] != null), nums = small ? [] : ["growth", "hunger", "thirst"].filter((k) => s[k] != null);
  if (!bars.length && !nums.length) return;
  const bh = small ? 3 : 5, step = small ? 5 : 10, cell = 37, pad = small ? 2 : 4, w = small ? 40 : Math.max(nums.length * cell, 80), h = bars.length * step + (nums.length ? 12 : 0) - (small ? 2 : 0);
  let y = below ? bottom + pad : bottom - h - pad;
  ctx.save();
  ctx.fillStyle = "rgba(11, 9, 18, 0.92)";
  ctx.beginPath();
  ctx.roundRect(-w / 2 - pad, y - pad, w + pad * 2, h + pad * 2, small ? 2 : 4);
  ctx.fill();
  for (const k of bars) {
    const x = -w / 2 + (small ? 0 : 13), len = w / 2 - x;
    if (!small) mateIcon(ctx, k, -w / 2, y - 0.5, 9);
    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    ctx.fillRect(x, y + (small ? 0 : 1.5), len, bh);
    ctx.fillStyle = s[k] <= 20 ? "#ff4d4d" : MATE_COLORS[k];
    ctx.fillRect(x, y + (small ? 0 : 1.5), len * s[k] / 100, bh);
    y += step;
  }
  ctx.font = "700 10px Rajdhani, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  nums.forEach((k, i) => {
    const x = -nums.length * cell / 2 + i * cell;
    mateIcon(ctx, k, x, y + 1, 10);
    ctx.fillStyle = k !== "growth" && s[k] <= 20 ? "#ff7b7b" : "#fff";
    ctx.fillText(s[k] + "%", x + 12.5, y + 6.5);
  });
  ctx.restore();
}
`;
rep("sh", "function groupGlow(ctx, radius) {", PAINT + "function groupGlow(ctx, radius) {");
rep("sh", "              ctx.fillText(name, 0, -10);\n            }\n", "              ctx.fillText(name, 0, -10);\n            }\n            if (a.stats && !a.isDead) drawMateStats(ctx, a.stats, props.showNames && a.name ? -22 : -11, true);\n");
rep("ov", "function groupGlowMap(ctx, radius) {", PAINT + "function groupGlowMap(ctx, radius) {");
rep("ov", "        ctx.fillText(a.name, 0, -13);\n", "        ctx.fillText(a.name, 0, -13);\n        if (a.stats && !a.isDead) {\n          // Not on top of the user's own marker.\n          const u = selfUV(), q = u && toScreen(u.u, u.v), below = !!q && Math.abs(q.x - p.x) < 80 && q.y - p.y < 4 && q.y - p.y > -95;\n          drawMateStats(ctx, a.stats, below ? 12 : -28, false, below);\n        }\n");

/* -------------------------------------------------------------- widget */
rep("ov", SPEC, GSPEC);
rep("sh", "      prime: { corner: \"top-left\", x: 24, y: 340 },\n", "      prime: { corner: \"top-left\", x: 24, y: 340 },\n      group: { corner: \"bottom-left\", x: 24, y: 290 },\n");
rep("sh", "    showPrime: true,\n", "    showPrime: true,\n    showGroupStats: true,\n");
rep("sh", "    rainAuto: false\n", "    rainAuto: false,\n    shareGroupStats: true\n");
rep("sh", '  { id: "prime", label: "Prime Elder" },\n', '  { id: "prime", label: "Prime Elder" },\n  { id: "group", label: "Group" },\n');
if (!ON) for (const k of ["ov", "ix"]) rep(k, "function serverOffers(server, key) {\n", "function serverOffers(server, key) {\n  if (key === \"group\") return false;\n");
for (const k of ["ov", "ix"]) rep(k, 'server?.kind === "yellowtones" && (key === "server" || key === "prime")', 'server?.kind === "yellowtones" && (key === "server" || key === "prime" || key === "group")');
rep("ov", "const WalletWidget = /* @__PURE__ */ defineComponent({", `const GROUP_SAMPLE = [
  { steamId: "a", name: "Raptor", stats: { health: 86, stamina: 62, growth: 74, hunger: 55, thirst: 91 } },
  { steamId: "b", name: "Stego", stats: { health: 41, stamina: 100, growth: 100, hunger: 18, thirst: 67 } }
];
const GroupWidget = /* @__PURE__ */ defineComponent({
  __name: "GroupWidget",
  props: { mates: {} },
  setup(props) {
    const ICONS = { health: Heart, stamina: Zap, hunger: Drumstick, thirst: Droplets, growth: Sprout };
    const h = (tag, style, kids) => createBaseVNode(tag, { style }, kids);
    const icon = (k) => createVNode(ICONS[k], { style: \`width:13px;height:13px;flex:none;color:\${MATE_COLORS[k]}\` + (k === "health" || k === "stamina" ? ";fill:currentColor" : "") });
    const low = (k, v) => k !== "growth" && v <= 20;
    return () => h("div", "display:flex;flex-direction:column;gap:6px;width:100%", props.mates.map((m) => createBaseVNode("div", {
      key: m.steamId ?? m.name,
      class: "group-mate",
      style: "padding:7px 9px 6px;border-radius:4px;background:rgba(11,9,18,.82);border:1px solid var(--accent-border, rgba(196,181,253,.18))"
    }, [
      ...["health", "stamina"].filter((k) => m.stats[k] != null).map((k) => createBaseVNode("div", { key: k, style: "display:flex;align-items:center;gap:6px;margin-bottom:4px" }, [
        icon(k),
        h("div", "flex:1;height:7px;border-radius:2px;overflow:hidden;background:rgba(255,255,255,.14)", [h("div", \`height:100%;width:\${m.stats[k]}%;background:\${low(k, m.stats[k]) ? "#ff4d4d" : MATE_COLORS[k]}\`, [])]),
        h("span", "width:23px;text-align:right;font:700 12px/1 Rajdhani,sans-serif;color:#fff", String(m.stats[k]))
      ])),
      h("div", "display:flex;justify-content:space-between;gap:4px;margin-top:5px", ["growth", "hunger", "thirst"].filter((k) => m.stats[k] != null).map((k) => createBaseVNode("span", { key: k, style: \`display:flex;align-items:center;gap:4px;font:700 13px/1 Rajdhani,sans-serif;color:\${low(k, m.stats[k]) ? "#ff7b7b" : "#fff"}\` }, [icon(k), h("span", "", m.stats[k] + "%")]))),
      h("div", "margin-top:6px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font:700 13px/1.2 Rajdhani,sans-serif;color:#d9eeff", m.name || "Group member")
    ])));
  }
});
const WalletWidget = /* @__PURE__ */ defineComponent({`);
rep("ov", '      else if (id === "prime") st.s.overlay.showPrime = false;\n', '      else if (id === "prime") st.s.overlay.showPrime = false;\n      else if (id === "group") st.s.overlay.showGroupStats = false;\n');
rep("ov", `      { key: "chat", label: "Clan chat", get:`, `      { key: "group", label: "Group", get: () => st.s.overlay.showGroupStats !== false, set: (v) => {
        st.s.overlay.showGroupStats = v;
      } },
      { key: "chat", label: "Clan chat", get:`);
rep("ov", "    const showTracker = computed(() =>", `    const groupMates = computed(() => {
      const l = (mapAllies.value.group || []).filter((m) => m && m.stats && !m.isDead).slice(0, 8);
      return edit.value && !l.length ? GROUP_SAMPLE : l;
    });
    const showGroupStats = computed(() => st.s.overlay.showGroupStats !== false && serverOffers(live.self.server, "group") && groupMates.value.length > 0);
    const showTracker = computed(() =>`);
rep("ov", "            showChat.value ? (openBlock(), createBlock(_sfc_main$f, mergeProps({", `            showGroupStats.value ? (openBlock(), createBlock(_sfc_main$f, mergeProps({
              key: 10,
              id: "group",
              accent: accentFor("group"),
              colorable: colorable.value,
              label: "Group",
              placement: unref(st).s.overlay.placements.group,
              "edit-mode": edit.value,
              zoom: unref(st).s.overlay.scale,
              resizable: ""
            }, boxOf("group"), {
              "size-label": sizeLabel("group"),
              onSave: save,
              onGuides,
              onColor: setColor,
              onHide: hide,
              onResizeStart: resizeStart,
              onResize: resize
            }), {
              default: withCtx(() => [
                createVNode(GroupWidget, { mates: groupMates.value }, null, 8, ["mates"])
              ]),
              _: 1
            }, 16, ["accent", "colorable", "placement", "edit-mode", "zoom", "size-label"])) : createCommentVNode("", true),
            showChat.value ? (openBlock(), createBlock(_sfc_main$f, mergeProps({`);

/* ------------------------------------------- list on the client's own map */
rep("ov", "    const ICONS = { health: Heart, stamina: Zap, hunger: Drumstick, thirst: Droplets, growth: Sprout };\n    const h =", "    const ICONS = { health: Heart, stamina: Zap, hunger: Drumstick, thirst: Droplets, growth: Sprout };\n    const all = !!props.list;\n    const h =");
rep("ov", "  props: { mates: {} },\n", "  props: { mates: {}, list: Boolean },\n");
rep("ov", '      ...["health", "stamina"].filter((k) => m.stats[k] != null).map((k) => createBaseVNode("div", { key: k,', '      ...!all ? [] : [h("div", "display:flex;align-items:baseline;gap:6px;font:700 13px/1.2 Rajdhani,sans-serif;color:#fff" + (m.dead || !m.stats ? "" : ";margin-bottom:6px"), [h("span", "overflow:hidden;white-space:nowrap;text-overflow:ellipsis", m.name || "Group member"), m.me && m.name !== "You" || m.dead ? h("span", "flex:none;font-size:11px;color:#a78bfa", m.me ? "you" : "dead") : null])],\n      ...all && !m.stats && !m.dead ? [h("div", "margin-top:3px;font:500 11px/1.2 Rajdhani,sans-serif;color:rgba(255,255,255,.55)", "No stats received")] : [],\n      ...m.dead || !m.stats ? [] : ["health", "stamina"].filter((k) => m.stats[k] != null).map((k) => createBaseVNode("div", { key: k,');
rep("ov", '      h("div", "display:flex;justify-content:space-between;gap:4px;margin-top:5px"', '      m.dead || !m.stats ? null : h("div", "display:flex;justify-content:space-between;gap:4px;margin-top:5px"');
rep("ov", '      h("div", "margin-top:6px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font:700 13px/1.2 Rajdhani,sans-serif;color:#d9eeff", m.name || "Group member")', '      all ? null : h("div", "margin-top:6px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font:700 13px/1.2 Rajdhani,sans-serif;color:#d9eeff", m.name || "Group member")');
rep("ov", '        V("div", { class: "ccm-bottom-right" }, [\n', `        (() => {
          const s = props.self.local || props.self, pc = (v) => typeof v === "number" ? Math.round(Math.max(0, Math.min(1, v)) * 100) : null, own = String(props.self.steamId ?? "-");
          const list = (props.allies.group || []).filter((m) => m && String(m.steamId) !== own).slice(0, 12);
          if (!online.value || !list.length) return null;
          const me = { steamId: "me", me: true, name: props.self.playerName || "You", stats: { health: pc(s.health), stamina: pc(s.stamina), growth: pc(s.growth), hunger: pc(s.hunger), thirst: pc(s.thirst) } };
          return V("div", { class: "ccm-group", style: { position: "absolute", right: "20px", top: "180px", width: "324px", maxHeight: "calc(100vh - 350px)", overflow: "hidden", zIndex: 5, pointerEvents: "none" } }, [
            V("div", { class: "ccm-map-tracker-eyebrow", style: { padding: "0 0 8px", textShadow: "0 1px 3px #000" } }, "Group " + (list.length + 1)),
            createVNode(GroupWidget, { list: true, mates: [me, ...list.map((m) => ({ steamId: m.steamId, name: m.name, dead: !!m.isDead, stats: m.stats || null }))] })
          ]);
        })(),
        V("div", { class: "ccm-bottom-right" }, [
`);

/* ------------------------------------------------------- Overlay page */
rep("ix", `          serverOffers(unref(live).self.server, "prime") ? (openBlock(), createBlock(_sfc_main$h, {`, `          serverOffers(unref(live).self.server, "group") ? (openBlock(), createElementBlock(Fragment, { key: "group" }, [
            createVNode(_sfc_main$h, {
              modelValue: unref(st).s.general.shareGroupStats !== false,
              "onUpdate:modelValue": ($event) => unref(st).s.general.shareGroupStats = $event,
              label: "Share stats with my group",
              hint: "Health, stamina, growth, food and water, above the name on the minimap and the client map. Only between group members who use this client and leave this on."
            }, null, 8, ["modelValue", "onUpdate:modelValue"]),
            createVNode(_sfc_main$h, {
              modelValue: unref(st).s.overlay.showGroupStats !== false,
              "onUpdate:modelValue": ($event) => unref(st).s.overlay.showGroupStats = $event,
              label: "Group widget",
              hint: "The same stats in their own widget. Move and size it under Arrange widgets."
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ], 64)) : createCommentVNode("", true),
          serverOffers(unref(live).self.server, "prime") ? (openBlock(), createBlock(_sfc_main$h, {`);
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("groupstats ok", RELAY ? "(relay address set)" : "(no relay address yet)");
