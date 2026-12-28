// Turns the patched bundle into CrackedClient-TheIsle. Usage: node rebrand.mjs <in> <out>
import fs from "node:fs"; import path from "node:path";
const [, , IN, OUT] = process.argv;
const NAME = "CrackedClient-TheIsle", API = "crackedClient";
if (fs.existsSync(OUT)) fs.rmSync(OUT, { recursive: true });
fs.cpSync(IN, OUT, { recursive: true });
// only used by the updater, which this client does not have
for (const m of ["electron-updater", "builder-util-runtime", "argparse", "js-yaml", "sax", "semver", "fs-extra", "graceful-fs", "jsonfile", "universalify", "lazy-val", "lodash.escaperegexp", "lodash.isequal", "tiny-typed-emitter"])
  fs.rmSync(path.join(OUT, "node_modules", m), { recursive: true, force: true });
const A = "out/renderer/assets/", F = { idx: A + "index-B4mhdEDq.js", soc: A + "SocialHub-Bs_qHbVL.js", ov: A + "overlay-R-SB6i0q.js", main: "out/main/index.js", pre: "out/preload/index.js", ps: "out/main/screenreader.ps1", css1: A + "index-Bt2gkmNC.css", css2: A + "SocialHub-NctZCXN1.css", css3: A + "overlay-CDU3fmQB.css", h1: "out/renderer/index.html", h2: "out/renderer/overlay.html" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(OUT, f), "utf8")]));
const rep = (k, from, to, n = 1) => { const c = T[k].split(from).length - 1; if (n === "+" ? c < 1 : c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${String(from).slice(0, 90)}`); T[k] = T[k].split(from).join(to); };
const cut = (k, a, b, to) => { const i = T[k].indexOf(a); const j = T[k].indexOf(b, i); if (i < 0 || j < 0 || T[k].indexOf(a, i + 1) >= 0) throw new Error(`${k}: cut ${a}`); T[k] = T[k].slice(0, i) + to + T[k].slice(j); };

/* ---------- main process ---------- */
rep("main", 'const electronUpdater = require("electron-updater");\n', "");
rep("main", "Could not reach the DinoDen backend (", "Could not reach The Dino Den server (");
rep("main", "DINODEN_", "CRACKED_", "+");
rep("main", '"gg.dinoden.client"', '"crackedclient.theisle"');
rep("main", 'setToolTip("DinoDen Client")', `setToolTip("${NAME}")`);
rep("main", "Open DinoDen Client", `Open ${NAME}`, 3);
rep("main", '    { label: "Check for updates", click: () => void updater.check() },\n', "");
rep("main", "not connected to the DinoDen", "not connected to The Dino Den");
rep("main", "and DinoDen has no live data", "and The Dino Den has no live data");
rep("main", "copied on a DinoDen server", "copied on The Dino Den");
cut("main", "const CHECK_INTERVAL_MS = 2 * 60 * 1e3;", "const updater = new Updater();", `const DEN_CHECK_MS = 2 * 60 * 1e3;
const DEN_RETRY_MS = 15 * 1e3;
/**
 * This client never downloads or installs anything by itself. \`gate.den\` follows what The Dino Den
 * says about client access for this account; when closed, only the features of that server stop.
 */
class Updater extends node_events.EventEmitter {
  state = { status: "disabled", reason: "This client does not update itself." };
  gate = { ok: true, reason: "ok", den: { ok: false, message: "" } };
  timer = null;
  async init() {
    auth.on("change", () => void this.check());
    await this.check();
  }
  async check() {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    const avail = await fetchClientAvailability();
    if (avail) {
      const den = { ok: !avail.disabled, message: avail.disabled ? avail.message || "Not available for this account." : "" };
      if (den.ok !== this.gate.den.ok || den.message !== this.gate.den.message) {
        this.gate = { ...this.gate, den };
        console.log(\`[Access] The Dino Den \${den.ok ? "available" : "not available"}\${den.message ? \`: \${den.message}\` : ""}\`);
        this.emit("gate", this.gate);
      }
    }
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.check(), this.gate.den.ok ? DEN_CHECK_MS : DEN_RETRY_MS);
  }
  retry() {
    return this.check();
  }
  install() {
  }
}
`);
rep("main", "if (updater.gate.ok && auth.getToken()) {", "if (updater.gate.den.ok && auth.getToken()) {");
rep("main", 'if (state.status === "signed-in" && updater.gate.ok) {', 'if (state.status === "signed-in" && updater.gate.den.ok) {');
rep("main", "updater.gate.ok && s.overlay.enabled && signedIn && g.found", "s.overlay.enabled && g.found");
rep("main", '    if (g.ok) {\n      if (auth.getState().status === "signed-in") {', '    if (g.den.ok) {\n      if (auth.getState().status === "signed-in") {');
rep("main", '      if (g.reason === "update") showMain();\n', "");
rep("main", 'settings.get().overlay.enabled && auth.getState().status === "signed-in";', "settings.get().overlay.enabled;");
rep("main", 'ipcMain.handle("auth:token", () => auth.getToken())', 'ipcMain.handle("auth:token", () => updater.gate.den.ok ? auth.getToken() : null)');

// after leaving The Dino Den the app keeps running: tell the windows that its data is gone
rep("main", '    this.server = { online: false };\n    this.setConnection("disconnected");\n  }', '    this.server = { online: false };\n    this.setConnection("disconnected");\n    this.emit("self", this.self);\n    this.emit("allies", this.allies);\n    this.emit("server", this.server);\n  }');

/* ---------- renderer: names and texts ---------- */
const LOGO = (cls) => `<svg class="${cls}" viewBox="0 0 512 512" fill="none"><path d="M392 178 L256 100 L120 178 L120 334 L256 412 L392 334" stroke="#8b5cf6" stroke-width="66" stroke-linejoin="round" stroke-linecap="round"></path><path d="M70 214 L150 236 L132 268 L214 262 L190 306 L300 268 L236 270 L262 226 L176 230 L196 196 Z" fill="#4cc9e0" stroke="#0b0912" stroke-width="16"></path></svg>`;
const statik = (k, line, to) => { const re = line; if (!re.test(T[k])) throw new Error("static " + re); T[k] = T[k].replace(re, () => to); };
statik("idx", /createStaticVNode\('<svg class="h-5 w-5"[^\n]*?>Client<\/span>', 3\)/, `createStaticVNode('${LOGO("h-6 w-6")}<span class="font-display text-xl leading-none tracking-[0.12em] text-white">${NAME}</span>', 2)`);
statik("idx", /createStaticVNode\('<svg class="h-14 w-14"[^\n]*?<\/svg>', 1\)/, `createStaticVNode('${LOGO("h-14 w-14")}', 1)`);
rep("idx", 'class: "mt-6 font-display text-4xl leading-none tracking-[0.18em] text-white" }, "THE DINO DEN"', `class: "mt-6 font-display text-4xl leading-none text-white", style: { "letter-spacing": ".08em" } }, "${NAME}"`);
rep("idx", 'class: "mt-1 text-[11px] uppercase tracking-[0.35em] text-white/30" }, "Client"', 'class: "mt-2 text-[11px] uppercase tracking-[0.35em] text-white/30" }, "Evrima"');
rep("idx", 'class: "panel-title" }, "Sign in", -1)', 'class: "panel-title" }, "The Dino Den", -1)');
rep("idx", " Your browser opens the DinoDen website. Sign in there with Steam and confirm the code below. ", " Voice, quests, friends and live data of this server need its own sign-in. Your browser opens the server's website: sign in with Steam and confirm the code below. Map and stats on other servers work without it. ");
rep("idx", 'placeholder: "https://api.dinoden.gg"', 'placeholder: ""');
rep("idx", 'placeholder: "https://dinoden.gg"', 'placeholder: ""');
rep("idx", "Outside DinoDen servers, reads", "Outside The Dino Den, reads");
rep("idx", '"DinoDen Client v"', `"${NAME} v"`);
rep("idx", "The DinoDen Client", NAME, 2);
rep("idx", "Open dinoden.gg", "Open website");
rep("idx", "`Up to date · v${upd.info.version}`", "`Ready · v${upd.info.version}`");
rep("idx", '"Checking for updates"', '"Starting"', 4);
// dashboard also shows the data of the other servers
rep("idx", 'createTextVNode("Not in game")\n', 'createTextVNode(toDisplayString(unref(live).self.local?.online ? unref(live).self.local.dino?.species || "In game" : "Not in game"), 1)\n');
rep("idx", 'unref(live).connection === "connected" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [\n                        createTextVNode("Join a DinoDen server and your dino appears here.")', 'unref(live).self.local?.online || unref(live).connection === "connected" || unref(live).connection === "disconnected" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [\n                        createTextVNode(toDisplayString(unref(live).self.local?.online ? (unref(live).self.local.serverName || "Server") + (unref(live).self.local.growth != null ? " · Growth " + Math.round(unref(live).self.local.growth * 100) + "%" : "") : "Join a server and your dinosaur appears here."), 1)');
rep("idx", 'createTextVNode("Live feed: "', 'createTextVNode("The Dino Den: "');
rep("idx", '(user.value?.username || "?")', '(user.value?.username || "C")');
rep("idx", 'if (token) await voice.connect({ backendUrl: st.s.backendUrl, token });', 'if (token) await voice.connect({ backendUrl: st.s.backendUrl, token });\n        else emit("navigate", "voice");');
rep("idx", "drag the green corner", "drag the violet corner");
rep("idx", "Back to the default green", "Back to the default violet");
rep("soc", "drag the green corner", "drag the violet corner");
rep("ov", "pull the green corner", "pull the violet corner");
// sidebar: general pages first, then the pages that belong to The Dino Den
cut("idx", '      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },', "    ];\n    const user = computed", `      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
      { id: "overlay", label: "Overlay", icon: Layers },
      { id: "hotkeys", label: "Hotkeys", icon: Keyboard },
      { id: "settings", label: "Settings", icon: Settings2 },
      { id: "sep", label: "The Dino Den", sep: true },
      { id: "voice", label: "Voice", icon: Mic },
      { id: "social", label: "Friends & Messages", icon: MessageCircle },
      { id: "quests", label: "Quests", icon: ScrollText },
      { id: "news", label: "News", icon: Newspaper },
      { id: "patreon", label: "Patreon", icon: Crown }
`);
rep("idx", '          (openBlock(), createElementBlock(Fragment, null, renderList(items, (it) => {\n            return createBaseVNode("button", {', '          (openBlock(), createElementBlock(Fragment, null, renderList(items, (it) => {\n            return it.sep ? createBaseVNode("div", { key: it.id, class: "eyebrow", style: { "padding": "16px 12px 6px" } }, toDisplayString(it.label), 1) : createBaseVNode("button", {');
rep("idx", '|| "Not signed in"), 1)', `|| "${NAME}"), 1)`);
rep("idx", "createTextVNode(toDisplayString(unref(live).connection), 1)\n              ], 64))\n            ])", 'createTextVNode(toDisplayString(unref(live).self.local?.online ? unref(live).self.local.serverName || "In game" : user.value ? "The Dino Den: " + unref(live).connection : "Ready"), 1)\n              ], 64))\n            ])');
// the app opens without the sign-in of The Dino Den; only that server's pages ask for it
rep("idx", '    const signedIn = computed(() => authState.auth.status === "signed-in");', '    const signedIn = computed(() => authState.auth.status === "signed-in");\n    const denPage = computed(() => ["voice", "social", "quests", "news", "patreon"].includes(view.value));');
rep("idx", '"Loading…")) : !signedIn.value ? (openBlock(), createBlock(_sfc_main$c, { key: 2 })) : (openBlock()', '"Loading…")) : (openBlock()');
rep("idx", '              view.value === "dashboard" ? (openBlock(), createBlock(_sfc_main$b, {', '              denPage.value && !signedIn.value ? (openBlock(), createBlock(_sfc_main$c, { key: 20 })) : denPage.value && upd.gate.den?.message ? (openBlock(), createElementBlock("div", { key: 21, class: "panel relative p-5 text-sm text-white/60" }, "The Dino Den: " + toDisplayString(upd.gate.den.message), 1)) : view.value === "dashboard" ? (openBlock(), createBlock(_sfc_main$b, {');

rep("ov", '"source":"dinoden.gg/map (imagery & POIs courtesy of VulnonaMAP)"', '"source":"Imagery & POIs courtesy of VulnonaMAP"');
rep("ov", '"DinoDen Map"', `"${NAME}"`);
rep("ov", "Join a DinoDen server to redeem.", "Join The Dino Den to redeem.");
statik("ov", /unref\(live\)\.connection === "connected" \? \(openBlock\(\), createElementBlock\("span", _hoisted_4,[^\n]*\n/, `(openBlock(), createElementBlock("span", _hoisted_4, "${NAME} · waiting for your dinosaur" + (unref(st).s.overlay.otherServers === false ? "" : " · press Tab (Status Report) to show your position"), 1))\n`);
rep("ov", 'unref(live).connection === "connected" ? "bg-emerald-400 animate-pulse-soft" : "bg-red-400"', '"bg-emerald-400 animate-pulse-soft"');
rep("soc", '{ hex: "#6ee7b7", name: "Den green" }', '{ hex: "#c4b5fd", name: "Cracked violet" }');
rep("h1", "<title>DinoDen Client</title>", `<title>${NAME}</title>`);
rep("h2", "<title>DinoDen Overlay</title>", `<title>${NAME} Overlay</title>`);
rep("css3", "/* DinoDen full map — styles adapted from dinoden.gg/map */", "/* Full map */");
rep("ps", "DinoDen", NAME, "+");

/* ---------- identifiers ---------- */
rep("pre", 'exposeInMainWorld("dinoden"', `exposeInMainWorld("${API}"`);
for (const k of ["idx", "soc", "ov"]) rep(k, "window.dinoden", `window.${API}`, "+");
for (const k of ["idx", "soc", "ov", "css1", "css2", "css3"]) {
  T[k] = T[k].replace(/ddm-tdd-/g, "ccm-pin-").replace(/\btdd(?=YouPulse|ClickSpin|PulseDot)/g, "ccm").replace(/\bddm(?=m?[A-Z])/g, "ccm").replace(/\bddm(?=[-:])/g, "ccm").replace(/(?<=[a-zA-Z]-)ddm\b/g, "ccm").replace(/\bDDM_/g, "CCM_").replace(/\bDdm(?=[A-Z])/g, "Ccm");
}
fs.renameSync(path.join(OUT, A, "ddm-map"), path.join(OUT, A, "ccm-map"));

/* ---------- colours ---------- */
const HEX = { "10b981": "8b5cf6", "00bb7f": "8b5cf6", "34d399": "a78bfa", "00d294": "a78bfa", "6ee7b7": "c4b5fd", "5ee9b5": "c4b5fd", "a7f3d0": "ddd6fe", "a4f4cf": "ddd6fe", "d1fae5": "ede9fe", "080e0b": "0b0912", "0d1512": "130f1f", "0a120e": "0f0c19", "060b09": "08060e", "050908": "07050c", "0a0f0a": "0b0912", "d4ddd6": "dad7e6", "b0c0b4": "b6b0c9", "c48b58": "4cc9e0", "ae7647": "2aa5bf", "e2b06b": "8be3f2", "d7ad84": "a5e3ee" };
const RGB = { "16,185,129": "139,92,246", "110,231,183": "196,181,253", "8,14,11": "11,9,18", "10,18,14": "15,12,25", "5,9,8": "7,5,12", "14,28,22": "28,20,48", "189,138,79": "76,201,224", "226,176,107": "139,227,242" };
const recolour = (s, keepGold) => {
  s = s.replace(/#([0-9a-fA-F]{6})(?=[0-9a-fA-F]{2}\b|\b)/g, (m, h) => { const k = h.toLowerCase(); return HEX[k] && !(keepGold && k === "e2b06b") ? "#" + HEX[k] : m; });
  // plain "r, g, b" and the escaped form of Tailwind class selectors ("r\,g\,b")
  return s.replace(/\b(\d{1,3})(\\?, ?)(\d{1,3})(\\?, ?)(\d{1,3})\b/g, (m, r, a, g, b, bl) => { const v = RGB[`${r},${g},${bl}`]; if (!v) return m; const [x, y, z] = v.split(","); return x + a + y + b + z; });
};
for (const k of ["css1", "css2", "css3"]) T[k] = recolour(T[k], false);
T.css2 = T.css2.replace(/lab\(17\.2398% -\.0141043 \.00441028 \/ \.8\)/g, "#130f1fcc");
for (const k of ["css1", "css3"]) T[k] = T[k].replace(/lab\(17\.2398% -\.0141043 \.00441028 \/ \.8\)/g, "#130f1fcc");
const OK = { "emerald-200": "#ddd6fe", "emerald-300": "#c4b5fd", "emerald-400": "#a78bfa", "emerald-500": "#8b5cf6" };
for (const [n, v] of Object.entries(OK)) { const re = new RegExp(`(--color-${n}:)[^;}]*`, "g"); if (!re.test(T.css2)) throw new Error(n); T.css2 = T.css2.replace(re, `$1${v}`); }
// colours with a meaning (item rarity, permanent quests, news category, quest types) stay
const KEEP = [/uncommon: "#34d399"/, /permanent: "#34d399"/, /emerald: \{ badge/, /amber|"#e2b06b", name/];
for (const k of ["idx", "soc", "ov", "main"]) T[k] = T[k].split("\n").map((l) => KEEP.some((r) => r.test(l)) && l.length < 400 ? l : /three\.|gl_|vec3/.test(l) ? l : recolour(l, true)).join("\n");

for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(OUT, f), T[k]);
const pkg = JSON.parse(fs.readFileSync(path.join(OUT, "package.json"), "utf8"));
Object.assign(pkg, { name: "crackedclient-theisle", productName: NAME, version: "1.0.0", description: `${NAME}: overlay with map, minimap and vitals for The Isle: Evrima, with voice on The Dino Den.`, author: NAME });
delete pkg.homepage; delete pkg.dependencies["electron-updater"];
fs.writeFileSync(path.join(OUT, "package.json"), JSON.stringify(pkg, null, 2));
const ART = path.join(path.dirname(process.argv[1]), "../art");
fs.rmSync(path.join(OUT, A, "bg-CcBWienM.webp")); fs.copyFileSync(path.join(ART, "bg.webp"), path.join(OUT, A, "bg.webp"));
const ix = path.join(OUT, F.idx); const t = fs.readFileSync(ix, "utf8"); if (t.split("bg-CcBWienM.webp").length !== 2) throw new Error("bg"); fs.writeFileSync(ix, t.replace("bg-CcBWienM.webp", "bg.webp"));
console.log("ok");
