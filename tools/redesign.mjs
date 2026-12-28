// New look of the main window: rail, status bar, home scene, two-column pages, Archivo, own style sheet (art/app-ui.css). The in-game overlay keeps its look.
// Usage: node redesign.mjs <src> (last, after selfupdate.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], A = path.join(S, "out/renderer/assets"), JS = path.join(A, "index-B4mhdEDq.js"), HTML = path.join(S, "out/renderer/index.html");
let t = fs.readFileSync(JS, "utf8"), h = fs.readFileSync(HTML, "utf8");
const rep = (a, b, n = 1) => { const c = t.split(a).length - 1; if (c !== n) throw new Error(`expected ${n}, found ${c}: ${a.slice(0, 110)}`); t = t.split(a).join(b); };
const cut = (a, b, to) => { const i = t.indexOf(a), j = t.indexOf(b, i); if (i < 0 || j < 0 || t.indexOf(a, i + 1) >= 0) throw new Error("cut " + a.slice(0, 90)); t = t.slice(0, i) + to + t.slice(j); };

/* files */
for (const f of ["app-ui.css", "home.webp", "archivo-latin.woff2", "archivo-OFL.txt"]) fs.copyFileSync(path.join("art", f), path.join(A, f));
const one = (a, b) => { if (h.split(a).length !== 2) throw new Error("html " + a); h = h.replace(a, () => b); };
one('<html lang="en">', '<html lang="en" class="cc">');
one('    <link rel="stylesheet" crossorigin href="./assets/index-Bt2gkmNC.css">\n', '    <link rel="stylesheet" crossorigin href="./assets/index-Bt2gkmNC.css">\n    <link rel="stylesheet" crossorigin href="./assets/app-ui.css">\n');
fs.writeFileSync(HTML, h);

/* the name as lettering, 100 units high; the first seven letters are cracked into shards */
const CRACKED = `<path d="M16.1 -3.5L72.1 -4.5L62 17.7L27.5 18.3L20.6 25.4L21.4 67.4L28.5 74.3L73.5 73.5L63.4 95.7L17.9 96.5L-2.5 76.8L-3.5 16.9ZM84.3 64.3L83.1 -4.7L116.2 -5.2Z"/><path opacity="0.84" d="M128.3 3.4L145.4 3.6L163.3 21.8L163 50.8L148.9 64.6L164.6 103.8L137.6 103.5L123.9 67.4L110.9 67.3L110.6 103.3L86.6 103.1L86.7 88.3L111.1 38.5L111.1 46.3L133.1 46.5L139.1 40.5L139.2 31.5L133.2 25.5L117.6 25.4ZM173.6 103.8L174.2 27.8L198.4 4.1L228.4 4.3L252.2 28.5L251.6 104.5L227.6 104.3L227.7 83.3L197.7 83.1L197.6 104.1ZM197.9 61.1L227.9 61.3L228.2 34.3L220.2 26.2L206.2 26.1L198.2 34.1ZM303.8 27L294.2 26.9L287.2 33.8L286.9 61.3L271.3 93.3L262.7 84.6L263.3 24.6L283.4 4.8L314.5 5.1Z"/><path d="M322.5 -3.3L339.7 -3.4L329.3 18.7L312.1 18.8ZM288.7 68.5L295.2 74.9L340.2 74.6L329.9 96.7L284.4 97L278.1 90.9ZM348.7 -3.5L372.7 -3.6L372.9 34.4L382.9 34.3L400.7 -3.8L427.7 -4L405 46.1L429.3 96L402.3 96.1L383.1 58.3L373.1 58.4L373.4 96.4L349.4 96.5ZM439.7 -4.1L505.6 -4.6L495.8 17.5L463.8 17.7L463.9 34.7L499.9 34.5L490.1 56.5L464.1 56.7L464.2 73.7L506.2 73.4L496.3 95.5L440.3 95.9ZM523.5 95.3L515.3 95.4L514.6 -4.6L570.6 -5L570.7 -5L560.4 17L538.8 17.2L539.1 62.1Z"/><path opacity="0.84" d="M580.9 11.7L597 28.9L595 84.9L572.3 106.1L532.2 104.7L543.5 83.1L563 83.8L571.3 76.1L572.7 36.1L569.8 32.9Z"/>`;
const G = { C: [78, [24, 0, 78, 0, 68, 22, 32, 22, 24, 30, 24, 70, 32, 78, 78, 78, 68, 100, 24, 100, 0, 76, 0, 24]], L: [64, [0, 0, 24, 0, 24, 78, 64, 78, 54, 100, 0, 100]], I: [24, [0, 0, 24, 0, 24, 100, 0, 100]],
  E: [66, [0, 0, 66, 0, 56, 22, 24, 22, 24, 39, 60, 39, 50, 61, 24, 61, 24, 78, 66, 78, 56, 100, 0, 100]], N: [80, [0, 0, 22, 0, 56, 52, 56, 0, 80, 0, 80, 100, 58, 100, 24, 48, 24, 100, 0, 100]],
  T: [76, [0, 0, 76, 0, 66, 22, 50, 22, 50, 100, 26, 100, 26, 22, 0, 22]], H: [76, [0, 0, 24, 0, 24, 39, 52, 39, 52, 0, 76, 0, 76, 100, 52, 100, 52, 61, 24, 61, 24, 100, 0, 100]],
  S: [74, [20, 0, 74, 0, 64, 22, 30, 22, 24, 28, 24, 34, 29, 39, 54, 39, 74, 57, 74, 80, 54, 100, 0, 100, 10, 78, 44, 78, 50, 72, 50, 66, 45, 61, 20, 61, 0, 43, 0, 20]], "-": [34, [0, 40, 34, 40, 26, 60, 0, 60]] };
let x = 616; const word = (s) => { let d = ""; for (const c of s) { const [w, p] = G[c]; for (let i = 0; i < p.length; i += 2) d += `${i ? "L" : "M"}${p[i] + x} ${p[i + 1]}`; d += "Z"; x += w + (c === "L" ? 4 : 11); } return d; };
const client = word("CLIENT"); x += 8; const isle = word("-THEISLE");
const WORDMARK = (cls) => `<svg class="${cls}" viewBox="-4 -8 ${x - 4} 116" role="img" aria-label="CrackedClient-TheIsle"><g fill="#f3f1fa">${CRACKED}</g><path fill="#a374ff" d="${client}"></path><path fill="#a39db8" d="${isle}"></path></svg>`;
const MARK = `<svg viewBox="0 0 512 512" fill="none" aria-hidden="true"><path d="M392 178 L256 100 L120 178 L120 334 L256 412 L392 334" stroke="#10061f" stroke-width="66" stroke-linejoin="round" stroke-linecap="round"></path><path d="M70 214 L150 236 L132 268 L214 262 L190 306 L300 268 L236 270 L262 226 L176 230 L196 196 Z" fill="#fff" stroke="#a374ff" stroke-width="16"></path></svg>`;

/* title bar: only the name and the window buttons */
rep('{ class: "drag-region relative flex h-11 shrink-0 items-center justify-between border-b border-white/5 bg-steel-900/80 pl-4" }', '{ class: "drag-region" }');
cut('        _cache[4] || (_cache[4] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),\n        createBaseVNode("div", _hoisted_2$e, [', '        createBaseVNode("div", _hoisted_4$d, [', `        _cache[3] || (_cache[3] = createStaticVNode('${WORDMARK("wordmark")}', 1)),\n`);

/* rail and status bar. Roots without a block: the whole tree is compared on every update, so no flags are needed. */
rep('{ id: "social", label: "Friends & Messages", icon: MessageCircle, den: true }', '{ id: "social", label: "Friends", icon: MessageCircle, den: true }');
rep('      connected: "bg-emerald-400 shadow-[0_0_8px_rgba(196,181,253,0.7)]",\n      connecting: "bg-amber-400 animate-pulse-soft",\n      disconnected: "bg-white/25",\n      unauthorized: "bg-red-400"', '      connected: "on",\n      connecting: "wait",\n      disconnected: "",\n      unauthorized: "bad"');
cut('    return (_ctx, _cache) => {\n      return openBlock(), createElementBlock("aside", _hoisted_1$d, [', 'const Sidebar = /* @__PURE__ */', `    const e = createBaseVNode;
    const status = computed(() => {
      const s = live.self;
      if (s.online) return s.serverName || "In game";
      if (live.connection === "connected" && s.server?.den) return "Online, not in game";
      return s.server?.name || (s.local?.online ? "In game" : user.value && s.server?.den ? "The Dino Den: " + live.connection : "Ready");
    });
    const update = computed(() => {
      const u = upd.update, v = "v" + upd.info.version;
      if (u.status === "ready") return { top: "v" + u.version, text: "Restart to update", ready: true, run: () => dd.update.install() };
      if (u.status === "downloading") return { top: u.percent + "%", text: "Downloading" };
      if (u.status === "available") return { top: "v" + u.version, text: "Downloading" };
      if (u.status === "checking") return { top: v, text: "Checking…" };
      return { top: v, text: u.status === "disabled" ? "" : "Check for updates", run: u.status === "disabled" ? null : () => dd.update.check() };
    });
    return () => {
      const u = update.value, away = user.value && ["yellowtones", "other"].includes(live.self.server?.kind);
      return e("div", { style: "display:contents" }, [
        e("aside", { class: "rail" }, [
          createStaticVNode('<div class="mark">${MARK}</div>', 1),
          e("nav", { "aria-label": "Pages" }, items.filter((it) => !it.den || live.self.server?.den).map((it) => it.sep ? e("div", { key: it.id, class: "nav-sep" }, it.label) : e("button", {
            key: it.id,
            type: "button",
            class: "nav-item" + (__props.active === it.id ? " nav-item-active" : ""),
            "aria-current": __props.active === it.id ? "page" : null,
            onClick: () => emit("navigate", it.id)
          }, [createVNode(it.icon), e("span", null, it.label)]))),
          e("button", { type: "button", class: "rail-update" + (u.ready ? " is-ready" : ""), disabled: !u.run, onClick: () => u.run?.() }, [e("b", null, u.top), e("span", null, u.text)])
        ]),
        e("footer", { class: "foot" }, [
          e("span", { class: "dot " + connDot.value }),
          e("strong", null, status.value),
          e("span", { class: "grow" }),
          user.value ? e("span", { key: "who", class: "who" }, [
            user.value.avatar ? e("img", { key: "a", src: user.value.avatar, alt: "" }) : e("i", { key: "i" }, (user.value.username || "C").slice(0, 1).toUpperCase()),
            e("span", null, user.value.username || "")
          ]) : null,
          away ? e("span", { key: "away", class: "note" }, "The Dino Den is off while you play here. Your sign-in is kept.") : user.value ? e("button", { key: "out", type: "button", class: "btn btn-ghost text-xs", onClick: () => dd.auth.logout() }, [createVNode(LogOut, { class: "h-3.5 w-3.5" }), e("span", null, "Sign out")]) : null
        ])
      ]);
    };
  }
});
`);

/* frame */
rep('const _hoisted_1 = { class: "relative flex h-screen flex-col overflow-hidden bg-steel-950" };\nconst _hoisted_2 = { class: "relative z-10 flex min-h-0 flex-1" };', 'const _hoisted_2 = { class: "frame-body" };');
rep('class: "flex flex-1 items-center justify-center text-white/30"', 'class: "loading"');
rep('const _hoisted_4 = { class: "relative min-w-0 flex-1 overflow-y-auto p-6" };\nconst _hoisted_5 = { class: "pointer-events-none absolute right-4 top-4 z-20" };', 'const _hoisted_4 = {};\nconst _hoisted_5 = { class: "popups" };');
rep(`      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", {
          class: "app-bg",
          style: normalizeStyle({ backgroundImage: \`url(\${unref(bgUrl)})\` })
        }, null, 4),
        _cache[3] ||`, `      return openBlock(), createElementBlock("div", { class: "frame", "data-view": view.value }, [
        _cache[4] || (_cache[4] = createBaseVNode("div", { class: "app-bg" }, null, -1)),
        _cache[3] ||`);
rep('        createVNode(TitleBar, { class: "relative z-10" }),', "        createVNode(TitleBar),");
rep('              createVNode(NotificationStack)\n            ])\n          ], 64))\n        ])\n      ]);', '              createVNode(NotificationStack)\n            ])\n          ], 64))\n        ])\n      ], 8, ["data-view"]);');

/* home */
cut('    return (_ctx, _cache) => {\n      return openBlock(), createElementBlock("div", _hoisted_1$b, [', "const _hoisted_1$a = ", `    const e = createBaseVNode, go = (p) => () => emit("navigate", p);
    const icon = (on, a, b) => createVNode(on ? a : b, { class: "h-4 w-4" });
    return () => {
      const s = live.self, L = s.local, here = s.online || L?.online, growth = s.online ? s.growth : L?.growth, pos = s.position || L?.position;
      const facts = [
        here || s.server?.name ? ["Server", s.serverName || s.server?.name || "Unknown", "settings"] : null,
        here && growth != null ? ["Growth", Math.round(growth * 100) + "%"] : null,
        ["Overlay", runtime.value?.visible ? "Showing in game" : runtime.value?.game.found ? "Hidden, game not focused" : "Waiting for The Isle", "overlay"],
        live.allies.clan ? ["Clan [" + live.allies.clan.tag + "]", live.allies.allies.length + " nearby"] : null
      ].filter(Boolean);
      const v = voice, busy = v.connected.value || v.status.value === "connecting", off = " !bg-red-500/15 text-red-200";
      return e("div", { class: "home animate-fade-in" }, [
        e("div", { class: "min-w-0" }, [
          e("h1", null, [
            e("span", null, s.online ? prettyDino(s.dinoClass) : L?.online ? L.dino?.species || "In game" : "Not in game"),
            s.online && s.isDead ? e("small", { key: "dead" }, " dead") : null
          ]),
          here ? null : e("p", { key: "lead", class: "lead" }, live.connection === "connected" || live.connection === "disconnected" ? "Join a server and your dinosaur appears here." : "The Dino Den: " + live.connection),
          e("div", { class: "facts" }, facts.map(([k, val, to]) => e(to ? "button" : "div", { key: k, class: "fact", ...to ? { type: "button", onClick: go(to) } : {} }, [e("span", null, k), e("strong", null, val)]))),
          s.online ? e("section", { key: "vitals", class: "card" }, [createVNode(_sfc_main$f, { self: s })]) : null,
          s.server?.den ? e("section", { key: "voice", class: "card" }, [
            e("div", { class: "voice-top" }, [
              e("div", null, [
                e("h2", null, "Proximity voice: " + voiceLabel.value),
                e("p", null, modeLabel.value),
                v.errorMsg.value ? e("p", { key: "err", class: "err" }, v.errorMsg.value) : null
              ]),
              e("button", { type: "button", class: "btn btn-ghost !px-3" + (v.micMuted.value ? off : ""), title: "Mute microphone", "aria-pressed": String(v.micMuted.value), onClick: () => v.setMicMuted(!v.micMuted.value) }, [icon(v.micMuted.value, MicOff, Mic)]),
              e("button", { type: "button", class: "btn btn-ghost !px-3" + (v.deafened.value ? off : ""), title: "Deafen", "aria-pressed": String(v.deafened.value), onClick: () => v.setDeafened(!v.deafened.value) }, [icon(v.deafened.value, HeadphoneOff, Headphones)]),
              e("button", { type: "button", class: "btn" + (busy ? " btn-danger" : ""), onClick: toggleVoice }, busy ? "Disconnect" : "Connect")
            ]),
            e("div", { class: "meters" }, [
              e("div", null, [e("span", null, "Mic level"), e("div", { class: "meter" }, [e("i", { class: v.transmitting.value ? "on" : "", style: { width: Math.round(v.micLevel.value * 100) + "%" } })])]),
              e("div", null, [e("span", null, "Incoming"), e("div", { class: "meter" }, [e("i", { class: "in", style: { width: Math.round(v.incomingLevel.value * 100) + "%" } })])])
            ]),
            e("button", { type: "button", class: "link", onClick: go("voice") }, "Voice settings")
          ]) : null
        ]),
        e("section", { class: "map" }, [
          e("h2", null, [e("span", null, "Minimap"), pos ? e("span", { key: "where", class: "where" }, "X " + Math.round(pos.x / 100) + " · Y " + Math.round(pos.y / 100) + " · " + Math.round((s.position ? s.yaw : L?.yaw) ?? 0) + "°") : null]),
          createVNode(_sfc_main$g, {
            self: s.online ? s : L || s,
            allies: !s.online && L ? [] : live.allies.allies,
            group: !s.online && L ? L.group || [] : live.allies.group,
            "clan-color": live.allies.clan?.color,
            size: 240,
            "range-meters": st.s.overlay.minimapRangeMeters,
            rotate: !!st.s.overlay.minimapRotate,
            shape: st.s.overlay.minimapShape,
            "show-allies": st.s.overlay.showAllies,
            "show-group": st.s.overlay.showGroup
          }),
          e("button", { type: "button", class: "btn btn-ghost w-full", onClick: go("overlay") }, "Overlay settings")
        ])
      ]);
    };
  }
});
`);

/* pages: two columns, the parts named in side go to the right */
const columns = (hoisted, main, side) => {
  const a = `return openBlock(), createElementBlock("div", ${hoisted}, [\n`, i = t.indexOf(a); if (i < 0) throw new Error("page " + hoisted);
  const s = i + a.length, z = t.indexOf("\n      ]);\n    };", s), parts = t.slice(s, z).split(/,\n(?=        [a-zA-Z_!])/);
  const kind = (p) => side.some((k) => p.includes(k)) ? "side" : main.some((k) => p.includes(k)) ? "main" : "head", of = (k) => parts.filter((p) => kind(p) === k);
  for (const k of [...main, ...side]) if (parts.filter((p) => p.includes(k)).length < 1) throw new Error(`${hoisted}: no part with ${k}`);
  const col = (c, l) => `          createBaseVNode("div", { class: "${c}" }, [\n${l.join(",\n")}\n          ])`;
  t = t.slice(0, s) + [...of("head"), `        createBaseVNode("div", { class: "cols" }, [\n${col("col-main", of("main"))},\n${col("col-side", of("side"))}\n        ])`].join(",\n") + t.slice(z);
};
// hotkeys: the explanations get their own card, the voice keys only exist on The Dino Den
{ const m = /        _cache\[18\] \|\| \(_cache\[18\] = createBaseVNode\("p", \{ class: "-mt-3 mb-5 text-xs text-white\/40" \}, ("[^\n]*"), -1\)\),\n/.exec(t); if (!m) throw new Error("hotkeys help");
  const n = /          _cache\[14\] \|\| \(_cache\[14\] = createBaseVNode\("p", \{ class: "mb-2 text-xs text-white\/40" \}, ("Click a key field[^\n]*"), -1\)\),\n/.exec(t); if (!n) throw new Error("hotkeys help 2");
  t = t.replace(n[0], () => '          _cache[14] || (_cache[14] = createBaseVNode("div", { class: "card-title" }, "Voice", -1)),\n');
  t = t.replace(m[0], () => `        _cache[18] || (_cache[18] = createBaseVNode("section", { class: "panel help p-5" }, [createBaseVNode("div", { class: "eyebrow" }, "How it works"), createBaseVNode("p", null, ${n[1]}), createBaseVNode("p", null, ${m[1]})], -1)),\n`);
  rep('        createBaseVNode("section", _hoisted_3$7, [', '        unref(live).self.server?.den ? (openBlock(), createElementBlock("section", _hoisted_3$7, [');
  rep('            hint: "Stops incoming voice and transmit."\n          }, null, 8, ["modelValue"])) : createCommentVNode("", true)\n        ]),', '            hint: "Stops incoming voice and transmit."\n          }, null, 8, ["modelValue"])) : createCommentVNode("", true)\n        ])) : createCommentVNode("", true),');
  rep('          _cache[15] || (_cache[15] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),\n          createVNode(KeyBindingInput, {', '          _cache[15] || (_cache[15] = createBaseVNode("div", { class: "card-title" }, "In game", -1)),\n          createVNode(KeyBindingInput, {'); }
columns("_hoisted_1$7", ["_hoisted_3$7, [", "_hoisted_4$6, ["], ['"How it works"']);
columns("_hoisted_1$8", ['"Widgets"', '"Appearance"', "_hoisted_14$2, ["], ["_hoisted_2$8, ["]);
columns("_hoisted_1$9", ['"Transmit mode"', '"Devices"'], ["_hoisted_28$2, ["]);
columns("_hoisted_1$5", ['"Voice"', '"rain"', '"General"', "_hoisted_10$2, ["], ['"Current server"', '"Updates"']);
for (const [a, n] of [['"mx-auto max-w-3xl animate-fade-in"', 5], ['"mx-auto max-w-5xl animate-fade-in"', 2]]) rep(a, '"page animate-fade-in"', n);
rep('"mx-auto flex h-full max-w-4xl flex-col animate-fade-in"', '"page narrow flex h-full flex-col animate-fade-in"', 2);
rep('"flex flex-1 items-center justify-center p-6"', '"login flex items-center justify-center"');
rep('"mb-2 ml-4 border-l border-white/10 pl-4"', '"indent"'); rep('"row ml-4 border-l border-white/10 pl-4"', '"row indent"');
rep('const _hoisted_1$a = { class: "flex items-center justify-between gap-4 py-2" };', 'const _hoisted_1$a = { class: "keyrow flex items-center justify-between gap-4" };');
rep('"flex items-center justify-between gap-4 py-2"', '"row flex items-center justify-between gap-4"', 2);
rep('"flex items-start justify-between gap-4"', '"grid gap-3"', 2); rep('const _hoisted_3$5 = { class: "flex items-center justify-between gap-4" };', 'const _hoisted_3$5 = { class: "grid gap-3" };');
rep('{ "!border-emerald-500/50 !bg-emerald-500/15":', '{ "is-on":', 3);
rep('"mt-3 text-xs text-emerald-300/60 hover:text-emerald-300"', '"link"', 2);
rep("Microphone and all voice settings →", "Microphone and all voice settings");
rep('createBaseVNode("div", { class: "mt-3 flex items-center gap-2" }, [\n              (openBlock(), createElementBlock(Fragment, null, renderList(voiceModes', 'createBaseVNode("div", { class: "seg mt-2" }, [\n              (openBlock(), createElementBlock(Fragment, null, renderList(voiceModes');

/* sliders: the filled part follows the value */
{ let n = 0; t = t.replace(/min: "([\d.]+)",\n(\s+)max: "([\d.]+)",\n([^\n]*\n)(\s+)class: "w-36 accent-emerald-400"\n(\s+)\}, null, 512\)(, \[\n\s+\[\n\s+vModelText,\n\s+)([^\n]+),\n/g, (m, a, s, b, step, s2, s3, mid, v) => { n++; return `min: "${a}",\n${s}max: "${b}",\n${step}${s2}style: normalizeStyle({ "--fill": (${v} - ${a}) / ${b - a} * 100 + "%" })\n${s3}}, null, 516)${mid}${v},\n`; }); if (n !== 8) throw new Error("sliders " + n); }

/* start screen */
{ const m = /createStaticVNode\('<svg class="h-14 w-14"[^\n]*?<\/svg>', 1\)/.exec(t); if (!m) throw new Error("start mark"); t = t.replace(m[0], () => `createStaticVNode('${MARK}', 1)`); }
{ const m = /createBaseVNode\("div", \{ class: "mt-6 font-display text-4xl[^\n]*"CrackedClient-TheIsle", -1\)/.exec(t); if (!m) throw new Error("start name"); t = t.replace(m[0], () => `createStaticVNode('${WORDMARK("wordmark-lg")}', 1)`); }
{ const m = /          _cache\[2\] \|\| \(_cache\[2\] = createBaseVNode\("div", \{ class: "mt-2 text-\[11px\] uppercase tracking-\[0\.35em\] text-white\/30" \}, "Evrima", -1\)\),\n/.exec(t); if (!m) throw new Error("start line"); t = t.replace(m[0], ""); }
rep(`        createBaseVNode("div", {
          class: "boot-art",
          style: normalizeStyle({ backgroundImage: \`url(\${unref(bgUrl)})\` })
        }, null, 4),
`, "");
rep('const bgUrl = "" + new URL("bg.webp", import.meta.url).href;\n', ""); fs.rmSync(path.join(A, "bg.webp"));
fs.writeFileSync(JS, t); console.log("redesign ok");

/* quests page (also shown by the F6 menu in game, which has no .cc and therefore keeps its look) */
{ const F = path.join(A, "SocialHub-Bs_qHbVL.js"); let q = fs.readFileSync(F, "utf8"); const one = (a, b) => { if (q.split(a).length !== 2) throw new Error("quests " + a); q = q.replace(a, () => b); };
  one('const _hoisted_2$4 = { class: "mb-3 border', 'const _hoisted_2$4 = { class: "qset mb-3 border');
  one('class: "w-28 accent-emerald-400"\n                }, null, 512)', 'class: "w-28 accent-emerald-400",\n                  style: normalizeStyle({ "--fill": (t.value.maxVisible - 1) / 11 * 100 + "%" })\n                }, null, 4)');
  if (!/function normalizeStyle\(/.test(q)) throw new Error("normalizeStyle"); fs.writeFileSync(F, q); }
