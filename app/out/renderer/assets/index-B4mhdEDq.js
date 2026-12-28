import { c as createLucideIcon, r as reactive, d as defineComponent, o as onMounted, a as openBlock, b as createElementBlock, e as createBaseVNode, f as createStaticVNode, t as toDisplayString, u as unref, g as createVNode, h as createBlock, X, i as ref, _ as _export_sfc, j as useAuthState, k as useLive, n as normalizeClass, F as Fragment, l as createTextVNode, m as renderList, R as RefreshCw, p as normalizeStyle, q as createCommentVNode, s as computed, v as resolveDynamicComponent, S as ScrollText, M as MessageCircle, w as Mic, C as Crown, x as useSettings, y as onBeforeUnmount, z as ShieldCheck, A as withDirectives, B as vModelText, D as watch, E as readonly, G as prettyDino, U as Users, H as _sfc_main$f, I as Radio, J as MicOff, K as HeadphoneOff, L as _sfc_main$g, N as _sfc_main$h, O as vModelSelect, P as vModelCheckbox, V as VITALS, Q as useProfile, T as Lock, W as Palette, Y as RotateCcw, Z as PRESET_COLORS, $ as COLORABLE_WIDGETS, a0 as isHexColor, a1 as ArrowLeft, a2 as Clock, a3 as assetUrl, a4 as QuestManager, a5 as SocialHub, a6 as NotificationStack, a7 as createApp, a8 as installTypingGuard } from "./SocialHub-Bs_qHbVL.js";
const ArrowRight = createLucideIcon("arrow-right", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
const Copy = createLucideIcon("copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
const Download = createLucideIcon("download", [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
]);
const ExternalLink = createLucideIcon("external-link", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);
const Gamepad2 = createLucideIcon("gamepad-2", [
  ["line", { x1: "6", x2: "10", y1: "11", y2: "11", key: "1gktln" }],
  ["line", { x1: "8", x2: "8", y1: "9", y2: "13", key: "qnk9ow" }],
  ["line", { x1: "15", x2: "15.01", y1: "12", y2: "12", key: "krot7o" }],
  ["line", { x1: "18", x2: "18.01", y1: "10", y2: "10", key: "1lcuu1" }],
  [
    "path",
    {
      d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",
      key: "mfqc10"
    }
  ]
]);
const Headphones = createLucideIcon("headphones", [
  [
    "path",
    {
      d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      key: "1xhozi"
    }
  ]
]);
const Image = createLucideIcon("image", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
]);
const Keyboard = createLucideIcon("keyboard", [
  ["path", { d: "M10 8h.01", key: "1r9ogq" }],
  ["path", { d: "M12 12h.01", key: "1mp3jc" }],
  ["path", { d: "M14 8h.01", key: "1primd" }],
  ["path", { d: "M16 12h.01", key: "1l6xoz" }],
  ["path", { d: "M18 8h.01", key: "emo2bl" }],
  ["path", { d: "M6 8h.01", key: "x9i8wu" }],
  ["path", { d: "M7 16h10", key: "wp8him" }],
  ["path", { d: "M8 12h.01", key: "czm47f" }],
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }]
]);
const Layers = createLucideIcon("layers", [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
]);
const LayoutDashboard = createLucideIcon("layout-dashboard", [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
  ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
  ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
]);
const LogOut = createLucideIcon("log-out", [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
]);
const Minus = createLucideIcon("minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
const Move = createLucideIcon("move", [
  ["path", { d: "M12 2v20", key: "t6zp3m" }],
  ["path", { d: "m15 19-3 3-3-3", key: "11eu04" }],
  ["path", { d: "m19 9 3 3-3 3", key: "1mg7y2" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ["path", { d: "m5 9-3 3 3 3", key: "j64kie" }],
  ["path", { d: "m9 5 3-3 3 3", key: "l8vdw6" }]
]);
const Newspaper = createLucideIcon("newspaper", [
  ["path", { d: "M15 18h-5", key: "95g1m2" }],
  ["path", { d: "M18 14h-8", key: "sponae" }],
  [
    "path",
    {
      d: "M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2",
      key: "39pd36"
    }
  ],
  ["rect", { width: "8", height: "4", x: "10", y: "6", rx: "1", key: "aywv1n" }]
]);
const Settings2 = createLucideIcon("settings-2", [
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["path", { d: "M19 7h-9", key: "6i9tg" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
]);
const Square = createLucideIcon("square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
const state = reactive({
  update: { status: "idle" },
  gate: { ok: false, reason: "checking" },
  info: { version: "0.0.0", platform: "win32", packaged: false }
});
let started = false;
function useUpdate() {
  if (!started) {
    started = true;
    void window.crackedClient.update.state().then((s) => {
      state.update = s;
    });
    void window.crackedClient.app.info().then((i) => {
      state.info = i;
    });
    window.crackedClient.update.onChange((s) => {
      state.update = s;
    });
    void window.crackedClient.update.gate().then((g) => {
      state.gate = g;
    });
    window.crackedClient.update.onGate((g) => {
      state.gate = g;
    });
  }
  return state;
}
const _hoisted_1$e = { class: "drag-region relative flex h-11 shrink-0 items-center justify-between border-b border-white/5 bg-steel-900/80 pl-4" };
const _hoisted_2$e = { class: "flex items-center gap-3" };
const _hoisted_3$e = { class: "ml-1 text-[10px] text-white/20" };
const _hoisted_4$d = { class: "no-drag flex h-full items-stretch" };
const _hoisted_5$b = ["title"];
const _sfc_main$e = /* @__PURE__ */ defineComponent({
  __name: "TitleBar",
  setup(__props) {
    const dd = window.crackedClient;
    const maximized = ref(false);
    const upd = useUpdate();
    onMounted(async () => {
      maximized.value = await window.crackedClient.app.isMaximized();
      window.crackedClient.app.onMaximized((v) => {
        maximized.value = v;
      });
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("header", _hoisted_1$e, [
        _cache[4] || (_cache[4] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
        createBaseVNode("div", _hoisted_2$e, [
          _cache[3] || (_cache[3] = createStaticVNode('<svg class="h-6 w-6" viewBox="0 0 512 512" fill="none"><path d="M392 178 L256 100 L120 178 L120 334 L256 412 L392 334" stroke="#8b5cf6" stroke-width="66" stroke-linejoin="round" stroke-linecap="round"></path><path d="M70 214 L150 236 L132 268 L214 262 L190 306 L300 268 L236 270 L262 226 L176 230 L196 196 Z" fill="#4cc9e0" stroke="#0b0912" stroke-width="16"></path></svg><span class="font-display text-xl leading-none tracking-[0.12em] text-white">CrackedClient-TheIsle</span>', 2)),
          createBaseVNode("span", _hoisted_3$e, "v" + toDisplayString(unref(upd).info.version), 1)
        ]),
        createBaseVNode("div", _hoisted_4$d, [
          createBaseVNode("button", {
            class: "wc",
            title: "Minimize",
            onClick: _cache[0] || (_cache[0] = ($event) => unref(dd).app.minimize())
          }, [
            createVNode(unref(Minus), { class: "h-4 w-4" })
          ]),
          createBaseVNode("button", {
            class: "wc",
            title: maximized.value ? "Restore" : "Maximize",
            onClick: _cache[1] || (_cache[1] = ($event) => unref(dd).app.maximize())
          }, [
            maximized.value ? (openBlock(), createBlock(unref(Copy), {
              key: 0,
              class: "h-3.5 w-3.5"
            })) : (openBlock(), createBlock(unref(Square), {
              key: 1,
              class: "h-3.5 w-3.5"
            }))
          ], 8, _hoisted_5$b),
          createBaseVNode("button", {
            class: "wc wc-close",
            title: "Close",
            onClick: _cache[2] || (_cache[2] = ($event) => unref(dd).app.close())
          }, [
            createVNode(unref(X), { class: "h-4 w-4" })
          ])
        ])
      ]);
    };
  }
});
const TitleBar = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["__scopeId", "data-v-54e98cb4"]]);
const _hoisted_1$d = { class: "flex w-56 shrink-0 flex-col border-r border-white/5 bg-steel-900/70 backdrop-blur-sm" };
const _hoisted_2$d = { class: "flex items-center gap-3 border-b border-white/5 p-4" };
const _hoisted_3$d = { class: "relative h-10 w-10 shrink-0 overflow-hidden border border-emerald-500/25 bg-black/40" };
const _hoisted_4$c = ["src"];
const _hoisted_5$a = {
  key: 1,
  class: "flex h-full w-full items-center justify-center font-display text-xl text-emerald-300"
};
const _hoisted_6$9 = { class: "min-w-0" };
const _hoisted_7$9 = { class: "truncate text-sm font-semibold text-white" };
const _hoisted_8$9 = { class: "truncate text-[11px] text-white/35" };
const _hoisted_9$9 = { class: "flex-1 p-2" };
const _hoisted_10$8 = ["onClick"];
const _hoisted_11$8 = { class: "border-t border-white/5 p-3" };
const _hoisted_12$7 = {
  key: 1,
  class: "text-xs text-white/40"
};
const _hoisted_13$7 = { class: "mb-1 flex items-center gap-1.5" };
const _hoisted_14$5 = { class: "h-1 w-full bg-black/40" };
const _sfc_main$d = /* @__PURE__ */ defineComponent({
  __name: "Sidebar",
  props: {
    active: {}
  },
  emits: ["navigate"],
  setup(__props, { emit: __emit }) {
    const dd = window.crackedClient;
    const emit = __emit;
    const authState = useAuthState();
    const upd = useUpdate();
    const live = useLive();
    const items = [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
      { id: "overlay", label: "Overlay", icon: Layers },
      { id: "hotkeys", label: "Hotkeys", icon: Keyboard },
      { id: "settings", label: "Settings", icon: Settings2 },
      { id: "sep", label: "The Dino Den", sep: true, den: true },
      { id: "voice", label: "Voice", icon: Mic, den: true },
      { id: "social", label: "Friends & Messages", icon: MessageCircle, den: true },
      { id: "quests", label: "Quests", icon: ScrollText, den: true },
      { id: "news", label: "News", icon: Newspaper, den: true }
    ];
    const user = computed(() => authState.auth.status === "signed-in" ? authState.auth.user : null);
    const connDot = computed(() => ({
      connected: "bg-emerald-400 shadow-[0_0_8px_rgba(196,181,253,0.7)]",
      connecting: "bg-amber-400 animate-pulse-soft",
      disconnected: "bg-white/25",
      unauthorized: "bg-red-400"
    })[live.self.local?.online ? "connected" : live.connection]);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("aside", _hoisted_1$d, [
        createBaseVNode("div", _hoisted_2$d, [
          createBaseVNode("div", _hoisted_3$d, [
            user.value?.avatar ? (openBlock(), createElementBlock("img", {
              key: 0,
              src: user.value.avatar,
              class: "h-full w-full object-cover",
              alt: ""
            }, null, 8, _hoisted_4$c)) : (openBlock(), createElementBlock("div", _hoisted_5$a, toDisplayString((user.value?.username || "C").slice(0, 1).toUpperCase()), 1)),
            createBaseVNode("span", {
              class: normalizeClass(["absolute -right-0.5 -bottom-0.5 h-3 w-3 border-2 border-steel-900 rounded-full", connDot.value])
            }, null, 2)
          ]),
          createBaseVNode("div", _hoisted_6$9, [
            createBaseVNode("div", _hoisted_7$9, toDisplayString(user.value?.username || "CrackedClient-TheIsle"), 1),
            createBaseVNode("div", _hoisted_8$9, [
              unref(live).self.online ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createTextVNode(toDisplayString(unref(live).self.serverName || "In game"), 1)
              ], 64)) : unref(live).connection === "connected" && unref(live).self.server?.den ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createTextVNode("Online, not in game")
              ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                createTextVNode(toDisplayString(unref(live).self.server?.name || (unref(live).self.local?.online ? "In game" : user.value && unref(live).self.server?.den ? "The Dino Den: " + unref(live).connection : "Ready")), 1)
              ], 64))
            ])
          ])
        ]),
        createBaseVNode("nav", _hoisted_9$9, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(items.filter((it) => !it.den || live.self.server?.den), (it) => {
            return it.sep ? (openBlock(), createElementBlock("div", { key: it.id, class: "eyebrow", style: { "padding": "16px 12px 6px" } }, toDisplayString(it.label), 1)) : (openBlock(), createElementBlock("button", {
              key: it.id,
              type: "button",
              class: normalizeClass(["nav-item", { "nav-item-active": __props.active === it.id }]),
              onClick: ($event) => emit("navigate", it.id)
            }, [
              (openBlock(), createBlock(resolveDynamicComponent(it.icon), { class: "h-4 w-4" })),
              createBaseVNode("span", null, toDisplayString(it.label), 1)
            ], 10, _hoisted_10$8));
          }), 128))
        ]),
        createBaseVNode("div", _hoisted_11$8, [
          unref(upd).update.status === "ready" ? (openBlock(), createElementBlock("button", {
            key: 0,
            type: "button",
            class: "btn btn-rust w-full !py-2 text-xs",
            onClick: _cache[0] || (_cache[0] = ($event) => unref(dd).update.install())
          }, [
            createVNode(unref(Download), { class: "h-3.5 w-3.5" }),
            _cache[2] || (_cache[2] = createTextVNode(" Restart to update ", -1))
          ])) : unref(upd).update.status === "downloading" ? (openBlock(), createElementBlock("div", _hoisted_12$7, [
            createBaseVNode("div", _hoisted_13$7, [
              createVNode(unref(RefreshCw), { class: "h-3 w-3 animate-spin" }),
              createTextVNode(" Downloading update " + toDisplayString(unref(upd).update.percent) + "%", 1)
            ]),
            createBaseVNode("div", _hoisted_14$5, [
              createBaseVNode("div", {
                class: "h-full bg-emerald-400/70 transition-[width]",
                style: normalizeStyle({ width: `${unref(upd).update.percent}%` })
              }, null, 4)
            ])
          ])) : user.value && (unref(live).self.server?.kind === "yellowtones" || unref(live).self.server?.kind === "other") ? (openBlock(), createElementBlock("div", {
            key: 3,
            class: "text-xs text-white/40"
          }, "The Dino Den is off while you play here. Your sign-in is kept.")) : user.value ? (openBlock(), createElementBlock("button", {
            key: 2,
            type: "button",
            class: "btn btn-ghost w-full !py-2 text-xs",
            onClick: _cache[1] || (_cache[1] = ($event) => unref(dd).auth.logout())
          }, [
            createVNode(unref(LogOut), { class: "h-3.5 w-3.5" }),
            _cache[3] || (_cache[3] = createTextVNode(" Sign out ", -1))
          ])) : createCommentVNode("", true)
        ])
      ]);
    };
  }
});
const Sidebar = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["__scopeId", "data-v-b9fb957d"]]);
const _hoisted_1$c = { class: "flex flex-1 items-center justify-center p-6" };
const _hoisted_2$c = { class: "panel relative w-full max-w-md animate-fade-in" };
const _hoisted_3$c = { class: "p-8 text-center" };
const _hoisted_4$b = { class: "mx-auto mb-5 flex h-16 w-16 items-center justify-center border border-emerald-500/20 bg-emerald-500/10" };
const _hoisted_5$9 = { class: "mt-6 border border-emerald-500/20 bg-black/30 py-4" };
const _hoisted_6$8 = { class: "mt-1 font-display text-5xl leading-none tracking-[0.2em] text-white" };
const _hoisted_7$8 = { class: "mt-2 text-xs text-white/35" };
const _hoisted_8$8 = { class: "mt-4 flex items-center justify-center gap-2 text-sm text-emerald-300/80" };
const _hoisted_9$8 = {
  key: 0,
  class: "mt-4 border border-red-500/20 bg-red-500/5 px-3 py-2 text-sm text-red-300"
};
const _hoisted_10$7 = ["disabled"];
const _hoisted_11$7 = {
  key: 2,
  class: "mt-3 grid gap-2 text-left"
};
const _hoisted_12$6 = { class: "block" };
const _hoisted_13$6 = { class: "block" };
const _sfc_main$c = /* @__PURE__ */ defineComponent({
  __name: "LoginView",
  setup(__props) {
    const dd = window.crackedClient;
    const authState = useAuthState();
    const st = useSettings();
    const upd = useUpdate();
    const busy = ref(false);
    const showConn = ref(false);
    const now = ref(Date.now());
    let timer = null;
    onMounted(() => {
      timer = setInterval(() => {
        now.value = Date.now();
      }, 1e3);
    });
    onBeforeUnmount(() => {
      if (timer) clearInterval(timer);
    });
    const pending = computed(() => authState.auth.status === "pending" ? authState.auth : null);
    const remaining = computed(() => pending.value ? Math.max(0, Math.floor((pending.value.expiresAt - now.value) / 1e3)) : 0);
    const mmss = computed(() => `${Math.floor(remaining.value / 60)}:${String(remaining.value % 60).padStart(2, "0")}`);
    async function start() {
      busy.value = true;
      try {
        await window.crackedClient.auth.start();
      } finally {
        busy.value = false;
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$c, [
        createBaseVNode("div", _hoisted_2$c, [
          _cache[13] || (_cache[13] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          createBaseVNode("div", _hoisted_3$c, [
            createBaseVNode("div", _hoisted_4$b, [
              createVNode(unref(ShieldCheck), { class: "h-8 w-8 text-emerald-400" })
            ]),
            _cache[11] || (_cache[11] = createBaseVNode("h1", { class: "panel-title" }, "The Dino Den", -1)),
            _cache[12] || (_cache[12] = createBaseVNode("p", { class: "mt-2 text-sm text-white/40" }, " Voice, quests, friends and live data of this server need its own sign-in. Your browser opens the server's website: sign in with Steam and confirm the code below. Map and stats on other servers work without it. ", -1)),
            pending.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createBaseVNode("div", _hoisted_5$9, [
                _cache[5] || (_cache[5] = createBaseVNode("div", { class: "eyebrow" }, "Your code", -1)),
                createBaseVNode("div", _hoisted_6$8, toDisplayString(pending.value.code), 1),
                createBaseVNode("div", _hoisted_7$8, "Expires in " + toDisplayString(mmss.value), 1)
              ]),
              createBaseVNode("div", _hoisted_8$8, [
                createVNode(unref(RefreshCw), { class: "h-4 w-4 animate-spin" }),
                _cache[6] || (_cache[6] = createTextVNode(" Waiting for approval… ", -1))
              ]),
              createBaseVNode("button", {
                type: "button",
                class: "btn btn-ghost mt-4 w-full",
                onClick: _cache[0] || (_cache[0] = ($event) => unref(dd).auth.openVerify())
              }, [
                createVNode(unref(ExternalLink), { class: "h-4 w-4" }),
                _cache[7] || (_cache[7] = createTextVNode(" Open the approval page again ", -1))
              ]),
              createBaseVNode("button", {
                type: "button",
                class: "mt-3 text-xs text-white/30 hover:text-white/60",
                onClick: _cache[1] || (_cache[1] = ($event) => unref(dd).auth.cancel())
              }, "Cancel")
            ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              unref(authState).auth.status === "error" ? (openBlock(), createElementBlock("div", _hoisted_9$8, toDisplayString(unref(authState).auth.message), 1)) : createCommentVNode("", true),
              createBaseVNode("button", {
                type: "button",
                class: "btn mt-6 w-full",
                disabled: busy.value,
                onClick: start
              }, [
                createVNode(unref(ExternalLink), { class: "h-4 w-4" }),
                _cache[8] || (_cache[8] = createTextVNode(" Sign in via dinoden.gg ", -1))
              ], 8, _hoisted_10$7),
              !unref(upd).info.packaged ? (openBlock(), createElementBlock("button", {
                key: 1,
                type: "button",
                class: "mt-4 text-[11px] text-white/25 hover:text-white/50",
                onClick: _cache[2] || (_cache[2] = ($event) => showConn.value = !showConn.value)
              }, " Backend: " + toDisplayString(unref(st).s.backendUrl) + " · " + toDisplayString(showConn.value ? "hide" : "change"), 1)) : createCommentVNode("", true),
              showConn.value && !unref(upd).info.packaged ? (openBlock(), createElementBlock("div", _hoisted_11$7, [
                createBaseVNode("label", _hoisted_12$6, [
                  _cache[9] || (_cache[9] = createBaseVNode("span", { class: "mb-1 block text-xs text-white/40" }, "Backend URL", -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(st).s.backendUrl = $event),
                    class: "field",
                    spellcheck: "false",
                    placeholder: ""
                  }, null, 512), [
                    [
                      vModelText,
                      unref(st).s.backendUrl,
                      void 0,
                      { trim: true }
                    ]
                  ])
                ]),
                createBaseVNode("label", _hoisted_13$6, [
                  _cache[10] || (_cache[10] = createBaseVNode("span", { class: "mb-1 block text-xs text-white/40" }, "Website URL", -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(st).s.siteUrl = $event),
                    class: "field",
                    spellcheck: "false",
                    placeholder: ""
                  }, null, 512), [
                    [
                      vModelText,
                      unref(st).s.siteUrl,
                      void 0,
                      { trim: true }
                    ]
                  ])
                ])
              ])) : createCommentVNode("", true)
            ], 64))
          ])
        ])
      ]);
    };
  }
});
const scriptRel = /* @__PURE__ */ (function detectScriptRel() {
  const relList = typeof document !== "undefined" && document.createElement("link").relList;
  return relList && relList.supports && relList.supports("modulepreload") ? "modulepreload" : "preload";
})();
const assetsURL = function(dep, importerUrl) {
  return new URL(dep, importerUrl).href;
};
const seen = {};
const __vitePreload = function preload(baseModule, deps, importerUrl) {
  let promise = Promise.resolve();
  if (deps && deps.length > 0) {
    let allSettled = function(promises$2) {
      return Promise.all(promises$2.map((p) => Promise.resolve(p).then((value$1) => ({
        status: "fulfilled",
        value: value$1
      }), (reason) => ({
        status: "rejected",
        reason
      }))));
    };
    const links = document.getElementsByTagName("link");
    const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
    const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
    promise = allSettled(deps.map((dep) => {
      dep = assetsURL(dep, importerUrl);
      if (dep in seen) return;
      seen[dep] = true;
      const isCss = dep.endsWith(".css");
      const cssSelector = isCss ? '[rel="stylesheet"]' : "";
      if (!!importerUrl) for (let i$1 = links.length - 1; i$1 >= 0; i$1--) {
        const link$1 = links[i$1];
        if (link$1.href === dep && (!isCss || link$1.rel === "stylesheet")) return;
      }
      else if (document.querySelector(`link[href="${dep}"]${cssSelector}`)) return;
      const link = document.createElement("link");
      link.rel = isCss ? "stylesheet" : scriptRel;
      if (!isCss) link.as = "script";
      link.crossOrigin = "";
      link.href = dep;
      if (cspNonce) link.setAttribute("nonce", cspNonce);
      document.head.appendChild(link);
      if (isCss) return new Promise((res, rej) => {
        link.addEventListener("load", res);
        link.addEventListener("error", () => rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`)));
      });
    }));
  }
  function handlePreloadError(err$2) {
    const e$1 = new Event("vite:preloadError", { cancelable: true });
    e$1.payload = err$2;
    window.dispatchEvent(e$1);
    if (!e$1.defaultPrevented) throw err$2;
  }
  return promise.then((res) => {
    for (const item of res || []) {
      if (item.status !== "rejected") continue;
      handlePreloadError(item.reason);
    }
    return baseModule().catch(handlePreloadError);
  });
};
const PACKET_TYPES = /* @__PURE__ */ Object.create(null);
PACKET_TYPES["open"] = "0";
PACKET_TYPES["close"] = "1";
PACKET_TYPES["ping"] = "2";
PACKET_TYPES["pong"] = "3";
PACKET_TYPES["message"] = "4";
PACKET_TYPES["upgrade"] = "5";
PACKET_TYPES["noop"] = "6";
const PACKET_TYPES_REVERSE = /* @__PURE__ */ Object.create(null);
Object.keys(PACKET_TYPES).forEach((key) => {
  PACKET_TYPES_REVERSE[PACKET_TYPES[key]] = key;
});
const ERROR_PACKET = { type: "error", data: "parser error" };
const withNativeBlob$1 = typeof Blob === "function" || typeof Blob !== "undefined" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]";
const withNativeArrayBuffer$2 = typeof ArrayBuffer === "function";
const isView$1 = (obj) => {
  return typeof ArrayBuffer.isView === "function" ? ArrayBuffer.isView(obj) : obj && obj.buffer instanceof ArrayBuffer;
};
const encodePacket = ({ type, data }, supportsBinary, callback) => {
  if (withNativeBlob$1 && data instanceof Blob) {
    if (supportsBinary) {
      return callback(data);
    } else {
      return encodeBlobAsBase64(data, callback);
    }
  } else if (withNativeArrayBuffer$2 && (data instanceof ArrayBuffer || isView$1(data))) {
    if (supportsBinary) {
      return callback(data);
    } else {
      return encodeBlobAsBase64(new Blob([data]), callback);
    }
  }
  return callback(PACKET_TYPES[type] + (data || ""));
};
const encodeBlobAsBase64 = (data, callback) => {
  const fileReader = new FileReader();
  fileReader.onload = function() {
    const content = fileReader.result.split(",")[1];
    callback("b" + (content || ""));
  };
  return fileReader.readAsDataURL(data);
};
function toArray(data) {
  if (data instanceof Uint8Array) {
    return data;
  } else if (data instanceof ArrayBuffer) {
    return new Uint8Array(data);
  } else {
    return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
  }
}
let TEXT_ENCODER;
function encodePacketToBinary(packet, callback) {
  if (withNativeBlob$1 && packet.data instanceof Blob) {
    return packet.data.arrayBuffer().then(toArray).then(callback);
  } else if (withNativeArrayBuffer$2 && (packet.data instanceof ArrayBuffer || isView$1(packet.data))) {
    return callback(toArray(packet.data));
  }
  encodePacket(packet, false, (encoded) => {
    if (!TEXT_ENCODER) {
      TEXT_ENCODER = new TextEncoder();
    }
    callback(TEXT_ENCODER.encode(encoded));
  });
}
const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const lookup$1 = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);
for (let i = 0; i < chars.length; i++) {
  lookup$1[chars.charCodeAt(i)] = i;
}
const decode$1 = (base64) => {
  let bufferLength = base64.length * 0.75, len = base64.length, i, p = 0, encoded1, encoded2, encoded3, encoded4;
  if (base64[base64.length - 1] === "=") {
    bufferLength--;
    if (base64[base64.length - 2] === "=") {
      bufferLength--;
    }
  }
  const arraybuffer = new ArrayBuffer(bufferLength), bytes = new Uint8Array(arraybuffer);
  for (i = 0; i < len; i += 4) {
    encoded1 = lookup$1[base64.charCodeAt(i)];
    encoded2 = lookup$1[base64.charCodeAt(i + 1)];
    encoded3 = lookup$1[base64.charCodeAt(i + 2)];
    encoded4 = lookup$1[base64.charCodeAt(i + 3)];
    bytes[p++] = encoded1 << 2 | encoded2 >> 4;
    bytes[p++] = (encoded2 & 15) << 4 | encoded3 >> 2;
    bytes[p++] = (encoded3 & 3) << 6 | encoded4 & 63;
  }
  return arraybuffer;
};
const withNativeArrayBuffer$1 = typeof ArrayBuffer === "function";
const decodePacket = (encodedPacket, binaryType) => {
  if (typeof encodedPacket !== "string") {
    return {
      type: "message",
      data: mapBinary(encodedPacket, binaryType)
    };
  }
  const type = encodedPacket.charAt(0);
  if (type === "b") {
    return {
      type: "message",
      data: decodeBase64Packet(encodedPacket.substring(1), binaryType)
    };
  }
  const packetType = PACKET_TYPES_REVERSE[type];
  if (!packetType) {
    return ERROR_PACKET;
  }
  return encodedPacket.length > 1 ? {
    type: PACKET_TYPES_REVERSE[type],
    data: encodedPacket.substring(1)
  } : {
    type: PACKET_TYPES_REVERSE[type]
  };
};
const decodeBase64Packet = (data, binaryType) => {
  if (withNativeArrayBuffer$1) {
    const decoded = decode$1(data);
    return mapBinary(decoded, binaryType);
  } else {
    return { base64: true, data };
  }
};
const mapBinary = (data, binaryType) => {
  switch (binaryType) {
    case "blob":
      if (data instanceof Blob) {
        return data;
      } else {
        return new Blob([data]);
      }
    case "arraybuffer":
    default:
      if (data instanceof ArrayBuffer) {
        return data;
      } else {
        return data.buffer;
      }
  }
};
const SEPARATOR = String.fromCharCode(30);
const encodePayload = (packets, callback) => {
  const length = packets.length;
  const encodedPackets = new Array(length);
  let count = 0;
  packets.forEach((packet, i) => {
    encodePacket(packet, false, (encodedPacket) => {
      encodedPackets[i] = encodedPacket;
      if (++count === length) {
        callback(encodedPackets.join(SEPARATOR));
      }
    });
  });
};
const decodePayload = (encodedPayload, binaryType) => {
  const encodedPackets = encodedPayload.split(SEPARATOR);
  const packets = [];
  for (let i = 0; i < encodedPackets.length; i++) {
    const decodedPacket = decodePacket(encodedPackets[i], binaryType);
    packets.push(decodedPacket);
    if (decodedPacket.type === "error") {
      break;
    }
  }
  return packets;
};
function createPacketEncoderStream() {
  return new TransformStream({
    transform(packet, controller) {
      encodePacketToBinary(packet, (encodedPacket) => {
        const payloadLength = encodedPacket.length;
        let header;
        if (payloadLength < 126) {
          header = new Uint8Array(1);
          new DataView(header.buffer).setUint8(0, payloadLength);
        } else if (payloadLength < 65536) {
          header = new Uint8Array(3);
          const view = new DataView(header.buffer);
          view.setUint8(0, 126);
          view.setUint16(1, payloadLength);
        } else {
          header = new Uint8Array(9);
          const view = new DataView(header.buffer);
          view.setUint8(0, 127);
          view.setBigUint64(1, BigInt(payloadLength));
        }
        if (packet.data && typeof packet.data !== "string") {
          header[0] |= 128;
        }
        controller.enqueue(header);
        controller.enqueue(encodedPacket);
      });
    }
  });
}
let TEXT_DECODER;
function totalLength(chunks) {
  return chunks.reduce((acc, chunk) => acc + chunk.length, 0);
}
function concatChunks(chunks, size) {
  if (chunks[0].length === size) {
    return chunks.shift();
  }
  const buffer = new Uint8Array(size);
  let j = 0;
  for (let i = 0; i < size; i++) {
    buffer[i] = chunks[0][j++];
    if (j === chunks[0].length) {
      chunks.shift();
      j = 0;
    }
  }
  if (chunks.length && j < chunks[0].length) {
    chunks[0] = chunks[0].slice(j);
  }
  return buffer;
}
function createPacketDecoderStream(maxPayload, binaryType) {
  if (!TEXT_DECODER) {
    TEXT_DECODER = new TextDecoder();
  }
  const chunks = [];
  let state2 = 0;
  let expectedLength = -1;
  let isBinary2 = false;
  return new TransformStream({
    transform(chunk, controller) {
      chunks.push(chunk);
      while (true) {
        if (state2 === 0) {
          if (totalLength(chunks) < 1) {
            break;
          }
          const header = concatChunks(chunks, 1);
          isBinary2 = (header[0] & 128) === 128;
          expectedLength = header[0] & 127;
          if (expectedLength < 126) {
            state2 = 3;
          } else if (expectedLength === 126) {
            state2 = 1;
          } else {
            state2 = 2;
          }
        } else if (state2 === 1) {
          if (totalLength(chunks) < 2) {
            break;
          }
          const headerArray = concatChunks(chunks, 2);
          expectedLength = new DataView(headerArray.buffer, headerArray.byteOffset, headerArray.length).getUint16(0);
          state2 = 3;
        } else if (state2 === 2) {
          if (totalLength(chunks) < 8) {
            break;
          }
          const headerArray = concatChunks(chunks, 8);
          const view = new DataView(headerArray.buffer, headerArray.byteOffset, headerArray.length);
          const n = view.getUint32(0);
          if (n > Math.pow(2, 53 - 32) - 1) {
            controller.enqueue(ERROR_PACKET);
            break;
          }
          expectedLength = n * Math.pow(2, 32) + view.getUint32(4);
          state2 = 3;
        } else {
          if (totalLength(chunks) < expectedLength) {
            break;
          }
          const data = concatChunks(chunks, expectedLength);
          controller.enqueue(decodePacket(isBinary2 ? data : TEXT_DECODER.decode(data), binaryType));
          state2 = 0;
        }
        if (expectedLength === 0 || expectedLength > maxPayload) {
          controller.enqueue(ERROR_PACKET);
          break;
        }
      }
    }
  });
}
const protocol = 4;
function Emitter(obj) {
  if (obj) return mixin(obj);
}
function mixin(obj) {
  for (var key in Emitter.prototype) {
    obj[key] = Emitter.prototype[key];
  }
  return obj;
}
Emitter.prototype.on = Emitter.prototype.addEventListener = function(event, fn) {
  this._callbacks = this._callbacks || {};
  (this._callbacks["$" + event] = this._callbacks["$" + event] || []).push(fn);
  return this;
};
Emitter.prototype.once = function(event, fn) {
  function on2() {
    this.off(event, on2);
    fn.apply(this, arguments);
  }
  on2.fn = fn;
  this.on(event, on2);
  return this;
};
Emitter.prototype.off = Emitter.prototype.removeListener = Emitter.prototype.removeAllListeners = Emitter.prototype.removeEventListener = function(event, fn) {
  this._callbacks = this._callbacks || {};
  if (0 == arguments.length) {
    this._callbacks = {};
    return this;
  }
  var callbacks = this._callbacks["$" + event];
  if (!callbacks) return this;
  if (1 == arguments.length) {
    delete this._callbacks["$" + event];
    return this;
  }
  var cb;
  for (var i = 0; i < callbacks.length; i++) {
    cb = callbacks[i];
    if (cb === fn || cb.fn === fn) {
      callbacks.splice(i, 1);
      break;
    }
  }
  if (callbacks.length === 0) {
    delete this._callbacks["$" + event];
  }
  return this;
};
Emitter.prototype.emit = function(event) {
  this._callbacks = this._callbacks || {};
  var args = new Array(arguments.length - 1), callbacks = this._callbacks["$" + event];
  for (var i = 1; i < arguments.length; i++) {
    args[i - 1] = arguments[i];
  }
  if (callbacks) {
    callbacks = callbacks.slice(0);
    for (var i = 0, len = callbacks.length; i < len; ++i) {
      callbacks[i].apply(this, args);
    }
  }
  return this;
};
Emitter.prototype.emitReserved = Emitter.prototype.emit;
Emitter.prototype.listeners = function(event) {
  this._callbacks = this._callbacks || {};
  return this._callbacks["$" + event] || [];
};
Emitter.prototype.hasListeners = function(event) {
  return !!this.listeners(event).length;
};
const nextTick = (() => {
  const isPromiseAvailable = typeof Promise === "function" && typeof Promise.resolve === "function";
  if (isPromiseAvailable) {
    return (cb) => Promise.resolve().then(cb);
  } else {
    return (cb, setTimeoutFn) => setTimeoutFn(cb, 0);
  }
})();
const globalThisShim = (() => {
  if (typeof self !== "undefined") {
    return self;
  } else if (typeof window !== "undefined") {
    return window;
  } else {
    return Function("return this")();
  }
})();
const defaultBinaryType = "arraybuffer";
function createCookieJar() {
}
function pick(obj, ...attr) {
  return attr.reduce((acc, k) => {
    if (obj.hasOwnProperty(k)) {
      acc[k] = obj[k];
    }
    return acc;
  }, {});
}
const NATIVE_SET_TIMEOUT = globalThisShim.setTimeout;
const NATIVE_CLEAR_TIMEOUT = globalThisShim.clearTimeout;
function installTimerFunctions(obj, opts) {
  if (opts.useNativeTimers) {
    obj.setTimeoutFn = NATIVE_SET_TIMEOUT.bind(globalThisShim);
    obj.clearTimeoutFn = NATIVE_CLEAR_TIMEOUT.bind(globalThisShim);
  } else {
    obj.setTimeoutFn = globalThisShim.setTimeout.bind(globalThisShim);
    obj.clearTimeoutFn = globalThisShim.clearTimeout.bind(globalThisShim);
  }
}
const BASE64_OVERHEAD = 1.33;
function byteLength(obj) {
  if (typeof obj === "string") {
    return utf8Length(obj);
  }
  return Math.ceil((obj.byteLength || obj.size) * BASE64_OVERHEAD);
}
function utf8Length(str) {
  let c = 0, length = 0;
  for (let i = 0, l = str.length; i < l; i++) {
    c = str.charCodeAt(i);
    if (c < 128) {
      length += 1;
    } else if (c < 2048) {
      length += 2;
    } else if (c < 55296 || c >= 57344) {
      length += 3;
    } else {
      i++;
      length += 4;
    }
  }
  return length;
}
function randomString() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}
function encode(obj) {
  let str = "";
  for (let i in obj) {
    if (obj.hasOwnProperty(i)) {
      if (str.length)
        str += "&";
      str += encodeURIComponent(i) + "=" + encodeURIComponent(obj[i]);
    }
  }
  return str;
}
function decode(qs) {
  let qry = {};
  let pairs = qs.split("&");
  for (let i = 0, l = pairs.length; i < l; i++) {
    let pair = pairs[i].split("=");
    qry[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1]);
  }
  return qry;
}
class TransportError extends Error {
  constructor(reason, description, context) {
    super(reason);
    this.description = description;
    this.context = context;
    this.type = "TransportError";
  }
}
class Transport extends Emitter {
  /**
   * Transport abstract constructor.
   *
   * @param {Object} opts - options
   * @protected
   */
  constructor(opts) {
    super();
    this.writable = false;
    installTimerFunctions(this, opts);
    this.opts = opts;
    this.query = opts.query;
    this.socket = opts.socket;
    this.supportsBinary = !opts.forceBase64;
  }
  /**
   * Emits an error.
   *
   * @param {String} reason
   * @param description
   * @param context - the error context
   * @return {Transport} for chaining
   * @protected
   */
  onError(reason, description, context) {
    super.emitReserved("error", new TransportError(reason, description, context));
    return this;
  }
  /**
   * Opens the transport.
   */
  open() {
    this.readyState = "opening";
    this.doOpen();
    return this;
  }
  /**
   * Closes the transport.
   */
  close() {
    if (this.readyState === "opening" || this.readyState === "open") {
      this.doClose();
      this.onClose();
    }
    return this;
  }
  /**
   * Sends multiple packets.
   *
   * @param {Array} packets
   */
  send(packets) {
    if (this.readyState === "open") {
      this.write(packets);
    }
  }
  /**
   * Called upon open
   *
   * @protected
   */
  onOpen() {
    this.readyState = "open";
    this.writable = true;
    super.emitReserved("open");
  }
  /**
   * Called with data.
   *
   * @param {String} data
   * @protected
   */
  onData(data) {
    const packet = decodePacket(data, this.socket.binaryType);
    this.onPacket(packet);
  }
  /**
   * Called with a decoded packet.
   *
   * @protected
   */
  onPacket(packet) {
    super.emitReserved("packet", packet);
  }
  /**
   * Called upon close.
   *
   * @protected
   */
  onClose(details) {
    this.readyState = "closed";
    super.emitReserved("close", details);
  }
  /**
   * Pauses the transport, in order not to lose packets during an upgrade.
   *
   * @param onPause
   */
  pause(onPause) {
  }
  createUri(schema, query = {}) {
    return schema + "://" + this._hostname() + this._port() + this.opts.path + this._query(query);
  }
  _hostname() {
    const hostname = this.opts.hostname;
    return hostname.indexOf(":") === -1 ? hostname : "[" + hostname + "]";
  }
  _port() {
    if (this.opts.port && (this.opts.secure && Number(this.opts.port) !== 443 || !this.opts.secure && Number(this.opts.port) !== 80)) {
      return ":" + this.opts.port;
    } else {
      return "";
    }
  }
  _query(query) {
    const encodedQuery = encode(query);
    return encodedQuery.length ? "?" + encodedQuery : "";
  }
}
class Polling extends Transport {
  constructor() {
    super(...arguments);
    this._polling = false;
  }
  get name() {
    return "polling";
  }
  /**
   * Opens the socket (triggers polling). We write a PING message to determine
   * when the transport is open.
   *
   * @protected
   */
  doOpen() {
    this._poll();
  }
  /**
   * Pauses polling.
   *
   * @param {Function} onPause - callback upon buffers are flushed and transport is paused
   * @package
   */
  pause(onPause) {
    this.readyState = "pausing";
    const pause = () => {
      this.readyState = "paused";
      onPause();
    };
    if (this._polling || !this.writable) {
      let total = 0;
      if (this._polling) {
        total++;
        this.once("pollComplete", function() {
          --total || pause();
        });
      }
      if (!this.writable) {
        total++;
        this.once("drain", function() {
          --total || pause();
        });
      }
    } else {
      pause();
    }
  }
  /**
   * Starts polling cycle.
   *
   * @private
   */
  _poll() {
    this._polling = true;
    this.doPoll();
    this.emitReserved("poll");
  }
  /**
   * Overloads onData to detect payloads.
   *
   * @protected
   */
  onData(data) {
    const callback = (packet) => {
      if ("opening" === this.readyState && packet.type === "open") {
        this.onOpen();
      }
      if ("close" === packet.type) {
        this.onClose({ description: "transport closed by the server" });
        return false;
      }
      this.onPacket(packet);
    };
    decodePayload(data, this.socket.binaryType).forEach(callback);
    if ("closed" !== this.readyState) {
      this._polling = false;
      this.emitReserved("pollComplete");
      if ("open" === this.readyState) {
        this._poll();
      }
    }
  }
  /**
   * For polling, send a close packet.
   *
   * @protected
   */
  doClose() {
    const close = () => {
      this.write([{ type: "close" }]);
    };
    if ("open" === this.readyState) {
      close();
    } else {
      this.once("open", close);
    }
  }
  /**
   * Writes a packets payload.
   *
   * @param {Array} packets - data packets
   * @protected
   */
  write(packets) {
    this.writable = false;
    encodePayload(packets, (data) => {
      this.doWrite(data, () => {
        this.writable = true;
        this.emitReserved("drain");
      });
    });
  }
  /**
   * Generates uri for connection.
   *
   * @private
   */
  uri() {
    const schema = this.opts.secure ? "https" : "http";
    const query = this.query || {};
    if (false !== this.opts.timestampRequests) {
      query[this.opts.timestampParam] = randomString();
    }
    if (!this.supportsBinary && !query.sid) {
      query.b64 = 1;
    }
    return this.createUri(schema, query);
  }
}
let value = false;
try {
  value = typeof XMLHttpRequest !== "undefined" && "withCredentials" in new XMLHttpRequest();
} catch (err) {
}
const hasCORS = value;
function empty() {
}
class BaseXHR extends Polling {
  /**
   * XHR Polling constructor.
   *
   * @param {Object} opts
   * @package
   */
  constructor(opts) {
    super(opts);
    if (typeof location !== "undefined") {
      const isSSL = "https:" === location.protocol;
      let port = location.port;
      if (!port) {
        port = isSSL ? "443" : "80";
      }
      this.xd = typeof location !== "undefined" && opts.hostname !== location.hostname || port !== opts.port;
    }
  }
  /**
   * Sends data.
   *
   * @param {String} data - data to send.
   * @param {Function} fn - called upon flush.
   * @private
   */
  doWrite(data, fn) {
    const req = this.request({
      method: "POST",
      data
    });
    req.on("success", fn);
    req.on("error", (xhrStatus, context) => {
      this.onError("xhr post error", xhrStatus, context);
    });
  }
  /**
   * Starts a poll cycle.
   *
   * @private
   */
  doPoll() {
    const req = this.request();
    req.on("data", this.onData.bind(this));
    req.on("error", (xhrStatus, context) => {
      this.onError("xhr poll error", xhrStatus, context);
    });
    this.pollXhr = req;
  }
}
class Request extends Emitter {
  /**
   * Request constructor
   *
   * @param {Object} options
   * @package
   */
  constructor(createRequest, uri, opts) {
    super();
    this.createRequest = createRequest;
    installTimerFunctions(this, opts);
    this._opts = opts;
    this._method = opts.method || "GET";
    this._uri = uri;
    this._data = void 0 !== opts.data ? opts.data : null;
    this._create();
  }
  /**
   * Creates the XHR object and sends the request.
   *
   * @private
   */
  _create() {
    var _a;
    const opts = pick(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
    opts.xdomain = !!this._opts.xd;
    const xhr = this._xhr = this.createRequest(opts);
    try {
      xhr.open(this._method, this._uri, true);
      try {
        if (this._opts.extraHeaders) {
          xhr.setDisableHeaderCheck && xhr.setDisableHeaderCheck(true);
          for (let i in this._opts.extraHeaders) {
            if (this._opts.extraHeaders.hasOwnProperty(i)) {
              xhr.setRequestHeader(i, this._opts.extraHeaders[i]);
            }
          }
        }
      } catch (e) {
      }
      if ("POST" === this._method) {
        try {
          xhr.setRequestHeader("Content-type", "text/plain;charset=UTF-8");
        } catch (e) {
        }
      }
      try {
        xhr.setRequestHeader("Accept", "*/*");
      } catch (e) {
      }
      (_a = this._opts.cookieJar) === null || _a === void 0 ? void 0 : _a.addCookies(xhr);
      if ("withCredentials" in xhr) {
        xhr.withCredentials = this._opts.withCredentials;
      }
      if (this._opts.requestTimeout) {
        xhr.timeout = this._opts.requestTimeout;
      }
      xhr.onreadystatechange = () => {
        var _a2;
        if (xhr.readyState === 3) {
          (_a2 = this._opts.cookieJar) === null || _a2 === void 0 ? void 0 : _a2.parseCookies(
            // @ts-ignore
            xhr.getResponseHeader("set-cookie")
          );
        }
        if (4 !== xhr.readyState)
          return;
        if (200 === xhr.status || 1223 === xhr.status) {
          this._onLoad();
        } else {
          this.setTimeoutFn(() => {
            this._onError(typeof xhr.status === "number" ? xhr.status : 0);
          }, 0);
        }
      };
      xhr.send(this._data);
    } catch (e) {
      this.setTimeoutFn(() => {
        this._onError(e);
      }, 0);
      return;
    }
    if (typeof document !== "undefined") {
      this._index = Request.requestsCount++;
      Request.requests[this._index] = this;
    }
  }
  /**
   * Called upon error.
   *
   * @private
   */
  _onError(err) {
    this.emitReserved("error", err, this._xhr);
    this._cleanup(true);
  }
  /**
   * Cleans up house.
   *
   * @private
   */
  _cleanup(fromError) {
    if ("undefined" === typeof this._xhr || null === this._xhr) {
      return;
    }
    this._xhr.onreadystatechange = empty;
    if (fromError) {
      try {
        this._xhr.abort();
      } catch (e) {
      }
    }
    if (typeof document !== "undefined") {
      delete Request.requests[this._index];
    }
    this._xhr = null;
  }
  /**
   * Called upon load.
   *
   * @private
   */
  _onLoad() {
    const data = this._xhr.responseText;
    if (data !== null) {
      this.emitReserved("data", data);
      this.emitReserved("success");
      this._cleanup();
    }
  }
  /**
   * Aborts the request.
   *
   * @package
   */
  abort() {
    this._cleanup();
  }
}
Request.requestsCount = 0;
Request.requests = {};
if (typeof document !== "undefined") {
  if (typeof attachEvent === "function") {
    attachEvent("onunload", unloadHandler);
  } else if (typeof addEventListener === "function") {
    const terminationEvent = "onpagehide" in globalThisShim ? "pagehide" : "unload";
    addEventListener(terminationEvent, unloadHandler, false);
  }
}
function unloadHandler() {
  for (let i in Request.requests) {
    if (Request.requests.hasOwnProperty(i)) {
      Request.requests[i].abort();
    }
  }
}
const hasXHR2 = (function() {
  const xhr = newRequest({
    xdomain: false
  });
  return xhr && xhr.responseType !== null;
})();
class XHR extends BaseXHR {
  constructor(opts) {
    super(opts);
    const forceBase64 = opts && opts.forceBase64;
    this.supportsBinary = hasXHR2 && !forceBase64;
  }
  request(opts = {}) {
    Object.assign(opts, { xd: this.xd }, this.opts);
    return new Request(newRequest, this.uri(), opts);
  }
}
function newRequest(opts) {
  const xdomain = opts.xdomain;
  try {
    if ("undefined" !== typeof XMLHttpRequest && (!xdomain || hasCORS)) {
      return new XMLHttpRequest();
    }
  } catch (e) {
  }
  if (!xdomain) {
    try {
      return new globalThisShim[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch (e) {
    }
  }
}
const isReactNative = typeof navigator !== "undefined" && typeof navigator.product === "string" && navigator.product.toLowerCase() === "reactnative";
class BaseWS extends Transport {
  get name() {
    return "websocket";
  }
  doOpen() {
    const uri = this.uri();
    const protocols = this.opts.protocols;
    const opts = isReactNative ? {} : pick(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
    if (this.opts.extraHeaders) {
      opts.headers = this.opts.extraHeaders;
    }
    try {
      this.ws = this.createSocket(uri, protocols, opts);
    } catch (err) {
      return this.emitReserved("error", err);
    }
    this.ws.binaryType = this.socket.binaryType;
    this.addEventListeners();
  }
  /**
   * Adds event listeners to the socket
   *
   * @private
   */
  addEventListeners() {
    this.ws.onopen = () => {
      if (this.opts.autoUnref) {
        this.ws._socket.unref();
      }
      this.onOpen();
    };
    this.ws.onclose = (closeEvent) => this.onClose({
      description: "websocket connection closed",
      context: closeEvent
    });
    this.ws.onmessage = (ev) => this.onData(ev.data);
    this.ws.onerror = (e) => this.onError("websocket error", e);
  }
  write(packets) {
    this.writable = false;
    for (let i = 0; i < packets.length; i++) {
      const packet = packets[i];
      const lastPacket = i === packets.length - 1;
      encodePacket(packet, this.supportsBinary, (data) => {
        try {
          this.doWrite(packet, data);
        } catch (e) {
        }
        if (lastPacket) {
          nextTick(() => {
            this.writable = true;
            this.emitReserved("drain");
          }, this.setTimeoutFn);
        }
      });
    }
  }
  doClose() {
    if (typeof this.ws !== "undefined") {
      this.ws.onerror = () => {
      };
      this.ws.close();
      this.ws = null;
    }
  }
  /**
   * Generates uri for connection.
   *
   * @private
   */
  uri() {
    const schema = this.opts.secure ? "wss" : "ws";
    const query = this.query || {};
    if (this.opts.timestampRequests) {
      query[this.opts.timestampParam] = randomString();
    }
    if (!this.supportsBinary) {
      query.b64 = 1;
    }
    return this.createUri(schema, query);
  }
}
const WebSocketCtor = globalThisShim.WebSocket || globalThisShim.MozWebSocket;
class WS extends BaseWS {
  createSocket(uri, protocols, opts) {
    return !isReactNative ? protocols ? new WebSocketCtor(uri, protocols) : new WebSocketCtor(uri) : new WebSocketCtor(uri, protocols, opts);
  }
  doWrite(_packet, data) {
    this.ws.send(data);
  }
}
class WT extends Transport {
  get name() {
    return "webtransport";
  }
  doOpen() {
    try {
      this._transport = new WebTransport(this.createUri("https"), this.opts.transportOptions[this.name]);
    } catch (err) {
      return this.emitReserved("error", err);
    }
    this._transport.closed.then(() => {
      this.onClose();
    }).catch((err) => {
      this.onError("webtransport error", err);
    });
    this._transport.ready.then(() => {
      this._transport.createBidirectionalStream().then((stream) => {
        const decoderStream = createPacketDecoderStream(Number.MAX_SAFE_INTEGER, this.socket.binaryType);
        const reader = stream.readable.pipeThrough(decoderStream).getReader();
        const encoderStream = createPacketEncoderStream();
        encoderStream.readable.pipeTo(stream.writable);
        this._writer = encoderStream.writable.getWriter();
        const read = () => {
          reader.read().then(({ done, value: value2 }) => {
            if (done) {
              return;
            }
            this.onPacket(value2);
            read();
          }).catch((err) => {
          });
        };
        read();
        const packet = { type: "open" };
        if (this.query.sid) {
          packet.data = `{"sid":"${this.query.sid}"}`;
        }
        this._writer.write(packet).then(() => this.onOpen());
      });
    });
  }
  write(packets) {
    this.writable = false;
    for (let i = 0; i < packets.length; i++) {
      const packet = packets[i];
      const lastPacket = i === packets.length - 1;
      this._writer.write(packet).then(() => {
        if (lastPacket) {
          nextTick(() => {
            this.writable = true;
            this.emitReserved("drain");
          }, this.setTimeoutFn);
        }
      });
    }
  }
  doClose() {
    var _a;
    (_a = this._transport) === null || _a === void 0 ? void 0 : _a.close();
  }
}
const transports = {
  websocket: WS,
  webtransport: WT,
  polling: XHR
};
const re = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/;
const parts = [
  "source",
  "protocol",
  "authority",
  "userInfo",
  "user",
  "password",
  "host",
  "port",
  "relative",
  "path",
  "directory",
  "file",
  "query",
  "anchor"
];
function parse(str) {
  if (str.length > 8e3) {
    throw "URI too long";
  }
  const src = str, b = str.indexOf("["), e = str.indexOf("]");
  if (b != -1 && e != -1) {
    str = str.substring(0, b) + str.substring(b, e).replace(/:/g, ";") + str.substring(e, str.length);
  }
  let m = re.exec(str || ""), uri = {}, i = 14;
  while (i--) {
    uri[parts[i]] = m[i] || "";
  }
  if (b != -1 && e != -1) {
    uri.source = src;
    uri.host = uri.host.substring(1, uri.host.length - 1).replace(/;/g, ":");
    uri.authority = uri.authority.replace("[", "").replace("]", "").replace(/;/g, ":");
    uri.ipv6uri = true;
  }
  uri.pathNames = pathNames(uri, uri["path"]);
  uri.queryKey = queryKey(uri, uri["query"]);
  return uri;
}
function pathNames(obj, path) {
  const regx = /\/{2,9}/g, names = path.replace(regx, "/").split("/");
  if (path.slice(0, 1) == "/" || path.length === 0) {
    names.splice(0, 1);
  }
  if (path.slice(-1) == "/") {
    names.splice(names.length - 1, 1);
  }
  return names;
}
function queryKey(uri, query) {
  const data = {};
  query.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function($0, $1, $2) {
    if ($1) {
      data[$1] = $2;
    }
  });
  return data;
}
const withEventListeners = typeof addEventListener === "function" && typeof removeEventListener === "function";
const OFFLINE_EVENT_LISTENERS = [];
if (withEventListeners) {
  addEventListener("offline", () => {
    OFFLINE_EVENT_LISTENERS.forEach((listener) => listener());
  }, false);
}
class SocketWithoutUpgrade extends Emitter {
  /**
   * Socket constructor.
   *
   * @param {String|Object} uri - uri or options
   * @param {Object} opts - options
   */
  constructor(uri, opts) {
    super();
    this.binaryType = defaultBinaryType;
    this.writeBuffer = [];
    this._prevBufferLen = 0;
    this._pingInterval = -1;
    this._pingTimeout = -1;
    this._maxPayload = -1;
    this._pingTimeoutTime = Infinity;
    if (uri && "object" === typeof uri) {
      opts = uri;
      uri = null;
    }
    if (uri) {
      const parsedUri = parse(uri);
      opts.hostname = parsedUri.host;
      opts.secure = parsedUri.protocol === "https" || parsedUri.protocol === "wss";
      opts.port = parsedUri.port;
      if (parsedUri.query)
        opts.query = parsedUri.query;
    } else if (opts.host) {
      opts.hostname = parse(opts.host).host;
    }
    installTimerFunctions(this, opts);
    this.secure = null != opts.secure ? opts.secure : typeof location !== "undefined" && "https:" === location.protocol;
    if (opts.hostname && !opts.port) {
      opts.port = this.secure ? "443" : "80";
    }
    this.hostname = opts.hostname || (typeof location !== "undefined" ? location.hostname : "localhost");
    this.port = opts.port || (typeof location !== "undefined" && location.port ? location.port : this.secure ? "443" : "80");
    this.transports = [];
    this._transportsByName = {};
    opts.transports.forEach((t) => {
      const transportName = t.prototype.name;
      this.transports.push(transportName);
      this._transportsByName[transportName] = t;
    });
    this.opts = Object.assign({
      path: "/engine.io",
      agent: false,
      withCredentials: false,
      upgrade: true,
      timestampParam: "t",
      rememberUpgrade: false,
      addTrailingSlash: true,
      rejectUnauthorized: true,
      perMessageDeflate: {
        threshold: 1024
      },
      transportOptions: {},
      closeOnBeforeunload: false
    }, opts);
    this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : "");
    if (typeof this.opts.query === "string") {
      this.opts.query = decode(this.opts.query);
    }
    if (withEventListeners) {
      if (this.opts.closeOnBeforeunload) {
        this._beforeunloadEventListener = () => {
          if (this.transport) {
            this.transport.removeAllListeners();
            this.transport.close();
          }
        };
        addEventListener("beforeunload", this._beforeunloadEventListener, false);
      }
      if (this.hostname !== "localhost") {
        this._offlineEventListener = () => {
          this._onClose("transport close", {
            description: "network connection lost"
          });
        };
        OFFLINE_EVENT_LISTENERS.push(this._offlineEventListener);
      }
    }
    if (this.opts.withCredentials) {
      this._cookieJar = createCookieJar();
    }
    this._open();
  }
  /**
   * Creates transport of the given type.
   *
   * @param {String} name - transport name
   * @return {Transport}
   * @private
   */
  createTransport(name) {
    const query = Object.assign({}, this.opts.query);
    query.EIO = protocol;
    query.transport = name;
    if (this.id)
      query.sid = this.id;
    const opts = Object.assign({}, this.opts, {
      query,
      socket: this,
      hostname: this.hostname,
      secure: this.secure,
      port: this.port
    }, this.opts.transportOptions[name]);
    return new this._transportsByName[name](opts);
  }
  /**
   * Initializes transport to use and starts probe.
   *
   * @private
   */
  _open() {
    if (this.transports.length === 0) {
      this.setTimeoutFn(() => {
        this.emitReserved("error", "No transports available");
      }, 0);
      return;
    }
    const transportName = this.opts.rememberUpgrade && SocketWithoutUpgrade.priorWebsocketSuccess && this.transports.indexOf("websocket") !== -1 ? "websocket" : this.transports[0];
    this.readyState = "opening";
    const transport = this.createTransport(transportName);
    transport.open();
    this.setTransport(transport);
  }
  /**
   * Sets the current transport. Disables the existing one (if any).
   *
   * @private
   */
  setTransport(transport) {
    if (this.transport) {
      this.transport.removeAllListeners();
    }
    this.transport = transport;
    transport.on("drain", this._onDrain.bind(this)).on("packet", this._onPacket.bind(this)).on("error", this._onError.bind(this)).on("close", (reason) => this._onClose("transport close", reason));
  }
  /**
   * Called when connection is deemed open.
   *
   * @private
   */
  onOpen() {
    this.readyState = "open";
    SocketWithoutUpgrade.priorWebsocketSuccess = "websocket" === this.transport.name;
    this.emitReserved("open");
    this.flush();
  }
  /**
   * Handles a packet.
   *
   * @private
   */
  _onPacket(packet) {
    if ("opening" === this.readyState || "open" === this.readyState || "closing" === this.readyState) {
      this.emitReserved("packet", packet);
      this.emitReserved("heartbeat");
      switch (packet.type) {
        case "open":
          this.onHandshake(JSON.parse(packet.data));
          break;
        case "ping":
          this._sendPacket("pong");
          this.emitReserved("ping");
          this.emitReserved("pong");
          this._resetPingTimeout();
          break;
        case "error":
          const err = new Error("server error");
          err.code = packet.data;
          this._onError(err);
          break;
        case "message":
          this.emitReserved("data", packet.data);
          this.emitReserved("message", packet.data);
          break;
      }
    }
  }
  /**
   * Called upon handshake completion.
   *
   * @param {Object} data - handshake obj
   * @private
   */
  onHandshake(data) {
    this.emitReserved("handshake", data);
    this.id = data.sid;
    this.transport.query.sid = data.sid;
    this._pingInterval = data.pingInterval;
    this._pingTimeout = data.pingTimeout;
    this._maxPayload = data.maxPayload;
    this.onOpen();
    if ("closed" === this.readyState)
      return;
    this._resetPingTimeout();
  }
  /**
   * Sets and resets ping timeout timer based on server pings.
   *
   * @private
   */
  _resetPingTimeout() {
    this.clearTimeoutFn(this._pingTimeoutTimer);
    const delay = this._pingInterval + this._pingTimeout;
    this._pingTimeoutTime = Date.now() + delay;
    this._pingTimeoutTimer = this.setTimeoutFn(() => {
      this._onClose("ping timeout");
    }, delay);
    if (this.opts.autoUnref) {
      this._pingTimeoutTimer.unref();
    }
  }
  /**
   * Called on `drain` event
   *
   * @private
   */
  _onDrain() {
    this.writeBuffer.splice(0, this._prevBufferLen);
    this._prevBufferLen = 0;
    if (0 === this.writeBuffer.length) {
      this.emitReserved("drain");
    } else {
      this.flush();
    }
  }
  /**
   * Flush write buffers.
   *
   * @private
   */
  flush() {
    if ("closed" !== this.readyState && this.transport.writable && !this.upgrading && this.writeBuffer.length) {
      const packets = this._getWritablePackets();
      this.transport.send(packets);
      this._prevBufferLen = packets.length;
      this.emitReserved("flush");
    }
  }
  /**
   * Ensure the encoded size of the writeBuffer is below the maxPayload value sent by the server (only for HTTP
   * long-polling)
   *
   * @private
   */
  _getWritablePackets() {
    const shouldCheckPayloadSize = this._maxPayload && this.transport.name === "polling" && this.writeBuffer.length > 1;
    if (!shouldCheckPayloadSize) {
      return this.writeBuffer;
    }
    let payloadSize = 1;
    for (let i = 0; i < this.writeBuffer.length; i++) {
      const data = this.writeBuffer[i].data;
      if (data) {
        payloadSize += byteLength(data);
      }
      if (i > 0 && payloadSize > this._maxPayload) {
        return this.writeBuffer.slice(0, i);
      }
      payloadSize += 2;
    }
    return this.writeBuffer;
  }
  /**
   * Checks whether the heartbeat timer has expired but the socket has not yet been notified.
   *
   * Note: this method is private for now because it does not really fit the WebSocket API, but if we put it in the
   * `write()` method then the message would not be buffered by the Socket.IO client.
   *
   * @return {boolean}
   * @private
   */
  /* private */
  _hasPingExpired() {
    if (!this._pingTimeoutTime)
      return true;
    const hasExpired = Date.now() > this._pingTimeoutTime;
    if (hasExpired) {
      this._pingTimeoutTime = 0;
      nextTick(() => {
        this._onClose("ping timeout");
      }, this.setTimeoutFn);
    }
    return hasExpired;
  }
  /**
   * Sends a message.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  write(msg, options, fn) {
    this._sendPacket("message", msg, options, fn);
    return this;
  }
  /**
   * Sends a message. Alias of {@link Socket#write}.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  send(msg, options, fn) {
    this._sendPacket("message", msg, options, fn);
    return this;
  }
  /**
   * Sends a packet.
   *
   * @param {String} type - packet type.
   * @param {String} data.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @private
   */
  _sendPacket(type, data, options, fn) {
    if ("function" === typeof data) {
      fn = data;
      data = void 0;
    }
    if ("function" === typeof options) {
      fn = options;
      options = null;
    }
    if ("closing" === this.readyState || "closed" === this.readyState) {
      return;
    }
    options = options || {};
    options.compress = false !== options.compress;
    const packet = {
      type,
      data,
      options
    };
    this.emitReserved("packetCreate", packet);
    this.writeBuffer.push(packet);
    if (fn)
      this.once("flush", fn);
    this.flush();
  }
  /**
   * Closes the connection.
   */
  close() {
    const close = () => {
      this._onClose("forced close");
      this.transport.close();
    };
    const cleanupAndClose = () => {
      this.off("upgrade", cleanupAndClose);
      this.off("upgradeError", cleanupAndClose);
      close();
    };
    const waitForUpgrade = () => {
      this.once("upgrade", cleanupAndClose);
      this.once("upgradeError", cleanupAndClose);
    };
    if ("opening" === this.readyState || "open" === this.readyState) {
      this.readyState = "closing";
      if (this.writeBuffer.length) {
        this.once("drain", () => {
          if (this.upgrading) {
            waitForUpgrade();
          } else {
            close();
          }
        });
      } else if (this.upgrading) {
        waitForUpgrade();
      } else {
        close();
      }
    }
    return this;
  }
  /**
   * Called upon transport error
   *
   * @private
   */
  _onError(err) {
    SocketWithoutUpgrade.priorWebsocketSuccess = false;
    if (this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === "opening") {
      this.transports.shift();
      return this._open();
    }
    this.emitReserved("error", err);
    this._onClose("transport error", err);
  }
  /**
   * Called upon transport close.
   *
   * @private
   */
  _onClose(reason, description) {
    if ("opening" === this.readyState || "open" === this.readyState || "closing" === this.readyState) {
      this.clearTimeoutFn(this._pingTimeoutTimer);
      this.transport.removeAllListeners("close");
      this.transport.close();
      this.transport.removeAllListeners();
      if (withEventListeners) {
        if (this._beforeunloadEventListener) {
          removeEventListener("beforeunload", this._beforeunloadEventListener, false);
        }
        if (this._offlineEventListener) {
          const i = OFFLINE_EVENT_LISTENERS.indexOf(this._offlineEventListener);
          if (i !== -1) {
            OFFLINE_EVENT_LISTENERS.splice(i, 1);
          }
        }
      }
      this.readyState = "closed";
      this.id = null;
      this.emitReserved("close", reason, description);
      this.writeBuffer = [];
      this._prevBufferLen = 0;
    }
  }
}
SocketWithoutUpgrade.protocol = protocol;
class SocketWithUpgrade extends SocketWithoutUpgrade {
  constructor() {
    super(...arguments);
    this._upgrades = [];
  }
  onOpen() {
    super.onOpen();
    if ("open" === this.readyState && this.opts.upgrade) {
      for (let i = 0; i < this._upgrades.length; i++) {
        this._probe(this._upgrades[i]);
      }
    }
  }
  /**
   * Probes a transport.
   *
   * @param {String} name - transport name
   * @private
   */
  _probe(name) {
    let transport = this.createTransport(name);
    let failed = false;
    SocketWithoutUpgrade.priorWebsocketSuccess = false;
    const onTransportOpen = () => {
      if (failed)
        return;
      transport.send([{ type: "ping", data: "probe" }]);
      transport.once("packet", (msg) => {
        if (failed)
          return;
        if ("pong" === msg.type && "probe" === msg.data) {
          this.upgrading = true;
          this.emitReserved("upgrading", transport);
          if (!transport)
            return;
          SocketWithoutUpgrade.priorWebsocketSuccess = "websocket" === transport.name;
          this.transport.pause(() => {
            if (failed)
              return;
            if ("closed" === this.readyState)
              return;
            cleanup();
            this.setTransport(transport);
            transport.send([{ type: "upgrade" }]);
            this.emitReserved("upgrade", transport);
            transport = null;
            this.upgrading = false;
            this.flush();
          });
        } else {
          const err = new Error("probe error");
          err.transport = transport.name;
          this.emitReserved("upgradeError", err);
        }
      });
    };
    function freezeTransport() {
      if (failed)
        return;
      failed = true;
      cleanup();
      transport.close();
      transport = null;
    }
    const onerror = (err) => {
      const error = new Error("probe error: " + err);
      error.transport = transport.name;
      freezeTransport();
      this.emitReserved("upgradeError", error);
    };
    function onTransportClose() {
      onerror("transport closed");
    }
    function onclose() {
      onerror("socket closed");
    }
    function onupgrade(to) {
      if (transport && to.name !== transport.name) {
        freezeTransport();
      }
    }
    const cleanup = () => {
      transport.removeListener("open", onTransportOpen);
      transport.removeListener("error", onerror);
      transport.removeListener("close", onTransportClose);
      this.off("close", onclose);
      this.off("upgrading", onupgrade);
    };
    transport.once("open", onTransportOpen);
    transport.once("error", onerror);
    transport.once("close", onTransportClose);
    this.once("close", onclose);
    this.once("upgrading", onupgrade);
    if (this._upgrades.indexOf("webtransport") !== -1 && name !== "webtransport") {
      this.setTimeoutFn(() => {
        if (!failed) {
          transport.open();
        }
      }, 200);
    } else {
      transport.open();
    }
  }
  onHandshake(data) {
    this._upgrades = this._filterUpgrades(data.upgrades);
    super.onHandshake(data);
  }
  /**
   * Filters upgrades, returning only those matching client transports.
   *
   * @param {Array} upgrades - server upgrades
   * @private
   */
  _filterUpgrades(upgrades) {
    const filteredUpgrades = [];
    for (let i = 0; i < upgrades.length; i++) {
      if (~this.transports.indexOf(upgrades[i]))
        filteredUpgrades.push(upgrades[i]);
    }
    return filteredUpgrades;
  }
}
let Socket$1 = class Socket extends SocketWithUpgrade {
  constructor(uri, opts = {}) {
    const isOptionsOnly = typeof uri === "object";
    const o = isOptionsOnly ? { ...uri } : { ...opts };
    if (!o.transports || o.transports && typeof o.transports[0] === "string") {
      o.transports = (o.transports || ["polling", "websocket", "webtransport"]).map((transportName) => transports[transportName]).filter((t) => !!t);
    }
    super(isOptionsOnly ? o : uri, o);
  }
};
function url(uri, path = "", loc) {
  let obj = uri;
  loc = loc || typeof location !== "undefined" && location;
  if (null == uri)
    uri = loc.protocol + "//" + loc.host;
  if (typeof uri === "string") {
    if ("/" === uri.charAt(0)) {
      if ("/" === uri.charAt(1)) {
        uri = loc.protocol + uri;
      } else {
        uri = loc.host + uri;
      }
    }
    if (!/^(https?|wss?):\/\//.test(uri)) {
      if ("undefined" !== typeof loc) {
        uri = loc.protocol + "//" + uri;
      } else {
        uri = "https://" + uri;
      }
    }
    obj = parse(uri);
  }
  if (!obj.port) {
    if (/^(http|ws)$/.test(obj.protocol)) {
      obj.port = "80";
    } else if (/^(http|ws)s$/.test(obj.protocol)) {
      obj.port = "443";
    }
  }
  obj.path = obj.path || "/";
  const ipv6 = obj.host.indexOf(":") !== -1;
  const host = ipv6 ? "[" + obj.host + "]" : obj.host;
  obj.id = obj.protocol + "://" + host + ":" + obj.port + path;
  obj.href = obj.protocol + "://" + host + (loc && loc.port === obj.port ? "" : ":" + obj.port);
  return obj;
}
const withNativeArrayBuffer = typeof ArrayBuffer === "function";
const isView = (obj) => {
  return typeof ArrayBuffer.isView === "function" ? ArrayBuffer.isView(obj) : obj.buffer instanceof ArrayBuffer;
};
const toString = Object.prototype.toString;
const withNativeBlob = typeof Blob === "function" || typeof Blob !== "undefined" && toString.call(Blob) === "[object BlobConstructor]";
const withNativeFile = typeof File === "function" || typeof File !== "undefined" && toString.call(File) === "[object FileConstructor]";
function isBinary(obj) {
  return withNativeArrayBuffer && (obj instanceof ArrayBuffer || isView(obj)) || withNativeBlob && obj instanceof Blob || withNativeFile && obj instanceof File;
}
function hasBinary(obj, toJSON) {
  if (!obj || typeof obj !== "object") {
    return false;
  }
  if (Array.isArray(obj)) {
    for (let i = 0, l = obj.length; i < l; i++) {
      if (hasBinary(obj[i])) {
        return true;
      }
    }
    return false;
  }
  if (isBinary(obj)) {
    return true;
  }
  if (obj.toJSON && typeof obj.toJSON === "function" && arguments.length === 1) {
    return hasBinary(obj.toJSON(), true);
  }
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key) && hasBinary(obj[key])) {
      return true;
    }
  }
  return false;
}
function deconstructPacket(packet) {
  const buffers = [];
  const packetData = packet.data;
  const pack = packet;
  pack.data = _deconstructPacket(packetData, buffers);
  pack.attachments = buffers.length;
  return { packet: pack, buffers };
}
function _deconstructPacket(data, buffers, toJSON) {
  if (!data)
    return data;
  if (isBinary(data)) {
    const placeholder = { _placeholder: true, num: buffers.length };
    buffers.push(data);
    return placeholder;
  } else if (Array.isArray(data)) {
    const newData = new Array(data.length);
    for (let i = 0; i < data.length; i++) {
      newData[i] = _deconstructPacket(data[i], buffers);
    }
    return newData;
  } else if (typeof data === "object" && !(data instanceof Date)) {
    if (data.toJSON && typeof data.toJSON === "function" && !toJSON) {
      return _deconstructPacket(data.toJSON(), buffers, true);
    }
    const newData = {};
    for (const key in data) {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        newData[key] = _deconstructPacket(data[key], buffers);
      }
    }
    return newData;
  }
  return data;
}
function reconstructPacket(packet, buffers) {
  packet.data = _reconstructPacket(packet.data, buffers);
  delete packet.attachments;
  return packet;
}
function _reconstructPacket(data, buffers) {
  if (!data)
    return data;
  if (data && data._placeholder === true) {
    const isIndexValid = typeof data.num === "number" && data.num >= 0 && data.num < buffers.length;
    if (isIndexValid) {
      return buffers[data.num];
    } else {
      throw new Error("illegal attachments");
    }
  } else if (Array.isArray(data)) {
    for (let i = 0; i < data.length; i++) {
      data[i] = _reconstructPacket(data[i], buffers);
    }
  } else if (typeof data === "object") {
    for (const key in data) {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        data[key] = _reconstructPacket(data[key], buffers);
      }
    }
  }
  return data;
}
const RESERVED_EVENTS$1 = [
  "connect",
  // used on the client side
  "connect_error",
  // used on the client side
  "disconnect",
  // used on both sides
  "disconnecting",
  // used on the server side
  "newListener",
  // used by the Node.js EventEmitter
  "removeListener"
  // used by the Node.js EventEmitter
];
var PacketType;
(function(PacketType2) {
  PacketType2[PacketType2["CONNECT"] = 0] = "CONNECT";
  PacketType2[PacketType2["DISCONNECT"] = 1] = "DISCONNECT";
  PacketType2[PacketType2["EVENT"] = 2] = "EVENT";
  PacketType2[PacketType2["ACK"] = 3] = "ACK";
  PacketType2[PacketType2["CONNECT_ERROR"] = 4] = "CONNECT_ERROR";
  PacketType2[PacketType2["BINARY_EVENT"] = 5] = "BINARY_EVENT";
  PacketType2[PacketType2["BINARY_ACK"] = 6] = "BINARY_ACK";
})(PacketType || (PacketType = {}));
class Encoder {
  /**
   * Encoder constructor
   *
   * @param {function} replacer - custom replacer to pass down to JSON.parse
   */
  constructor(replacer) {
    this.replacer = replacer;
  }
  /**
   * Encode a packet as a single string if non-binary, or as a
   * buffer sequence, depending on packet type.
   *
   * @param {Object} obj - packet object
   */
  encode(obj) {
    if (obj.type === PacketType.EVENT || obj.type === PacketType.ACK) {
      if (hasBinary(obj)) {
        return this.encodeAsBinary({
          type: obj.type === PacketType.EVENT ? PacketType.BINARY_EVENT : PacketType.BINARY_ACK,
          nsp: obj.nsp,
          data: obj.data,
          id: obj.id
        });
      }
    }
    return [this.encodeAsString(obj)];
  }
  /**
   * Encode packet as string.
   */
  encodeAsString(obj) {
    let str = "" + obj.type;
    if (obj.type === PacketType.BINARY_EVENT || obj.type === PacketType.BINARY_ACK) {
      str += obj.attachments + "-";
    }
    if (obj.nsp && "/" !== obj.nsp) {
      str += obj.nsp + ",";
    }
    if (null != obj.id) {
      str += obj.id;
    }
    if (null != obj.data) {
      str += JSON.stringify(obj.data, this.replacer);
    }
    return str;
  }
  /**
   * Encode packet as 'buffer sequence' by removing blobs, and
   * deconstructing packet into object with placeholders and
   * a list of buffers.
   */
  encodeAsBinary(obj) {
    const deconstruction = deconstructPacket(obj);
    const pack = this.encodeAsString(deconstruction.packet);
    const buffers = deconstruction.buffers;
    buffers.unshift(pack);
    return buffers;
  }
}
class Decoder extends Emitter {
  /**
   * Decoder constructor
   */
  constructor(opts) {
    super();
    this.opts = Object.assign({
      reviver: void 0,
      maxAttachments: 10
    }, typeof opts === "function" ? { reviver: opts } : opts);
  }
  /**
   * Decodes an encoded packet string into packet JSON.
   *
   * @param {String} obj - encoded packet
   */
  add(obj) {
    let packet;
    if (typeof obj === "string") {
      if (this.reconstructor) {
        throw new Error("got plaintext data when reconstructing a packet");
      }
      packet = this.decodeString(obj);
      const isBinaryEvent = packet.type === PacketType.BINARY_EVENT;
      if (isBinaryEvent || packet.type === PacketType.BINARY_ACK) {
        packet.type = isBinaryEvent ? PacketType.EVENT : PacketType.ACK;
        this.reconstructor = new BinaryReconstructor(packet);
      } else {
        super.emitReserved("decoded", packet);
      }
    } else if (isBinary(obj) || obj.base64) {
      if (!this.reconstructor) {
        throw new Error("got binary data when not reconstructing a packet");
      } else {
        packet = this.reconstructor.takeBinaryData(obj);
        if (packet) {
          this.reconstructor = null;
          super.emitReserved("decoded", packet);
        }
      }
    } else {
      throw new Error("Unknown type: " + obj);
    }
  }
  /**
   * Decode a packet String (JSON data)
   *
   * @param {String} str
   * @return {Object} packet
   */
  decodeString(str) {
    let i = 0;
    const p = {
      type: Number(str.charAt(0))
    };
    if (PacketType[p.type] === void 0) {
      throw new Error("unknown packet type " + p.type);
    }
    if (p.type === PacketType.BINARY_EVENT || p.type === PacketType.BINARY_ACK) {
      const start = i + 1;
      while (str.charAt(++i) !== "-" && i != str.length) {
      }
      const buf = str.substring(start, i);
      if (buf != Number(buf) || str.charAt(i) !== "-") {
        throw new Error("Illegal attachments");
      }
      const n = Number(buf);
      if (!isInteger(n) || n < 1) {
        throw new Error("Illegal attachments");
      } else if (n > this.opts.maxAttachments) {
        throw new Error("too many attachments");
      }
      p.attachments = n;
    }
    if ("/" === str.charAt(i + 1)) {
      const start = i + 1;
      while (++i) {
        const c = str.charAt(i);
        if ("," === c)
          break;
        if (i === str.length)
          break;
      }
      p.nsp = str.substring(start, i);
    } else {
      p.nsp = "/";
    }
    const next = str.charAt(i + 1);
    if ("" !== next && Number(next) == next) {
      const start = i + 1;
      while (++i) {
        const c = str.charAt(i);
        if (null == c || Number(c) != c) {
          --i;
          break;
        }
        if (i === str.length)
          break;
      }
      p.id = Number(str.substring(start, i + 1));
    }
    if (str.charAt(++i)) {
      const payload = this.tryParse(str.substr(i));
      if (Decoder.isPayloadValid(p.type, payload)) {
        p.data = payload;
      } else {
        throw new Error("invalid payload");
      }
    }
    return p;
  }
  tryParse(str) {
    try {
      return JSON.parse(str, this.opts.reviver);
    } catch (e) {
      return false;
    }
  }
  static isPayloadValid(type, payload) {
    switch (type) {
      case PacketType.CONNECT:
        return isObject(payload);
      case PacketType.DISCONNECT:
        return payload === void 0;
      case PacketType.CONNECT_ERROR:
        return typeof payload === "string" || isObject(payload);
      case PacketType.EVENT:
      case PacketType.BINARY_EVENT:
        return Array.isArray(payload) && (typeof payload[0] === "number" || typeof payload[0] === "string" && RESERVED_EVENTS$1.indexOf(payload[0]) === -1);
      case PacketType.ACK:
      case PacketType.BINARY_ACK:
        return Array.isArray(payload);
    }
  }
  /**
   * Deallocates a parser's resources
   */
  destroy() {
    if (this.reconstructor) {
      this.reconstructor.finishedReconstruction();
      this.reconstructor = null;
    }
  }
}
class BinaryReconstructor {
  constructor(packet) {
    this.packet = packet;
    this.buffers = [];
    this.reconPack = packet;
  }
  /**
   * Method to be called when binary data received from connection
   * after a BINARY_EVENT packet.
   *
   * @param {Buffer | ArrayBuffer} binData - the raw binary data received
   * @return {null | Object} returns null if more binary data is expected or
   *   a reconstructed packet object if all buffers have been received.
   */
  takeBinaryData(binData) {
    this.buffers.push(binData);
    if (this.buffers.length === this.reconPack.attachments) {
      const packet = reconstructPacket(this.reconPack, this.buffers);
      this.finishedReconstruction();
      return packet;
    }
    return null;
  }
  /**
   * Cleans up binary packet reconstruction variables.
   */
  finishedReconstruction() {
    this.reconPack = null;
    this.buffers = [];
  }
}
const isInteger = Number.isInteger || function(value2) {
  return typeof value2 === "number" && isFinite(value2) && Math.floor(value2) === value2;
};
function isObject(value2) {
  return Object.prototype.toString.call(value2) === "[object Object]";
}
const parser = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Decoder,
  Encoder,
  get PacketType() {
    return PacketType;
  }
}, Symbol.toStringTag, { value: "Module" }));
function on(obj, ev, fn) {
  obj.on(ev, fn);
  return function subDestroy() {
    obj.off(ev, fn);
  };
}
const RESERVED_EVENTS = Object.freeze({
  connect: 1,
  connect_error: 1,
  disconnect: 1,
  disconnecting: 1,
  // EventEmitter reserved events: https://nodejs.org/api/events.html#events_event_newlistener
  newListener: 1,
  removeListener: 1
});
class Socket2 extends Emitter {
  /**
   * `Socket` constructor.
   */
  constructor(io, nsp, opts) {
    super();
    this.connected = false;
    this.recovered = false;
    this.receiveBuffer = [];
    this.sendBuffer = [];
    this._queue = [];
    this._queueSeq = 0;
    this.ids = 0;
    this.acks = {};
    this.flags = {};
    this.io = io;
    this.nsp = nsp;
    if (opts && opts.auth) {
      this.auth = opts.auth;
    }
    this._opts = Object.assign({}, opts);
    if (this.io._autoConnect)
      this.open();
  }
  /**
   * Whether the socket is currently disconnected
   *
   * @example
   * const socket = io();
   *
   * socket.on("connect", () => {
   *   console.log(socket.disconnected); // false
   * });
   *
   * socket.on("disconnect", () => {
   *   console.log(socket.disconnected); // true
   * });
   */
  get disconnected() {
    return !this.connected;
  }
  /**
   * Subscribe to open, close and packet events
   *
   * @private
   */
  subEvents() {
    if (this.subs)
      return;
    const io = this.io;
    this.subs = [
      on(io, "open", this.onopen.bind(this)),
      on(io, "packet", this.onpacket.bind(this)),
      on(io, "error", this.onerror.bind(this)),
      on(io, "close", this.onclose.bind(this))
    ];
  }
  /**
   * Whether the Socket will try to reconnect when its Manager connects or reconnects.
   *
   * @example
   * const socket = io();
   *
   * console.log(socket.active); // true
   *
   * socket.on("disconnect", (reason) => {
   *   if (reason === "io server disconnect") {
   *     // the disconnection was initiated by the server, you need to manually reconnect
   *     console.log(socket.active); // false
   *   }
   *   // else the socket will automatically try to reconnect
   *   console.log(socket.active); // true
   * });
   */
  get active() {
    return !!this.subs;
  }
  /**
   * "Opens" the socket.
   *
   * @example
   * const socket = io({
   *   autoConnect: false
   * });
   *
   * socket.connect();
   */
  connect() {
    if (this.connected)
      return this;
    this.subEvents();
    if (!this.io["_reconnecting"])
      this.io.open();
    if ("open" === this.io._readyState)
      this.onopen();
    return this;
  }
  /**
   * Alias for {@link connect()}.
   */
  open() {
    return this.connect();
  }
  /**
   * Sends a `message` event.
   *
   * This method mimics the WebSocket.send() method.
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send
   *
   * @example
   * socket.send("hello");
   *
   * // this is equivalent to
   * socket.emit("message", "hello");
   *
   * @return self
   */
  send(...args) {
    args.unshift("message");
    this.emit.apply(this, args);
    return this;
  }
  /**
   * Override `emit`.
   * If the event is in `events`, it's emitted normally.
   *
   * @example
   * socket.emit("hello", "world");
   *
   * // all serializable datastructures are supported (no need to call JSON.stringify)
   * socket.emit("hello", 1, "2", { 3: ["4"], 5: Uint8Array.from([6]) });
   *
   * // with an acknowledgement from the server
   * socket.emit("hello", "world", (val) => {
   *   // ...
   * });
   *
   * @return self
   */
  emit(ev, ...args) {
    var _a, _b, _c;
    if (RESERVED_EVENTS.hasOwnProperty(ev)) {
      throw new Error('"' + ev.toString() + '" is a reserved event name');
    }
    args.unshift(ev);
    if (this._opts.retries && !this.flags.fromQueue && !this.flags.volatile) {
      this._addToQueue(args);
      return this;
    }
    const packet = {
      type: PacketType.EVENT,
      data: args
    };
    packet.options = {};
    packet.options.compress = this.flags.compress !== false;
    if ("function" === typeof args[args.length - 1]) {
      const id = this.ids++;
      const ack = args.pop();
      this._registerAckCallback(id, ack);
      packet.id = id;
    }
    const isTransportWritable = (_b = (_a = this.io.engine) === null || _a === void 0 ? void 0 : _a.transport) === null || _b === void 0 ? void 0 : _b.writable;
    const isConnected = this.connected && !((_c = this.io.engine) === null || _c === void 0 ? void 0 : _c._hasPingExpired());
    const discardPacket = this.flags.volatile && !isTransportWritable;
    if (discardPacket) ;
    else if (isConnected) {
      this.notifyOutgoingListeners(packet);
      this.packet(packet);
    } else {
      this.sendBuffer.push(packet);
    }
    this.flags = {};
    return this;
  }
  /**
   * @private
   */
  _registerAckCallback(id, ack) {
    var _a;
    const timeout = (_a = this.flags.timeout) !== null && _a !== void 0 ? _a : this._opts.ackTimeout;
    if (timeout === void 0) {
      this.acks[id] = ack;
      return;
    }
    const timer = this.io.setTimeoutFn(() => {
      delete this.acks[id];
      for (let i = 0; i < this.sendBuffer.length; i++) {
        if (this.sendBuffer[i].id === id) {
          this.sendBuffer.splice(i, 1);
        }
      }
      ack.call(this, new Error("operation has timed out"));
    }, timeout);
    const fn = (...args) => {
      this.io.clearTimeoutFn(timer);
      ack.apply(this, args);
    };
    fn.withError = true;
    this.acks[id] = fn;
  }
  /**
   * Emits an event and waits for an acknowledgement
   *
   * @example
   * // without timeout
   * const response = await socket.emitWithAck("hello", "world");
   *
   * // with a specific timeout
   * try {
   *   const response = await socket.timeout(1000).emitWithAck("hello", "world");
   * } catch (err) {
   *   // the server did not acknowledge the event in the given delay
   * }
   *
   * @return a Promise that will be fulfilled when the server acknowledges the event
   */
  emitWithAck(ev, ...args) {
    return new Promise((resolve, reject) => {
      const fn = (arg1, arg2) => {
        return arg1 ? reject(arg1) : resolve(arg2);
      };
      fn.withError = true;
      args.push(fn);
      this.emit(ev, ...args);
    });
  }
  /**
   * Add the packet to the queue.
   * @param args
   * @private
   */
  _addToQueue(args) {
    let ack;
    if (typeof args[args.length - 1] === "function") {
      ack = args.pop();
    }
    const packet = {
      id: this._queueSeq++,
      tryCount: 0,
      pending: false,
      args,
      flags: Object.assign({ fromQueue: true }, this.flags)
    };
    args.push((err, ...responseArgs) => {
      if (packet !== this._queue[0]) ;
      const hasError = err !== null;
      if (hasError) {
        if (packet.tryCount > this._opts.retries) {
          this._queue.shift();
          if (ack) {
            ack(err);
          }
        }
      } else {
        this._queue.shift();
        if (ack) {
          ack(null, ...responseArgs);
        }
      }
      packet.pending = false;
      return this._drainQueue();
    });
    this._queue.push(packet);
    this._drainQueue();
  }
  /**
   * Send the first packet of the queue, and wait for an acknowledgement from the server.
   * @param force - whether to resend a packet that has not been acknowledged yet
   *
   * @private
   */
  _drainQueue(force = false) {
    if (!this.connected || this._queue.length === 0) {
      return;
    }
    const packet = this._queue[0];
    if (packet.pending && !force) {
      return;
    }
    packet.pending = true;
    packet.tryCount++;
    this.flags = packet.flags;
    this.emit.apply(this, packet.args);
  }
  /**
   * Sends a packet.
   *
   * @param packet
   * @private
   */
  packet(packet) {
    packet.nsp = this.nsp;
    this.io._packet(packet);
  }
  /**
   * Called upon engine `open`.
   *
   * @private
   */
  onopen() {
    if (typeof this.auth == "function") {
      this.auth((data) => {
        this._sendConnectPacket(data);
      });
    } else {
      this._sendConnectPacket(this.auth);
    }
  }
  /**
   * Sends a CONNECT packet to initiate the Socket.IO session.
   *
   * @param data
   * @private
   */
  _sendConnectPacket(data) {
    this.packet({
      type: PacketType.CONNECT,
      data: this._pid ? Object.assign({ pid: this._pid, offset: this._lastOffset }, data) : data
    });
  }
  /**
   * Called upon engine or manager `error`.
   *
   * @param err
   * @private
   */
  onerror(err) {
    if (!this.connected) {
      this.emitReserved("connect_error", err);
    }
  }
  /**
   * Called upon engine `close`.
   *
   * @param reason
   * @param description
   * @private
   */
  onclose(reason, description) {
    this.connected = false;
    delete this.id;
    this.emitReserved("disconnect", reason, description);
    this._clearAcks();
  }
  /**
   * Clears the acknowledgement handlers upon disconnection, since the client will never receive an acknowledgement from
   * the server.
   *
   * @private
   */
  _clearAcks() {
    Object.keys(this.acks).forEach((id) => {
      const isBuffered = this.sendBuffer.some((packet) => String(packet.id) === id);
      if (!isBuffered) {
        const ack = this.acks[id];
        delete this.acks[id];
        if (ack.withError) {
          ack.call(this, new Error("socket has been disconnected"));
        }
      }
    });
  }
  /**
   * Called with socket packet.
   *
   * @param packet
   * @private
   */
  onpacket(packet) {
    const sameNamespace = packet.nsp === this.nsp;
    if (!sameNamespace)
      return;
    switch (packet.type) {
      case PacketType.CONNECT:
        if (packet.data && packet.data.sid) {
          this.onconnect(packet.data.sid, packet.data.pid);
        } else {
          this.emitReserved("connect_error", new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));
        }
        break;
      case PacketType.EVENT:
      case PacketType.BINARY_EVENT:
        this.onevent(packet);
        break;
      case PacketType.ACK:
      case PacketType.BINARY_ACK:
        this.onack(packet);
        break;
      case PacketType.DISCONNECT:
        this.ondisconnect();
        break;
      case PacketType.CONNECT_ERROR:
        this.destroy();
        const err = new Error(packet.data.message);
        err.data = packet.data.data;
        this.emitReserved("connect_error", err);
        break;
    }
  }
  /**
   * Called upon a server event.
   *
   * @param packet
   * @private
   */
  onevent(packet) {
    const args = packet.data || [];
    if (null != packet.id) {
      args.push(this.ack(packet.id));
    }
    if (this.connected) {
      this.emitEvent(args);
    } else {
      this.receiveBuffer.push(Object.freeze(args));
    }
  }
  emitEvent(args) {
    if (this._anyListeners && this._anyListeners.length) {
      const listeners = this._anyListeners.slice();
      for (const listener of listeners) {
        listener.apply(this, args);
      }
    }
    super.emit.apply(this, args);
    if (this._pid && args.length && typeof args[args.length - 1] === "string") {
      this._lastOffset = args[args.length - 1];
    }
  }
  /**
   * Produces an ack callback to emit with an event.
   *
   * @private
   */
  ack(id) {
    const self2 = this;
    let sent = false;
    return function(...args) {
      if (sent)
        return;
      sent = true;
      self2.packet({
        type: PacketType.ACK,
        id,
        data: args
      });
    };
  }
  /**
   * Called upon a server acknowledgement.
   *
   * @param packet
   * @private
   */
  onack(packet) {
    const ack = this.acks[packet.id];
    if (typeof ack !== "function") {
      return;
    }
    delete this.acks[packet.id];
    if (ack.withError) {
      packet.data.unshift(null);
    }
    ack.apply(this, packet.data);
  }
  /**
   * Called upon server connect.
   *
   * @private
   */
  onconnect(id, pid) {
    this.id = id;
    this.recovered = pid && this._pid === pid;
    this._pid = pid;
    this.connected = true;
    this.emitBuffered();
    this._drainQueue(true);
    this.emitReserved("connect");
  }
  /**
   * Emit buffered events (received and emitted).
   *
   * @private
   */
  emitBuffered() {
    this.receiveBuffer.forEach((args) => this.emitEvent(args));
    this.receiveBuffer = [];
    this.sendBuffer.forEach((packet) => {
      this.notifyOutgoingListeners(packet);
      this.packet(packet);
    });
    this.sendBuffer = [];
  }
  /**
   * Called upon server disconnect.
   *
   * @private
   */
  ondisconnect() {
    this.destroy();
    this.onclose("io server disconnect");
  }
  /**
   * Called upon forced client/server side disconnections,
   * this method ensures the manager stops tracking us and
   * that reconnections don't get triggered for this.
   *
   * @private
   */
  destroy() {
    if (this.subs) {
      this.subs.forEach((subDestroy) => subDestroy());
      this.subs = void 0;
    }
    this.io["_destroy"](this);
  }
  /**
   * Disconnects the socket manually. In that case, the socket will not try to reconnect.
   *
   * If this is the last active Socket instance of the {@link Manager}, the low-level connection will be closed.
   *
   * @example
   * const socket = io();
   *
   * socket.on("disconnect", (reason) => {
   *   // console.log(reason); prints "io client disconnect"
   * });
   *
   * socket.disconnect();
   *
   * @return self
   */
  disconnect() {
    if (this.connected) {
      this.packet({ type: PacketType.DISCONNECT });
    }
    this.destroy();
    if (this.connected) {
      this.onclose("io client disconnect");
    }
    return this;
  }
  /**
   * Alias for {@link disconnect()}.
   *
   * @return self
   */
  close() {
    return this.disconnect();
  }
  /**
   * Sets the compress flag.
   *
   * @example
   * socket.compress(false).emit("hello");
   *
   * @param compress - if `true`, compresses the sending data
   * @return self
   */
  compress(compress) {
    this.flags.compress = compress;
    return this;
  }
  /**
   * Sets a modifier for a subsequent event emission that the event message will be dropped when this socket is not
   * ready to send messages.
   *
   * @example
   * socket.volatile.emit("hello"); // the server may or may not receive it
   *
   * @returns self
   */
  get volatile() {
    this.flags.volatile = true;
    return this;
  }
  /**
   * Sets a modifier for a subsequent event emission that the callback will be called with an error when the
   * given number of milliseconds have elapsed without an acknowledgement from the server:
   *
   * @example
   * socket.timeout(5000).emit("my-event", (err) => {
   *   if (err) {
   *     // the server did not acknowledge the event in the given delay
   *   }
   * });
   *
   * @returns self
   */
  timeout(timeout) {
    this.flags.timeout = timeout;
    return this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback.
   *
   * @example
   * socket.onAny((event, ...args) => {
   *   console.log(`got ${event}`);
   * });
   *
   * @param listener
   */
  onAny(listener) {
    this._anyListeners = this._anyListeners || [];
    this._anyListeners.push(listener);
    return this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback. The listener is added to the beginning of the listeners array.
   *
   * @example
   * socket.prependAny((event, ...args) => {
   *   console.log(`got event ${event}`);
   * });
   *
   * @param listener
   */
  prependAny(listener) {
    this._anyListeners = this._anyListeners || [];
    this._anyListeners.unshift(listener);
    return this;
  }
  /**
   * Removes the listener that will be fired when any event is emitted.
   *
   * @example
   * const catchAllListener = (event, ...args) => {
   *   console.log(`got event ${event}`);
   * }
   *
   * socket.onAny(catchAllListener);
   *
   * // remove a specific listener
   * socket.offAny(catchAllListener);
   *
   * // or remove all listeners
   * socket.offAny();
   *
   * @param listener
   */
  offAny(listener) {
    if (!this._anyListeners) {
      return this;
    }
    if (listener) {
      const listeners = this._anyListeners;
      for (let i = 0; i < listeners.length; i++) {
        if (listener === listeners[i]) {
          listeners.splice(i, 1);
          return this;
        }
      }
    } else {
      this._anyListeners = [];
    }
    return this;
  }
  /**
   * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
   * e.g. to remove listeners.
   */
  listenersAny() {
    return this._anyListeners || [];
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback.
   *
   * Note: acknowledgements sent to the server are not included.
   *
   * @example
   * socket.onAnyOutgoing((event, ...args) => {
   *   console.log(`sent event ${event}`);
   * });
   *
   * @param listener
   */
  onAnyOutgoing(listener) {
    this._anyOutgoingListeners = this._anyOutgoingListeners || [];
    this._anyOutgoingListeners.push(listener);
    return this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback. The listener is added to the beginning of the listeners array.
   *
   * Note: acknowledgements sent to the server are not included.
   *
   * @example
   * socket.prependAnyOutgoing((event, ...args) => {
   *   console.log(`sent event ${event}`);
   * });
   *
   * @param listener
   */
  prependAnyOutgoing(listener) {
    this._anyOutgoingListeners = this._anyOutgoingListeners || [];
    this._anyOutgoingListeners.unshift(listener);
    return this;
  }
  /**
   * Removes the listener that will be fired when any event is emitted.
   *
   * @example
   * const catchAllListener = (event, ...args) => {
   *   console.log(`sent event ${event}`);
   * }
   *
   * socket.onAnyOutgoing(catchAllListener);
   *
   * // remove a specific listener
   * socket.offAnyOutgoing(catchAllListener);
   *
   * // or remove all listeners
   * socket.offAnyOutgoing();
   *
   * @param [listener] - the catch-all listener (optional)
   */
  offAnyOutgoing(listener) {
    if (!this._anyOutgoingListeners) {
      return this;
    }
    if (listener) {
      const listeners = this._anyOutgoingListeners;
      for (let i = 0; i < listeners.length; i++) {
        if (listener === listeners[i]) {
          listeners.splice(i, 1);
          return this;
        }
      }
    } else {
      this._anyOutgoingListeners = [];
    }
    return this;
  }
  /**
   * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
   * e.g. to remove listeners.
   */
  listenersAnyOutgoing() {
    return this._anyOutgoingListeners || [];
  }
  /**
   * Notify the listeners for each packet sent
   *
   * @param packet
   *
   * @private
   */
  notifyOutgoingListeners(packet) {
    if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) {
      const listeners = this._anyOutgoingListeners.slice();
      for (const listener of listeners) {
        listener.apply(this, packet.data);
      }
    }
  }
}
function Backoff(opts) {
  opts = opts || {};
  this.ms = opts.min || 100;
  this.max = opts.max || 1e4;
  this.factor = opts.factor || 2;
  this.jitter = opts.jitter > 0 && opts.jitter <= 1 ? opts.jitter : 0;
  this.attempts = 0;
}
Backoff.prototype.duration = function() {
  var ms = this.ms * Math.pow(this.factor, this.attempts++);
  if (this.jitter) {
    var rand = Math.random();
    var deviation = Math.floor(rand * this.jitter * ms);
    ms = (Math.floor(rand * 10) & 1) == 0 ? ms - deviation : ms + deviation;
  }
  return Math.min(ms, this.max) | 0;
};
Backoff.prototype.reset = function() {
  this.attempts = 0;
};
Backoff.prototype.setMin = function(min) {
  this.ms = min;
};
Backoff.prototype.setMax = function(max) {
  this.max = max;
};
Backoff.prototype.setJitter = function(jitter) {
  this.jitter = jitter;
};
class Manager extends Emitter {
  constructor(uri, opts) {
    var _a;
    super();
    this.nsps = {};
    this.subs = [];
    if (uri && "object" === typeof uri) {
      opts = uri;
      uri = void 0;
    }
    opts = opts || {};
    opts.path = opts.path || "/socket.io";
    this.opts = opts;
    installTimerFunctions(this, opts);
    this.reconnection(opts.reconnection !== false);
    this.reconnectionAttempts(opts.reconnectionAttempts || Infinity);
    this.reconnectionDelay(opts.reconnectionDelay || 1e3);
    this.reconnectionDelayMax(opts.reconnectionDelayMax || 5e3);
    this.randomizationFactor((_a = opts.randomizationFactor) !== null && _a !== void 0 ? _a : 0.5);
    this.backoff = new Backoff({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    });
    this.timeout(null == opts.timeout ? 2e4 : opts.timeout);
    this._readyState = "closed";
    this.uri = uri;
    const _parser = opts.parser || parser;
    this.encoder = new _parser.Encoder();
    this.decoder = new _parser.Decoder();
    this._autoConnect = opts.autoConnect !== false;
    if (this._autoConnect)
      this.open();
  }
  reconnection(v) {
    if (!arguments.length)
      return this._reconnection;
    this._reconnection = !!v;
    if (!v) {
      this.skipReconnect = true;
    }
    return this;
  }
  reconnectionAttempts(v) {
    if (v === void 0)
      return this._reconnectionAttempts;
    this._reconnectionAttempts = v;
    return this;
  }
  reconnectionDelay(v) {
    var _a;
    if (v === void 0)
      return this._reconnectionDelay;
    this._reconnectionDelay = v;
    (_a = this.backoff) === null || _a === void 0 ? void 0 : _a.setMin(v);
    return this;
  }
  randomizationFactor(v) {
    var _a;
    if (v === void 0)
      return this._randomizationFactor;
    this._randomizationFactor = v;
    (_a = this.backoff) === null || _a === void 0 ? void 0 : _a.setJitter(v);
    return this;
  }
  reconnectionDelayMax(v) {
    var _a;
    if (v === void 0)
      return this._reconnectionDelayMax;
    this._reconnectionDelayMax = v;
    (_a = this.backoff) === null || _a === void 0 ? void 0 : _a.setMax(v);
    return this;
  }
  timeout(v) {
    if (!arguments.length)
      return this._timeout;
    this._timeout = v;
    return this;
  }
  /**
   * Starts trying to reconnect if reconnection is enabled and we have not
   * started reconnecting yet
   *
   * @private
   */
  maybeReconnectOnOpen() {
    if (!this._reconnecting && this._reconnection && this.backoff.attempts === 0) {
      this.reconnect();
    }
  }
  /**
   * Sets the current transport `socket`.
   *
   * @param {Function} fn - optional, callback
   * @return self
   * @public
   */
  open(fn) {
    if (~this._readyState.indexOf("open"))
      return this;
    this.engine = new Socket$1(this.uri, this.opts);
    const socket = this.engine;
    const self2 = this;
    this._readyState = "opening";
    this.skipReconnect = false;
    const openSubDestroy = on(socket, "open", function() {
      self2.onopen();
      fn && fn();
    });
    const onError = (err) => {
      this.cleanup();
      this._readyState = "closed";
      this.emitReserved("error", err);
      if (fn) {
        fn(err);
      } else {
        this.maybeReconnectOnOpen();
      }
    };
    const errorSub = on(socket, "error", onError);
    if (false !== this._timeout) {
      const timeout = this._timeout;
      const timer = this.setTimeoutFn(() => {
        openSubDestroy();
        onError(new Error("timeout"));
        socket.close();
      }, timeout);
      if (this.opts.autoUnref) {
        timer.unref();
      }
      this.subs.push(() => {
        this.clearTimeoutFn(timer);
      });
    }
    this.subs.push(openSubDestroy);
    this.subs.push(errorSub);
    return this;
  }
  /**
   * Alias for open()
   *
   * @return self
   * @public
   */
  connect(fn) {
    return this.open(fn);
  }
  /**
   * Called upon transport open.
   *
   * @private
   */
  onopen() {
    this.cleanup();
    this._readyState = "open";
    this.emitReserved("open");
    const socket = this.engine;
    this.subs.push(
      on(socket, "ping", this.onping.bind(this)),
      on(socket, "data", this.ondata.bind(this)),
      on(socket, "error", this.onerror.bind(this)),
      on(socket, "close", this.onclose.bind(this)),
      // @ts-ignore
      on(this.decoder, "decoded", this.ondecoded.bind(this))
    );
  }
  /**
   * Called upon a ping.
   *
   * @private
   */
  onping() {
    this.emitReserved("ping");
  }
  /**
   * Called with data.
   *
   * @private
   */
  ondata(data) {
    try {
      this.decoder.add(data);
    } catch (e) {
      this.onclose("parse error", e);
    }
  }
  /**
   * Called when parser fully decodes a packet.
   *
   * @private
   */
  ondecoded(packet) {
    nextTick(() => {
      this.emitReserved("packet", packet);
    }, this.setTimeoutFn);
  }
  /**
   * Called upon socket error.
   *
   * @private
   */
  onerror(err) {
    this.emitReserved("error", err);
  }
  /**
   * Creates a new socket for the given `nsp`.
   *
   * @return {Socket}
   * @public
   */
  socket(nsp, opts) {
    let socket = this.nsps[nsp];
    if (!socket) {
      socket = new Socket2(this, nsp, opts);
      this.nsps[nsp] = socket;
    } else if (this._autoConnect && !socket.active) {
      socket.connect();
    }
    return socket;
  }
  /**
   * Called upon a socket close.
   *
   * @param socket
   * @private
   */
  _destroy(socket) {
    const nsps = Object.keys(this.nsps);
    for (const nsp of nsps) {
      const socket2 = this.nsps[nsp];
      if (socket2.active) {
        return;
      }
    }
    this._close();
  }
  /**
   * Writes a packet.
   *
   * @param packet
   * @private
   */
  _packet(packet) {
    const encodedPackets = this.encoder.encode(packet);
    for (let i = 0; i < encodedPackets.length; i++) {
      this.engine.write(encodedPackets[i], packet.options);
    }
  }
  /**
   * Clean up transport subscriptions and packet buffer.
   *
   * @private
   */
  cleanup() {
    this.subs.forEach((subDestroy) => subDestroy());
    this.subs.length = 0;
    this.decoder.destroy();
  }
  /**
   * Close the current socket.
   *
   * @private
   */
  _close() {
    this.skipReconnect = true;
    this._reconnecting = false;
    this.onclose("forced close");
  }
  /**
   * Alias for close()
   *
   * @private
   */
  disconnect() {
    return this._close();
  }
  /**
   * Called when:
   *
   * - the low-level engine is closed
   * - the parser encountered a badly formatted packet
   * - all sockets are disconnected
   *
   * @private
   */
  onclose(reason, description) {
    var _a;
    this.cleanup();
    (_a = this.engine) === null || _a === void 0 ? void 0 : _a.close();
    this.backoff.reset();
    this._readyState = "closed";
    this.emitReserved("close", reason, description);
    if (this._reconnection && !this.skipReconnect) {
      this.reconnect();
    }
  }
  /**
   * Attempt a reconnection.
   *
   * @private
   */
  reconnect() {
    if (this._reconnecting || this.skipReconnect)
      return this;
    const self2 = this;
    if (this.backoff.attempts >= this._reconnectionAttempts) {
      this.backoff.reset();
      this.emitReserved("reconnect_failed");
      this._reconnecting = false;
    } else {
      const delay = this.backoff.duration();
      this._reconnecting = true;
      const timer = this.setTimeoutFn(() => {
        if (self2.skipReconnect)
          return;
        this.emitReserved("reconnect_attempt", self2.backoff.attempts);
        if (self2.skipReconnect)
          return;
        self2.open((err) => {
          if (err) {
            self2._reconnecting = false;
            self2.reconnect();
            this.emitReserved("reconnect_error", err);
          } else {
            self2.onreconnect();
          }
        });
      }, delay);
      if (this.opts.autoUnref) {
        timer.unref();
      }
      this.subs.push(() => {
        this.clearTimeoutFn(timer);
      });
    }
  }
  /**
   * Called upon successful reconnect.
   *
   * @private
   */
  onreconnect() {
    const attempt = this.backoff.attempts;
    this._reconnecting = false;
    this.backoff.reset();
    this.emitReserved("reconnect", attempt);
  }
}
const cache = {};
function lookup(uri, opts) {
  if (typeof uri === "object") {
    opts = uri;
    uri = void 0;
  }
  opts = opts || {};
  const parsed = url(uri, opts.path || "/socket.io");
  const source = parsed.source;
  const id = parsed.id;
  const path = parsed.path;
  const sameNamespace = cache[id] && path in cache[id]["nsps"];
  const newConnection = opts.forceNew || opts["force new connection"] || false === opts.multiplex || sameNamespace;
  let io;
  if (newConnection) {
    io = new Manager(source, opts);
  } else {
    if (!cache[id]) {
      cache[id] = new Manager(source, opts);
    }
    io = cache[id];
  }
  if (parsed.query && !opts.query) {
    opts.query = parsed.queryKey;
  }
  return io.socket(parsed.path, opts);
}
Object.assign(lookup, {
  Manager,
  Socket: Socket2,
  io: lookup,
  connect: lookup
});
const DISTANCE_FALLOFF_EXP = 3.5;
const BACK_MUFFLE_OPEN_HZ = 2e4;
const BACK_MUFFLE_HZ = 3200;
const VAD_HOLD_MS = 350;
function createEngine() {
  const status = ref("idle");
  const connected = ref(false);
  const micReady = ref(false);
  const micMuted = ref(false);
  const deafened = ref(false);
  const alive = ref(false);
  const errorMsg = ref(null);
  const micLevel = ref(0);
  const incomingLevel = ref(0);
  const maxHearingDistance = ref(5e3);
  const peers = reactive(/* @__PURE__ */ new Map());
  const logLines = ref([]);
  const mode = ref("ptt");
  const vadThreshold = ref(0.12);
  const pttReleaseDelayMs = ref(150);
  const outputGain = ref(1);
  const micId = ref("default");
  const outputId = ref("default");
  const pttDown = ref(false);
  const vadOpen = ref(false);
  const transmitting = computed(() => {
    if (!connected.value || micMuted.value || deafened.value || !alive.value) return false;
    if (mode.value === "open") return true;
    if (mode.value === "ptt") return pttDown.value;
    return vadOpen.value;
  });
  let socket = null;
  let localStream = null;
  let audioCtx = null;
  let micRawSource = null;
  let micTap = null;
  let micGate = null;
  let micDest = null;
  let micAnalyser = null;
  let outboundStream = null;
  let incomingMix = null;
  let incomingAnalyser = null;
  let meterRaf = null;
  let myEph = null;
  let lkModule = null;
  let room = null;
  let currentRoomName = null;
  let livekitUrl = "";
  const inRange = /* @__PURE__ */ new Set();
  let debugHearAll = false;
  let pttReleaseTimer = null;
  let vadLastLoud = 0;
  let backendUrl = "";
  let token = "";
  function log(msg) {
    const line = `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] ${msg}`;
    console.log("[Voice]", msg);
    logLines.value = [...logLines.value.slice(-60), line];
  }
  async function getLK() {
    if (!lkModule) lkModule = await __vitePreload(() => import("./livekit-client.esm-DfXrZruz.js"), true ? [] : void 0, import.meta.url);
    return lkModule;
  }
  function constraints() {
    return {
      audio: {
        deviceId: micId.value === "default" ? void 0 : { exact: micId.value },
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true
      }
    };
  }
  async function initMic() {
    try {
      teardownMicGraph();
      if (localStream) for (const t of localStream.getTracks()) t.stop();
      const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("microphone permission timeout")), 15e3));
      localStream = await Promise.race([navigator.mediaDevices.getUserMedia(constraints()), timeout]);
      await buildMicGraph();
      micReady.value = true;
      startMeters();
      applyGate();
    } catch (err) {
      errorMsg.value = `Microphone error: ${err?.message || err}`;
      status.value = "error";
      micReady.value = false;
      log(`initMic failed: ${err?.message || err}`);
    }
  }
  async function buildMicGraph() {
    if (!localStream) return;
    if (!audioCtx) audioCtx = new AudioContext({ sampleRate: 48e3 });
    try {
      await audioCtx.resume();
    } catch {
    }
    if (outputId.value !== "default") await applyOutputDevice();
    micRawSource = audioCtx.createMediaStreamSource(localStream);
    micTap = audioCtx.createGain();
    micGate = audioCtx.createGain();
    micGate.gain.value = 0;
    micDest = audioCtx.createMediaStreamDestination();
    micAnalyser = audioCtx.createAnalyser();
    micAnalyser.fftSize = 512;
    micAnalyser.smoothingTimeConstant = 0.6;
    micRawSource.connect(micTap);
    micTap.connect(micAnalyser);
    micTap.connect(micGate);
    micGate.connect(micDest);
    outboundStream = micDest.stream;
  }
  function teardownMicGraph() {
    for (const n of [micRawSource, micTap, micGate, micAnalyser]) {
      try {
        n?.disconnect();
      } catch {
      }
    }
    micRawSource = null;
    micTap = null;
    micGate = null;
    micAnalyser = null;
    micDest = null;
    outboundStream = null;
  }
  async function reloadMic() {
    if (!audioCtx || !micTap || !micReady.value) return;
    try {
      const newStream = await navigator.mediaDevices.getUserMedia(constraints());
      if (localStream) for (const t of localStream.getTracks()) t.stop();
      localStream = newStream;
      try {
        micRawSource?.disconnect();
      } catch {
      }
      micRawSource = audioCtx.createMediaStreamSource(localStream);
      micRawSource.connect(micTap);
      log(`mic switched -> ${micId.value}`);
    } catch (err) {
      log(`mic switch failed: ${err?.message || err}`);
    }
  }
  async function applyOutputDevice() {
    const ctx = audioCtx;
    if (!ctx || typeof ctx.setSinkId !== "function") return;
    try {
      await ctx.setSinkId(outputId.value === "default" ? "" : outputId.value);
    } catch (e) {
      log(`setSinkId failed: ${e?.message || e}`);
    }
  }
  function applyGate() {
    if (!micGate || !audioCtx) return;
    const target = transmitting.value ? 1 : 0;
    try {
      micGate.gain.setTargetAtTime(target, audioCtx.currentTime, 8e-3);
    } catch {
      micGate.gain.value = target;
    }
  }
  watch(transmitting, applyGate);
  function startMeters() {
    stopMeters();
    const micBuf = new Uint8Array(new ArrayBuffer(512));
    const inBuf = new Uint8Array(new ArrayBuffer(512));
    const rms = (an, buf) => {
      an.getByteTimeDomainData(buf);
      let sum = 0;
      for (let i = 0; i < buf.length; i++) {
        const v = (buf[i] - 128) / 128;
        sum += v * v;
      }
      return Math.min(1, Math.sqrt(sum / buf.length) * 2.5);
    };
    const tick = () => {
      const now = performance.now();
      if (micAnalyser && !micMuted.value && !deafened.value) {
        const lvl = rms(micAnalyser, micBuf);
        micLevel.value = lvl;
        if (mode.value === "vad") {
          if (lvl >= vadThreshold.value) vadLastLoud = now;
          vadOpen.value = now - vadLastLoud < VAD_HOLD_MS;
        }
      } else {
        micLevel.value = 0;
        vadOpen.value = false;
      }
      if (incomingAnalyser && !deafened.value) incomingLevel.value = rms(incomingAnalyser, inBuf);
      else incomingLevel.value = 0;
      for (const p of peers.values()) {
        if (!p.analyser) continue;
        const l = rms(p.analyser, inBuf);
        const speaking = l > 0.02 && p.currentVolume > 0;
        if (speaking !== p.speaking) p.speaking = speaking;
      }
      meterRaf = setTimeout(tick, 25);
    };
    tick();
  }
  function stopMeters() {
    if (meterRaf !== null) {
      clearTimeout(meterRaf);
      meterRaf = null;
    }
    micLevel.value = 0;
    incomingLevel.value = 0;
  }
  function ensureIncomingMeter() {
    if (!audioCtx || incomingMix) return;
    incomingMix = audioCtx.createGain();
    incomingAnalyser = audioCtx.createAnalyser();
    incomingAnalyser.fftSize = 512;
    incomingAnalyser.smoothingTimeConstant = 0.7;
    incomingMix.connect(incomingAnalyser);
  }
  async function connectRoom(url2, tok, roomName) {
    const LK = await getLK();
    if (room && currentRoomName === roomName) return;
    if (room) {
      try {
        await room.disconnect();
      } catch {
      }
      room = null;
    }
    for (const id of Array.from(peers.keys())) closePeer(id);
    const r = new LK.Room();
    r.on(LK.RoomEvent.TrackSubscribed, (track, _pub, participant) => {
      if (track.kind === LK.Track.Kind.Audio) attachRemoteTrack(participant.identity, track.mediaStreamTrack);
    });
    r.on(LK.RoomEvent.TrackUnsubscribed, (_t, _p, participant) => closePeer(participant.identity));
    r.on(LK.RoomEvent.TrackPublished, (_pub, participant) => {
      if (debugHearAll || inRange.has(participant.identity)) subscribeToPeer(participant.identity);
    });
    r.on(LK.RoomEvent.ParticipantConnected, (participant) => {
      if (debugHearAll || inRange.has(participant.identity)) subscribeToPeer(participant.identity);
    });
    r.on(LK.RoomEvent.Disconnected, () => log("livekit room disconnected"));
    try {
      await r.connect(url2, tok, { autoSubscribe: false });
    } catch (e) {
      log(`livekit connect failed: ${e?.message || e}`);
      return;
    }
    room = r;
    currentRoomName = roomName;
    log(`livekit connected room=${roomName}`);
    await publishMic();
    if (debugHearAll) {
      try {
        room.localParticipant.setTrackSubscriptionPermissions(true, []);
      } catch {
      }
      room.remoteParticipants.forEach((p) => subscribeToPeer(p.identity));
    } else {
      updatePublishPermissions();
      for (const eph of inRange) subscribeToPeer(eph);
    }
  }
  async function publishMic() {
    if (!room) return;
    const LK = await getLK();
    const track = (outboundStream ?? localStream)?.getAudioTracks()[0];
    if (!track) return;
    try {
      await room.localParticipant.publishTrack(track, { source: LK.Track.Source.Microphone, dtx: true, red: true });
    } catch (e) {
      if (!String(e?.message || "").includes("already")) log(`publish failed: ${e?.message || e}`);
    }
  }
  function subscribeToPeer(eph) {
    const p = room?.getParticipantByIdentity(eph);
    p?.trackPublications.forEach((pub) => pub.setSubscribed(true));
  }
  function unsubscribeFromPeer(eph) {
    const p = room?.getParticipantByIdentity(eph);
    p?.trackPublications.forEach((pub) => pub.setSubscribed(false));
  }
  function updatePublishPermissions() {
    if (!room) return;
    const perms = Array.from(inRange).map((eph) => ({ participantIdentity: eph, allowAll: true }));
    try {
      room.localParticipant.setTrackSubscriptionPermissions(false, perms);
    } catch (e) {
      log(`permissions failed: ${e?.message || e}`);
    }
  }
  function attachRemoteTrack(eph, mst) {
    if (!audioCtx) audioCtx = new AudioContext({ sampleRate: 48e3 });
    let peer = peers.get(eph);
    if (!peer) {
      peer = { eph, pannerNode: null, filterNode: null, gainNode: null, sourceNode: null, analyser: null, currentVolume: debugHearAll ? 1 : 0, lastDistance: Infinity, speaking: false };
      peers.set(eph, peer);
    }
    for (const n of [peer.sourceNode, peer.pannerNode, peer.filterNode, peer.gainNode, peer.analyser]) {
      try {
        n?.disconnect();
      } catch {
      }
    }
    const stream = new MediaStream([mst]);
    const el = new Audio();
    el.srcObject = stream;
    el.muted = true;
    el.autoplay = true;
    try {
      void audioCtx.resume();
    } catch {
    }
    const source = audioCtx.createMediaStreamSource(stream);
    const panner = audioCtx.createPanner();
    panner.panningModel = "HRTF";
    panner.distanceModel = "linear";
    panner.maxDistance = maxHearingDistance.value;
    panner.refDistance = 100;
    panner.rolloffFactor = 0;
    if (debugHearAll) {
      try {
        panner.positionZ.value = -1;
      } catch {
      }
    }
    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = BACK_MUFFLE_OPEN_HZ;
    filter.Q.value = 0.707;
    const gain = audioCtx.createGain();
    gain.gain.value = deafened.value ? 0 : peer.currentVolume * outputGain.value;
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 512;
    source.connect(panner);
    panner.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    gain.connect(analyser);
    ensureIncomingMeter();
    if (incomingMix) gain.connect(incomingMix);
    peer.sourceNode = source;
    peer.pannerNode = panner;
    peer.filterNode = filter;
    peer.gainNode = gain;
    peer.analyser = analyser;
  }
  function closePeer(eph) {
    const peer = peers.get(eph);
    if (!peer) return;
    for (const n of [peer.sourceNode, peer.pannerNode, peer.filterNode, peer.gainNode, peer.analyser]) {
      try {
        n?.disconnect();
      } catch {
      }
    }
    peers.delete(eph);
  }
  function applyProximity(updates) {
    if (debugHearAll) return;
    const seen2 = /* @__PURE__ */ new Set();
    const t = audioCtx?.currentTime ?? 0;
    for (const u of updates) {
      seen2.add(u.eph);
      const peer = peers.get(u.eph);
      if (!peer) continue;
      peer.lastDistance = u.distance;
      const linear = Math.max(0, 1 - u.distance / maxHearingDistance.value);
      const vol = Math.pow(linear, DISTANCE_FALLOFF_EXP);
      peer.currentVolume = vol;
      if (peer.gainNode) peer.gainNode.gain.value = deafened.value ? 0 : vol * outputGain.value;
      if (peer.pannerNode && u.relativePos) {
        const { x, y, z } = u.relativePos;
        try {
          peer.pannerNode.positionX.setTargetAtTime(x, t, 0.05);
          peer.pannerNode.positionY.setTargetAtTime(y, t, 0.05);
          peer.pannerNode.positionZ.setTargetAtTime(z, t, 0.05);
        } catch {
          peer.pannerNode.setPosition(x, y, z);
        }
        if (peer.filterNode) {
          const len = Math.hypot(x, y, z) || 1;
          const backness = Math.min(1, Math.max(0, z / len));
          const hz = BACK_MUFFLE_OPEN_HZ + (BACK_MUFFLE_HZ - BACK_MUFFLE_OPEN_HZ) * backness;
          try {
            peer.filterNode.frequency.setTargetAtTime(hz, t, 0.08);
          } catch {
            peer.filterNode.frequency.value = hz;
          }
        }
      }
    }
    for (const [id, peer] of peers) {
      if (seen2.has(id)) continue;
      peer.currentVolume = 0;
      if (peer.gainNode) peer.gainNode.gain.value = 0;
    }
  }
  let attempts = 0, running = 0;
  async function connect(opts) {
    if (status.value === "connecting" || status.value === "online" || status.value === "dead") return;
    backendUrl = opts.backendUrl.replace(/\/+$/, "");
    token = opts.token;
    errorMsg.value = null;
    status.value = "connecting";
    const mine = running = ++attempts;
    if (!micReady.value) await initMic();
    if (mine !== running) {
      // Switched off while the microphone was starting: release it.
      if (!running) disconnect();
      return;
    }
    if (!micReady.value) return;
    socket = lookup(`${backendUrl}/voice`, {
      transports: ["websocket", "polling"],
      auth: { token },
      forceNew: true,
      reconnection: true,
      reconnectionDelay: 1e3,
      reconnectionDelayMax: 1e4,
      reconnectionAttempts: Infinity,
      timeout: 8e3
    });
    const own = socket, again = () => {
      if (own.active || own !== socket) return;
      setTimeout(() => {
        if (own === socket && !own.connected && !own.active) own.connect();
      }, 1e4);
    };
    socket.on("connect", () => {
      status.value = status.value === "dead" ? "dead" : "online";
      connected.value = true;
      log("socket connected");
    });
    socket.on("disconnect", (reason) => {
      connected.value = false;
      log(`socket disconnected: ${reason}`);
      if (status.value === "online") status.value = "connecting";
      again();
    });
    socket.on("connect_error", (err) => {
      log(`connect_error: ${err.message}`);
      if (err.message === "voice-disabled") {
        errorMsg.value = "Proximity Voice is currently disabled by an admin.";
        status.value = "disabled";
        disconnect(true);
        return;
      }
      if (err.message === "voice-admin-only") {
        errorMsg.value = "Proximity Voice is in admin-only testing mode.";
        status.value = "disabled";
        disconnect(true);
        return;
      }
      if (err.message === "unauthorized") {
        errorMsg.value = "Session expired. Sign in again.";
        status.value = "error";
        disconnect(true);
        return;
      }
      errorMsg.value = err.message;
      again();
    });
    socket.on("voice:ready", (data) => {
      myEph = data.eph;
      maxHearingDistance.value = data.maxHearingDistance;
      if (data.livekitUrl) livekitUrl = data.livekitUrl;
    });
    socket.on("voice:livekit", (data) => {
      if (data.url) livekitUrl = data.url;
      debugHearAll = !!data.debug;
      connectRoom(data.url || livekitUrl, data.token, data.room).catch((e) => log(`connectRoom err: ${e?.message || e}`));
    });
    socket.on("peer-joined", ({ eph }) => {
      if (debugHearAll || eph === myEph) return;
      inRange.add(eph);
      updatePublishPermissions();
      subscribeToPeer(eph);
    });
    socket.on("peer-left", ({ eph }) => {
      if (debugHearAll) return;
      inRange.delete(eph);
      updatePublishPermissions();
      unsubscribeFromPeer(eph);
      closePeer(eph);
    });
    socket.on("proximity", (msg) => applyProximity(msg.updates || []));
    socket.on("voice:kicked", () => {
      errorMsg.value = "Another session took over this account.";
      status.value = "kicked";
      disconnect(true);
    });
    socket.on("voice:disabled", () => {
      errorMsg.value = "Proximity Voice was disabled by an admin.";
      status.value = "disabled";
      disconnect(true);
    });
    socket.on("voice:admin-only", () => {
      errorMsg.value = "Proximity Voice was switched to admin-only mode.";
      status.value = "disabled";
      disconnect(true);
    });
    socket.on("voice:alive-state", ({ alive: isAlive }) => {
      alive.value = isAlive;
      if (!isAlive) {
        for (const id of Array.from(peers.keys())) closePeer(id);
        inRange.clear();
        updatePublishPermissions();
        status.value = "dead";
      } else if (status.value === "dead") {
        status.value = "online";
      }
    });
  }
  function disconnect(keepStatus = false) {
    running = 0;
    stopMeters();
    teardownMicGraph();
    for (const id of Array.from(peers.keys())) closePeer(id);
    inRange.clear();
    if (room) {
      try {
        void room.disconnect();
      } catch {
      }
      room = null;
      currentRoomName = null;
    }
    if (socket) {
      socket.removeAllListeners();
      socket.disconnect();
      socket = null;
    }
    if (localStream) {
      for (const t of localStream.getTracks()) t.stop();
      localStream = null;
    }
    try {
      incomingMix?.disconnect();
      incomingAnalyser?.disconnect();
    } catch {
    }
    incomingMix = null;
    incomingAnalyser = null;
    if (audioCtx) {
      try {
        void audioCtx.close();
      } catch {
      }
      audioCtx = null;
    }
    micReady.value = false;
    connected.value = false;
    alive.value = false;
    pttDown.value = false;
    vadOpen.value = false;
    if (!keepStatus) status.value = "idle";
  }
  function setPtt(down) {
    if (down) {
      if (pttReleaseTimer) {
        clearTimeout(pttReleaseTimer);
        pttReleaseTimer = null;
      }
      pttDown.value = true;
    } else {
      if (pttReleaseTimer) clearTimeout(pttReleaseTimer);
      pttReleaseTimer = setTimeout(() => {
        pttDown.value = false;
        pttReleaseTimer = null;
      }, Math.max(0, pttReleaseDelayMs.value));
    }
  }
  function setMicMuted(v) {
    micMuted.value = v;
  }
  function setDeafened(v) {
    deafened.value = v;
    for (const peer of peers.values()) if (peer.gainNode) peer.gainNode.gain.value = v ? 0 : peer.currentVolume * outputGain.value;
  }
  watch(outputGain, () => {
    for (const peer of peers.values()) if (peer.gainNode && !deafened.value) peer.gainNode.gain.value = peer.currentVolume * outputGain.value;
  });
  watch(micId, () => {
    void reloadMic();
  });
  watch(outputId, () => {
    void applyOutputDevice();
  });
  async function listDevices() {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true }).then((s) => s.getTracks().forEach((t) => t.stop())).catch(() => {
      });
      const all = await navigator.mediaDevices.enumerateDevices();
      return {
        mics: all.filter((d) => d.kind === "audioinput").map((d) => ({ id: d.deviceId, label: d.label || `Microphone ${d.deviceId.slice(0, 6)}` })),
        outputs: all.filter((d) => d.kind === "audiooutput").map((d) => ({ id: d.deviceId, label: d.label || `Output ${d.deviceId.slice(0, 6)}` }))
      };
    } catch {
      return { mics: [], outputs: [] };
    }
  }
  const snapshot = computed(() => {
    return {
      status: status.value,
      connected: connected.value,
      alive: alive.value,
      micMuted: micMuted.value,
      deafened: deafened.value,
      transmitting: transmitting.value,
      micLevel: Math.round(micLevel.value * 100) / 100,
      incomingLevel: Math.round(incomingLevel.value * 100) / 100,
      errorMsg: errorMsg.value
    };
  });
  return {
    status: readonly(status),
    connected: readonly(connected),
    micReady: readonly(micReady),
    alive: readonly(alive),
    errorMsg: readonly(errorMsg),
    micLevel: readonly(micLevel),
    incomingLevel: readonly(incomingLevel),
    peers,
    logLines: readonly(logLines),
    transmitting,
    pttDown: readonly(pttDown),
    vadOpen: readonly(vadOpen),
    snapshot,
    micMuted,
    deafened,
    mode,
    vadThreshold,
    pttReleaseDelayMs,
    outputGain,
    micId,
    outputId,
    connect,
    disconnect,
    setPtt,
    setMicMuted,
    setDeafened,
    listDevices
  };
}
let engine = null;
function useVoiceEngine() {
  if (!engine) engine = createEngine();
  return engine;
}
const _hoisted_1$b = { class: "mx-auto max-w-5xl animate-fade-in" };
const _hoisted_2$b = { class: "grid gap-4 lg:grid-cols-[1fr_280px]" };
const _hoisted_3$b = { class: "flex flex-col gap-4" };
const _hoisted_4$a = { class: "panel relative p-5" };
const _hoisted_5$8 = { class: "flex items-start justify-between gap-4" };
const _hoisted_6$7 = { class: "flex items-center gap-4" };
const _hoisted_7$7 = { class: "text-lg font-semibold text-white" };
const _hoisted_8$7 = {
  key: 0,
  class: "text-red-300"
};
const _hoisted_9$7 = { class: "text-sm text-white/40" };
const _hoisted_10$6 = { class: "text-right text-xs text-white/35" };
const _hoisted_11$6 = { class: "flex items-center justify-end gap-1.5" };
const _hoisted_12$5 = {
  key: 0,
  class: "mt-1 flex items-center justify-end gap-1.5"
};
const _hoisted_13$5 = {
  key: 0,
  class: "mt-5"
};
const _hoisted_14$4 = { class: "panel relative p-5" };
const _hoisted_15$4 = { class: "flex items-center justify-between gap-4" };
const _hoisted_16$4 = { class: "flex items-center gap-4" };
const _hoisted_17$4 = { class: "text-lg font-semibold text-white" };
const _hoisted_18$4 = { class: "text-sm text-white/40" };
const _hoisted_19$4 = {
  key: 0,
  class: "mt-1 text-xs text-red-300"
};
const _hoisted_20$4 = { class: "flex items-center gap-2" };
const _hoisted_21$4 = { class: "mt-4 grid grid-cols-2 gap-3" };
const _hoisted_22$3 = {
  class: "h-2 w-full bg-black/40",
  style: { "border": "1px solid rgba(255,255,255,0.06)" }
};
const _hoisted_23$3 = {
  class: "h-2 w-full bg-black/40",
  style: { "border": "1px solid rgba(255,255,255,0.06)" }
};
const _hoisted_24$3 = { class: "panel relative flex flex-col items-center p-4" };
const _hoisted_25$3 = {
  key: 0,
  class: "mt-3 w-full text-center text-[11px] text-white/35"
};
const _sfc_main$b = /* @__PURE__ */ defineComponent({
  __name: "DashboardView",
  emits: ["navigate"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const live = useLive();
    const st = useSettings();
    const voice = useVoiceEngine();
    const runtime = ref(null);
    onMounted(async () => {
      runtime.value = await window.crackedClient.overlay.runtime();
      window.crackedClient.overlay.onRuntime((r) => {
        runtime.value = r;
      });
    });
    const voiceLabel = computed(() => ({
      idle: "Off",
      connecting: "Connecting",
      online: "Connected",
      error: "Error",
      dead: "Dead (muted)",
      kicked: "Replaced",
      disabled: "Unavailable"
    })[voice.status.value]);
    const modeLabel = computed(() => ({ ptt: `Push to talk (${st.s.voice.pttKey?.label ?? "no key"})`, vad: "Voice activation", open: "Open mic" })[st.s.voice.mode]);
    async function toggleVoice() {
      if (voice.status.value === "idle" || voice.status.value === "error" || voice.status.value === "kicked") {
        const token = await window.crackedClient.auth.token();
        if (token) await voice.connect({ backendUrl: st.s.backendUrl, token });
        else emit("navigate", "voice");
      } else {
        voice.disconnect();
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$b, [
        _cache[12] || (_cache[12] = createBaseVNode("div", { class: "mb-5 flex items-end justify-between" }, [
          createBaseVNode("div", null, [
            createBaseVNode("div", { class: "eyebrow" }, "Overview"),
            createBaseVNode("h1", { class: "panel-title mt-1 text-3xl" }, "Dashboard")
          ])
        ], -1)),
        createBaseVNode("div", _hoisted_2$b, [
          createBaseVNode("div", _hoisted_3$b, [
            createBaseVNode("section", _hoisted_4$a, [
              _cache[5] || (_cache[5] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
              createBaseVNode("div", _hoisted_5$8, [
                createBaseVNode("div", _hoisted_6$7, [
                  createBaseVNode("div", {
                    class: normalizeClass(["flex h-12 w-12 items-center justify-center border", unref(live).self.online ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-white/10 bg-black/30 text-white/30"])
                  }, [
                    createVNode(unref(Gamepad2), { class: "h-6 w-6" })
                  ], 2),
                  createBaseVNode("div", null, [
                    createBaseVNode("div", _hoisted_7$7, [
                      unref(live).self.online ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        createTextVNode(toDisplayString(unref(prettyDino)(unref(live).self.dinoClass)) + " ", 1),
                        unref(live).self.isDead ? (openBlock(), createElementBlock("span", _hoisted_8$7, "(dead)")) : createCommentVNode("", true)
                      ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        createTextVNode(toDisplayString(unref(live).self.local?.online ? unref(live).self.local.dino?.species || "In game" : "Not in game"), 1)
                      ], 64))
                    ]),
                    createBaseVNode("div", _hoisted_9$7, [
                      unref(live).self.online ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        createTextVNode(toDisplayString(unref(live).self.serverName || "Server") + " · Growth " + toDisplayString(Math.round((unref(live).self.growth ?? 0) * 100)) + "%", 1)
                      ], 64)) : unref(live).self.local?.online || unref(live).connection === "connected" || unref(live).connection === "disconnected" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        createTextVNode(toDisplayString(unref(live).self.local?.online ? (unref(live).self.server?.name || "Server") + (unref(live).self.local.growth != null ? " · Growth " + Math.round(unref(live).self.local.growth * 100) + "%" : "") : "Join a server and your dinosaur appears here."), 1)
                      ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                        createTextVNode("The Dino Den: " + toDisplayString(unref(live).connection), 1)
                      ], 64))
                    ])
                  ])
                ]),
                createBaseVNode("div", _hoisted_10$6, [
                  createBaseVNode("div", _hoisted_11$6, [
                    createVNode(unref(Layers), { class: "h-3.5 w-3.5" }),
                    _cache[4] || (_cache[4] = createTextVNode(" Overlay: ", -1)),
                    createBaseVNode("span", {
                      class: normalizeClass(runtime.value?.visible ? "text-emerald-300" : "text-white/50")
                    }, toDisplayString(runtime.value?.visible ? "showing" : runtime.value?.game.found ? "hidden (game not focused)" : "waiting for The Isle"), 3)
                  ]),
                  unref(live).allies.clan ? (openBlock(), createElementBlock("div", _hoisted_12$5, [
                    createVNode(unref(Users), { class: "h-3.5 w-3.5" }),
                    createTextVNode(" Clan [" + toDisplayString(unref(live).allies.clan.tag) + "] · " + toDisplayString(unref(live).allies.allies.length) + " nearby ", 1)
                  ])) : createCommentVNode("", true)
                ])
              ]),
              unref(live).self.online ? (openBlock(), createElementBlock("div", _hoisted_13$5, [
                createVNode(_sfc_main$f, {
                  self: unref(live).self
                }, null, 8, ["self"])
              ])) : createCommentVNode("", true)
            ]),
            unref(live).self.server?.den ? (openBlock(), createElementBlock("section", _hoisted_14$4, [
              _cache[9] || (_cache[9] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
              createBaseVNode("div", _hoisted_15$4, [
                createBaseVNode("div", _hoisted_16$4, [
                  createBaseVNode("div", {
                    class: normalizeClass(["relative flex h-12 w-12 items-center justify-center border", unref(voice).transmitting.value ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200 shadow-glow-green" : unref(voice).connected.value ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-white/10 bg-black/30 text-white/30"])
                  }, [
                    createVNode(unref(Radio), { class: "h-6 w-6" })
                  ], 2),
                  createBaseVNode("div", null, [
                    createBaseVNode("div", _hoisted_17$4, [
                      _cache[6] || (_cache[6] = createTextVNode("Proximity Voice · ", -1)),
                      createBaseVNode("span", {
                        class: normalizeClass(unref(voice).connected.value ? "text-emerald-300" : "text-white/50")
                      }, toDisplayString(voiceLabel.value), 3)
                    ]),
                    createBaseVNode("div", _hoisted_18$4, toDisplayString(modeLabel.value), 1),
                    unref(voice).errorMsg.value ? (openBlock(), createElementBlock("div", _hoisted_19$4, toDisplayString(unref(voice).errorMsg.value), 1)) : createCommentVNode("", true)
                  ])
                ]),
                createBaseVNode("div", _hoisted_20$4, [
                  createBaseVNode("button", {
                    type: "button",
                    class: normalizeClass(["btn btn-ghost !px-3", { "!border-red-400/40 !bg-red-500/15 text-red-200": unref(voice).micMuted.value }]),
                    title: "Mute microphone",
                    onClick: _cache[0] || (_cache[0] = ($event) => unref(voice).setMicMuted(!unref(voice).micMuted.value))
                  }, [
                    unref(voice).micMuted.value ? (openBlock(), createBlock(unref(MicOff), {
                      key: 0,
                      class: "h-4 w-4"
                    })) : (openBlock(), createBlock(unref(Mic), {
                      key: 1,
                      class: "h-4 w-4"
                    }))
                  ], 2),
                  createBaseVNode("button", {
                    type: "button",
                    class: normalizeClass(["btn btn-ghost !px-3", { "!border-red-400/40 !bg-red-500/15 text-red-200": unref(voice).deafened.value }]),
                    title: "Deafen",
                    onClick: _cache[1] || (_cache[1] = ($event) => unref(voice).setDeafened(!unref(voice).deafened.value))
                  }, [
                    unref(voice).deafened.value ? (openBlock(), createBlock(unref(HeadphoneOff), {
                      key: 0,
                      class: "h-4 w-4"
                    })) : (openBlock(), createBlock(unref(Headphones), {
                      key: 1,
                      class: "h-4 w-4"
                    }))
                  ], 2),
                  createBaseVNode("button", {
                    type: "button",
                    class: normalizeClass(["btn", { "btn-danger": unref(voice).connected.value || unref(voice).status.value === "connecting" }]),
                    onClick: toggleVoice
                  }, toDisplayString(unref(voice).connected.value || unref(voice).status.value === "connecting" ? "Disconnect" : "Connect"), 3)
                ])
              ]),
              createBaseVNode("div", _hoisted_21$4, [
                createBaseVNode("div", null, [
                  _cache[7] || (_cache[7] = createBaseVNode("div", { class: "eyebrow mb-1" }, "Mic level", -1)),
                  createBaseVNode("div", _hoisted_22$3, [
                    createBaseVNode("div", {
                      class: normalizeClass(["h-full transition-[width] duration-75", unref(voice).transmitting.value ? "bg-emerald-400" : "bg-white/30"]),
                      style: normalizeStyle({ width: `${Math.round(unref(voice).micLevel.value * 100)}%` })
                    }, null, 6)
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[8] || (_cache[8] = createBaseVNode("div", { class: "eyebrow mb-1" }, "Incoming", -1)),
                  createBaseVNode("div", _hoisted_23$3, [
                    createBaseVNode("div", {
                      class: "h-full bg-rust-300 transition-[width] duration-75",
                      style: normalizeStyle({ width: `${Math.round(unref(voice).incomingLevel.value * 100)}%` })
                    }, null, 4)
                  ])
                ])
              ]),
              createBaseVNode("button", {
                type: "button",
                class: "mt-3 text-xs text-emerald-300/60 hover:text-emerald-300",
                onClick: _cache[2] || (_cache[2] = ($event) => emit("navigate", "voice"))
              }, "Voice settings →")
            ])) : createCommentVNode("", true)
          ]),
          createBaseVNode("section", _hoisted_24$3, [
            _cache[10] || (_cache[10] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
            _cache[11] || (_cache[11] = createBaseVNode("div", { class: "eyebrow mb-3 self-start" }, "Minimap", -1)),
            createVNode(_sfc_main$g, {
              self: unref(live).self.online ? unref(live).self : unref(live).self.local || unref(live).self,
              allies: !unref(live).self.online && unref(live).self.local ? [] : unref(live).allies.allies,
              group: !unref(live).self.online && unref(live).self.local ? unref(live).self.local.group || [] : unref(live).allies.group,
              "clan-color": unref(live).allies.clan?.color,
              size: 240,
              "range-meters": unref(st).s.overlay.minimapRangeMeters,
              rotate: !!unref(st).s.overlay.minimapRotate,
              shape: unref(st).s.overlay.minimapShape,
              "show-allies": unref(st).s.overlay.showAllies,
              "show-group": unref(st).s.overlay.showGroup
            }, null, 8, ["self", "allies", "group", "clan-color", "range-meters", "rotate", "shape", "show-allies", "show-group"]),
            unref(live).self.position ? (openBlock(), createElementBlock("div", _hoisted_25$3, " X " + toDisplayString(Math.round(unref(live).self.position.x / 100)) + " · Y " + toDisplayString(Math.round(unref(live).self.position.y / 100)) + " · " + toDisplayString(Math.round(unref(live).self.yaw ?? 0)) + "° ", 1)) : createCommentVNode("", true),
            createBaseVNode("button", {
              type: "button",
              class: "mt-3 text-xs text-emerald-300/60 hover:text-emerald-300",
              onClick: _cache[3] || (_cache[3] = ($event) => emit("navigate", "overlay"))
            }, "Overlay settings →")
          ])
        ])
      ]);
    };
  }
});
const _hoisted_1$a = { class: "flex items-center justify-between gap-4 py-2" };
const _hoisted_2$a = { class: "min-w-0" };
const _hoisted_3$a = { class: "text-sm font-semibold text-white/85" };
const _hoisted_4$9 = {
  key: 0,
  class: "text-xs text-white/35"
};
const _hoisted_5$7 = { class: "flex shrink-0 items-center gap-1.5" };
const _hoisted_6$6 = {
  key: 0,
  class: "animate-pulse-soft"
};
const _hoisted_7$6 = { key: 1 };
const _hoisted_8$6 = {
  key: 2,
  class: "text-white/30"
};
const _hoisted_9$6 = {
  key: 0,
  class: "text-[10px] text-amber-300/80"
};
const _sfc_main$a = /* @__PURE__ */ defineComponent({
  __name: "KeyBindingInput",
  props: {
    modelValue: {},
    label: {},
    hint: {},
    allowClear: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const capturing = ref(false);
    const lastResult = ref(null);
    async function capture() {
      if (capturing.value) return;
      capturing.value = true;
      try {
        const b = await window.crackedClient.hotkeys.capture();
        if (b) {
          emit("update:modelValue", b);
          lastResult.value = null;
        } else lastResult.value = "timeout";
      } finally {
        capturing.value = false;
      }
    }
    function cancel() {
      if (!capturing.value) return;
      void window.crackedClient.hotkeys.cancelCapture();
      capturing.value = false;
    }
    function clear() {
      if (props.allowClear !== false) emit("update:modelValue", null);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$a, [
        createBaseVNode("div", _hoisted_2$a, [
          createBaseVNode("div", _hoisted_3$a, toDisplayString(__props.label), 1),
          __props.hint ? (openBlock(), createElementBlock("div", _hoisted_4$9, toDisplayString(__props.hint), 1)) : createCommentVNode("", true)
        ]),
        createBaseVNode("div", _hoisted_5$7, [
          createBaseVNode("button", {
            type: "button",
            class: normalizeClass(["keycap", { "keycap-active": capturing.value }]),
            onClick: _cache[0] || (_cache[0] = ($event) => capturing.value ? cancel() : capture())
          }, [
            capturing.value ? (openBlock(), createElementBlock("span", _hoisted_6$6, "Press a key…")) : __props.modelValue ? (openBlock(), createElementBlock("span", _hoisted_7$6, toDisplayString(__props.modelValue.label), 1)) : (openBlock(), createElementBlock("span", _hoisted_8$6, "Not set"))
          ], 2),
          lastResult.value === "timeout" && !capturing.value ? (openBlock(), createElementBlock("span", _hoisted_9$6, "No key received")) : createCommentVNode("", true),
          __props.modelValue && __props.allowClear !== false ? (openBlock(), createElementBlock("button", {
            key: 1,
            type: "button",
            class: "btn btn-ghost !px-2 !py-1.5",
            title: "Clear",
            onClick: clear
          }, [
            createVNode(unref(X), { class: "h-3.5 w-3.5" })
          ])) : createCommentVNode("", true)
        ])
      ]);
    };
  }
});
const KeyBindingInput = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["__scopeId", "data-v-474ffb78"]]);
const _hoisted_1$9 = { class: "mx-auto max-w-3xl animate-fade-in" };
const _hoisted_2$9 = { class: "panel relative mb-4 p-5" };
const _hoisted_3$9 = { class: "grid gap-2 sm:grid-cols-3" };
const _hoisted_4$8 = ["onClick"];
const _hoisted_5$6 = { class: "text-sm font-semibold text-white" };
const _hoisted_6$5 = { class: "mt-1 text-xs text-white/40" };
const _hoisted_7$5 = {
  key: 0,
  class: "mt-4 border-t border-white/5 pt-3"
};
const _hoisted_8$5 = { class: "flex items-center justify-between gap-4 py-2" };
const _hoisted_9$5 = { class: "flex items-center gap-3" };
const _hoisted_10$5 = { class: "w-14 text-right text-sm text-white/70" };
const _hoisted_11$5 = {
  key: 1,
  class: "mt-4 border-t border-white/5 pt-3"
};
const _hoisted_12$4 = { class: "flex items-center justify-between gap-4 py-2" };
const _hoisted_13$4 = { class: "flex items-center gap-3" };
const _hoisted_14$3 = { class: "w-10 text-right text-sm text-white/70" };
const _hoisted_15$3 = {
  class: "relative mt-1 h-3 w-full bg-black/40",
  style: { "border": "1px solid rgba(255,255,255,0.06)" }
};
const _hoisted_16$3 = { class: "panel relative mb-4 p-5" };
const _hoisted_17$3 = { class: "mb-3 flex items-center justify-between" };
const _hoisted_18$3 = { class: "grid gap-4 sm:grid-cols-2" };
const _hoisted_19$3 = { class: "block" };
const _hoisted_20$3 = ["value"];
const _hoisted_21$3 = { class: "block" };
const _hoisted_22$2 = ["value"];
const _hoisted_23$2 = { class: "mt-4 flex items-center justify-between gap-4 py-2" };
const _hoisted_24$2 = { class: "flex items-center gap-3" };
const _hoisted_25$2 = { class: "w-12 text-right text-sm text-white/70" };
const _hoisted_26$2 = { class: "mt-1" };
const _hoisted_27$2 = {
  class: "h-2 w-full bg-black/40",
  style: { "border": "1px solid rgba(255,255,255,0.06)" }
};
const _hoisted_28$2 = { class: "panel relative p-5" };
const _hoisted_29$2 = { class: "mt-2 border-t border-white/5 pt-3" };
const _hoisted_30$1 = {
  key: 0,
  class: "mt-2 max-h-48 overflow-auto bg-black/40 p-3 text-[11px] leading-relaxed text-white/50"
};
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "VoiceView",
  setup(__props) {
    const st = useSettings();
    const voice = useVoiceEngine();
    const mics = ref([]);
    const outputs = ref([]);
    const showLog = ref(false);
    const defaultLabel = (list) => {
      const d = list.find((x) => x.id === "default");
      const name = d?.label.replace(/^(Default|Standard)[ ]*[-–][ ]*/i, "").trim();
      return name ? "System default (" + name + ")" : "System default";
    };
    const real = (list) => list.filter((x) => x.id !== "default" && x.id !== "communications");
    async function refreshDevices() {
      const d = await voice.listDevices();
      mics.value = [{ id: "default", label: defaultLabel(d.mics) }, ...real(d.mics)];
      outputs.value = [{ id: "default", label: defaultLabel(d.outputs) }, ...real(d.outputs)];
      if (!mics.value.some((m) => m.id === st.s.voice.micId)) st.s.voice.micId = "default";
      if (!outputs.value.some((o) => o.id === st.s.voice.outputId)) st.s.voice.outputId = "default";
    }
    onMounted(refreshDevices);
    const modes = [
      { id: "ptt", label: "Push to talk", hint: "Transmit only while your key is held. Works in game." },
      { id: "vad", label: "Voice activation", hint: "Transmit automatically when you speak above the threshold." },
      { id: "open", label: "Open mic", hint: "Always transmit while connected and alive." }
    ];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$9, [
        _cache[21] || (_cache[21] = createBaseVNode("div", { class: "eyebrow" }, "Proximity voice", -1)),
        _cache[22] || (_cache[22] = createBaseVNode("h1", { class: "panel-title mt-1 mb-5 text-3xl" }, "Voice", -1)),
        createBaseVNode("section", _hoisted_2$9, [
          _cache[11] || (_cache[11] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          _cache[12] || (_cache[12] = createBaseVNode("div", { class: "eyebrow mb-3" }, "Transmit mode", -1)),
          createBaseVNode("div", _hoisted_3$9, [
            (openBlock(), createElementBlock(Fragment, null, renderList(modes, (m) => {
              return createBaseVNode("button", {
                key: m.id,
                type: "button",
                class: normalizeClass(["mode-card", { "mode-card-active": unref(st).s.voice.mode === m.id }]),
                onClick: ($event) => unref(st).s.voice.mode = m.id
              }, [
                createBaseVNode("div", _hoisted_5$6, toDisplayString(m.label), 1),
                createBaseVNode("div", _hoisted_6$5, toDisplayString(m.hint), 1)
              ], 10, _hoisted_4$8);
            }), 64))
          ]),
          unref(st).s.voice.mode === "ptt" ? (openBlock(), createElementBlock("div", _hoisted_7$5, [
            createVNode(KeyBindingInput, {
              modelValue: unref(st).s.voice.pttKey,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(st).s.voice.pttKey = $event),
              label: "Push-to-talk key",
              hint: "Keyboard key or mouse button (side buttons work great). Never blocks the game.",
              "allow-clear": false
            }, null, 8, ["modelValue"]),
            createBaseVNode("div", _hoisted_8$5, [
              _cache[9] || (_cache[9] = createBaseVNode("div", null, [
                createBaseVNode("div", { class: "text-sm font-semibold text-white/85" }, "Release delay"),
                createBaseVNode("div", { class: "text-xs text-white/35" }, "Keeps transmitting briefly after you let go so your last word isn't cut.")
              ], -1)),
              createBaseVNode("div", _hoisted_9$5, [
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(st).s.voice.pttReleaseDelayMs = $event),
                  type: "range",
                  min: "0",
                  max: "600",
                  step: "25",
                  class: "w-36 accent-emerald-400"
                }, null, 512), [
                  [
                    vModelText,
                    unref(st).s.voice.pttReleaseDelayMs,
                    void 0,
                    { number: true }
                  ]
                ]),
                createBaseVNode("span", _hoisted_10$5, toDisplayString(unref(st).s.voice.pttReleaseDelayMs) + " ms", 1)
              ])
            ]),
            createVNode(_sfc_main$h, {
              modelValue: unref(st).s.voice.pttSounds,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(st).s.voice.pttSounds = $event),
              label: "Key sounds",
              hint: "Short click on press and release."
            }, null, 8, ["modelValue"])
          ])) : createCommentVNode("", true),
          unref(st).s.voice.mode === "vad" ? (openBlock(), createElementBlock("div", _hoisted_11$5, [
            createBaseVNode("div", _hoisted_12$4, [
              _cache[10] || (_cache[10] = createBaseVNode("div", null, [
                createBaseVNode("div", { class: "text-sm font-semibold text-white/85" }, "Activation threshold"),
                createBaseVNode("div", { class: "text-xs text-white/35" }, "Speak and watch the meter: set the threshold just above your background noise.")
              ], -1)),
              createBaseVNode("div", _hoisted_13$4, [
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(st).s.voice.vadThreshold = $event),
                  type: "range",
                  min: "0.02",
                  max: "0.6",
                  step: "0.01",
                  class: "w-36 accent-emerald-400"
                }, null, 512), [
                  [
                    vModelText,
                    unref(st).s.voice.vadThreshold,
                    void 0,
                    { number: true }
                  ]
                ]),
                createBaseVNode("span", _hoisted_14$3, toDisplayString(Math.round(unref(st).s.voice.vadThreshold * 100)), 1)
              ])
            ]),
            createBaseVNode("div", _hoisted_15$3, [
              createBaseVNode("div", {
                class: normalizeClass(["h-full transition-[width] duration-75", unref(voice).vadOpen.value ? "bg-emerald-400" : "bg-white/30"]),
                style: normalizeStyle({ width: `${Math.round(unref(voice).micLevel.value * 100)}%` })
              }, null, 6),
              createBaseVNode("div", {
                class: "absolute inset-y-0 w-0.5 bg-rust-300",
                style: normalizeStyle({ left: `${Math.round(unref(st).s.voice.vadThreshold * 100)}%` })
              }, null, 4)
            ])
          ])) : createCommentVNode("", true)
        ]),
        createBaseVNode("section", _hoisted_16$3, [
          _cache[19] || (_cache[19] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          createBaseVNode("div", _hoisted_17$3, [
            _cache[14] || (_cache[14] = createBaseVNode("div", { class: "eyebrow" }, "Devices", -1)),
            createBaseVNode("button", {
              type: "button",
              class: "btn btn-ghost !px-2 !py-1 text-xs",
              onClick: refreshDevices
            }, [
              createVNode(unref(RefreshCw), { class: "h-3 w-3" }),
              _cache[13] || (_cache[13] = createTextVNode(" Refresh", -1))
            ])
          ]),
          createBaseVNode("div", _hoisted_18$3, [
            createBaseVNode("label", _hoisted_19$3, [
              _cache[15] || (_cache[15] = createBaseVNode("span", { class: "mb-1 block text-xs text-white/40" }, "Microphone", -1)),
              withDirectives(createBaseVNode("select", {
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(st).s.voice.micId = $event),
                class: "field"
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(mics.value, (d) => {
                  return openBlock(), createElementBlock("option", {
                    key: d.id,
                    value: d.id
                  }, toDisplayString(d.label), 9, _hoisted_20$3);
                }), 128))
              ], 512), [
                [vModelSelect, unref(st).s.voice.micId]
              ])
            ]),
            createBaseVNode("label", _hoisted_21$3, [
              _cache[16] || (_cache[16] = createBaseVNode("span", { class: "mb-1 block text-xs text-white/40" }, "Output", -1)),
              withDirectives(createBaseVNode("select", {
                "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(st).s.voice.outputId = $event),
                class: "field"
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(outputs.value, (d) => {
                  return openBlock(), createElementBlock("option", {
                    key: d.id,
                    value: d.id
                  }, toDisplayString(d.label), 9, _hoisted_22$2);
                }), 128))
              ], 512), [
                [vModelSelect, unref(st).s.voice.outputId]
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_23$2, [
            _cache[17] || (_cache[17] = createBaseVNode("div", null, [
              createBaseVNode("div", { class: "text-sm font-semibold text-white/85" }, "Incoming volume"),
              createBaseVNode("div", { class: "text-xs text-white/35" }, "Master volume for other players.")
            ], -1)),
            createBaseVNode("div", _hoisted_24$2, [
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(st).s.voice.outputGain = $event),
                type: "range",
                min: "0",
                max: "2",
                step: "0.05",
                class: "w-36 accent-emerald-400"
              }, null, 512), [
                [
                  vModelText,
                  unref(st).s.voice.outputGain,
                  void 0,
                  { number: true }
                ]
              ]),
              createBaseVNode("span", _hoisted_25$2, toDisplayString(Math.round(unref(st).s.voice.outputGain * 100)) + "%", 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_26$2, [
            _cache[18] || (_cache[18] = createBaseVNode("div", { class: "eyebrow mb-1" }, "Mic level", -1)),
            createBaseVNode("div", _hoisted_27$2, [
              createBaseVNode("div", {
                class: normalizeClass(["h-full transition-[width] duration-75", unref(voice).transmitting.value ? "bg-emerald-400" : "bg-white/30"]),
                style: normalizeStyle({ width: `${Math.round(unref(voice).micLevel.value * 100)}%` })
              }, null, 6)
            ])
          ])
        ]),
        createBaseVNode("section", _hoisted_28$2, [
          _cache[20] || (_cache[20] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          createVNode(_sfc_main$h, {
            modelValue: unref(st).s.voice.autoConnect,
            "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(st).s.voice.autoConnect = $event),
            label: "Auto-connect",
            hint: "Join proximity voice automatically when your dino is in game."
          }, null, 8, ["modelValue"]),
          createBaseVNode("div", _hoisted_29$2, [
            createBaseVNode("button", {
              type: "button",
              class: "text-xs text-white/30 hover:text-white/60",
              onClick: _cache[8] || (_cache[8] = ($event) => showLog.value = !showLog.value)
            }, toDisplayString(showLog.value ? "Hide" : "Show") + " connection log", 1),
            showLog.value ? (openBlock(), createElementBlock("pre", _hoisted_30$1, toDisplayString(unref(voice).logLines.value.join("\n") || "No events yet."), 1)) : createCommentVNode("", true)
          ])
        ])
      ]);
    };
  }
});
const VoiceView = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-1d2795a6"]]);
const _hoisted_1$8 = { class: "mx-auto max-w-3xl animate-fade-in" };
const _hoisted_2$8 = { class: "panel relative mb-4 p-5" };
const _hoisted_3$8 = { class: "flex items-start justify-between gap-4" };
const _hoisted_4$7 = { class: "text-xs text-white/40" };
const _hoisted_5$5 = ["disabled"];
const _hoisted_6$4 = { class: "mt-3 border-t border-white/5 pt-3" };
const _hoisted_7$4 = { class: "panel relative mb-4 p-5" };
const _hoisted_8$4 = {
  key: 0,
  class: "mb-2 ml-4 border-l border-white/10 pl-4"
};
const _hoisted_9$4 = { class: "flex flex-wrap gap-x-5 gap-y-1" };
const _hoisted_10$4 = ["onUpdate:modelValue"];
const _hoisted_11$4 = {
  key: 1,
  class: "row ml-4 border-l border-white/10 pl-4"
};
const _hoisted_12$3 = { class: "ctl" };
const _hoisted_13$3 = { class: "val" };
const _hoisted_14$2 = { class: "panel relative mb-4 p-5" };
const _hoisted_15$2 = { class: "row" };
const _hoisted_16$2 = { class: "ctl" };
const _hoisted_17$2 = { class: "val" };
const _hoisted_18$2 = { class: "row" };
const _hoisted_19$2 = { class: "ctl" };
const _hoisted_20$2 = { class: "val" };
const _hoisted_21$2 = { class: "row" };
const _hoisted_22$1 = { class: "ctl" };
const _hoisted_23$1 = { class: "panel relative p-5" };
const _hoisted_24$1 = { class: "row" };
const _hoisted_25$1 = { class: "ctl" };
const _hoisted_26$1 = { class: "val" };
const _hoisted_27$1 = { class: "row" };
const _hoisted_28$1 = { class: "ctl" };
const _hoisted_29$1 = { class: "val" };
/** Widgets that have something to show on this server ({ kind, den }). */
function serverOffers(server, key) {
  if (server?.den) return key !== "prime";
  return key === "minimap" || key === "vitals" || server?.kind === "yellowtones" && (key === "server" || key === "prime");
}
/** Health can only be read where the server sends it. */
function offeredVitals(all, self) {
  return all.filter((v) => v.key !== "health" || self.server?.den || (self.local || self).health != null);
}
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "OverlayView",
  setup(__props) {
    const live = useLive();
    const vitals = computed(() => offeredVitals(VITALS, live.self));
    const dd = window.crackedClient;
    const st = useSettings();
    const runtime = ref(null);
    onMounted(async () => {
      runtime.value = await window.crackedClient.overlay.runtime();
      window.crackedClient.overlay.onRuntime((r) => {
        runtime.value = r;
      });
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$8, [
        _cache[39] || (_cache[39] = createBaseVNode("div", { class: "eyebrow" }, "In-game", -1)),
        _cache[40] || (_cache[40] = createBaseVNode("h1", { class: "panel-title mt-1 mb-5 text-3xl" }, "Overlay", -1)),
        unref(st).s.overlay.layoutName ? (openBlock(), createElementBlock("p", { key: "layout", class: "-mt-3 mb-5 text-sm text-white/60" }, [
          createTextVNode("Layout for "),
          createBaseVNode("b", { class: "text-white/85" }, toDisplayString(unref(st).s.overlay.layoutName), 1),
          createTextVNode(". Positions, sizes and widgets are saved separately for each server.")
        ])) : createCommentVNode("", true),
        createBaseVNode("section", _hoisted_2$8, [
          _cache[24] || (_cache[24] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          createBaseVNode("div", _hoisted_3$8, [
            createBaseVNode("div", null, [
              _cache[23] || (_cache[23] = createBaseVNode("div", { class: "text-sm font-semibold text-white/85" }, "Status", -1)),
              createBaseVNode("div", _hoisted_4$7, [
                !runtime.value?.game.found ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  _cache[20] || (_cache[20] = createTextVNode("Waiting for The Isle. Run the game in ", -1)),
                  _cache[21] || (_cache[21] = createBaseVNode("b", { class: "text-white/70" }, "Windowed Fullscreen", -1)),
                  _cache[22] || (_cache[22] = createTextVNode(" (borderless); exclusive fullscreen hides overlays.", -1))
                ], 64)) : runtime.value.visible ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createTextVNode("Overlay is showing on the game window.")
                ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                  createTextVNode("Game found. The overlay appears while the game is focused.")
                ], 64))
              ])
            ]),
            createBaseVNode("button", {
              type: "button",
              class: "btn btn-ghost shrink-0",
              disabled: !runtime.value?.game.found,
              onClick: _cache[0] || (_cache[0] = ($event) => unref(dd).overlay.setMode(runtime.value?.mode === "edit" ? "none" : "edit"))
            }, [
              createVNode(unref(Move), { class: "h-4 w-4" }),
              createTextVNode(" " + toDisplayString(runtime.value?.editMode ? "Finish arranging" : "Arrange widgets"), 1)
            ], 8, _hoisted_5$5)
          ]),
          createBaseVNode("div", _hoisted_6$4, [
            createVNode(_sfc_main$h, {
              modelValue: unref(st).s.overlay.enabled,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(st).s.overlay.enabled = $event),
              label: "Overlay enabled",
              hint: `Toggle in game with ${unref(st).s.hotkeys.toggleOverlay?.label ?? "no key set"}.`
            }, null, 8, ["modelValue", "hint"])
          ])
        ]),
        createBaseVNode("section", _hoisted_7$4, [
          _cache[27] || (_cache[27] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          _cache[28] || (_cache[28] = createBaseVNode("div", { class: "eyebrow mb-1" }, "Widgets", -1)),
          createVNode(_sfc_main$h, {
            modelValue: unref(st).s.overlay.showMinimap,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(st).s.overlay.showMinimap = $event),
            label: "Minimap",
            hint: `${unref(live).self.server?.den ? "Your position, heading and clan mates" : "Your position and heading"}. Toggle with ${unref(st).s.hotkeys.toggleMinimap?.label ?? "no key set"}. Full map: ${unref(st).s.hotkeys.toggleMap?.label ?? "no key set"}${unref(live).self.server?.den ? `, quick actions: ${unref(st).s.hotkeys.quickActions?.label ?? "no key set"}` : ""}.`
          }, null, 8, ["modelValue", "hint"]),
          unref(live).self.server?.den ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showVoice",
            modelValue: unref(st).s.overlay.showVoice,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(st).s.overlay.showVoice = $event),
            label: "Voice HUD",
            hint: "Mic state and transmit indicator."
          }, null, 8, ["modelValue"])) : createCommentVNode("", true),
          createVNode(_sfc_main$h, {
            modelValue: unref(st).s.overlay.showVitals,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(st).s.overlay.showVitals = $event),
            label: "Vitals",
            hint: "Each vital is its own widget: drag them into a column or a row under Arrange widgets."
          }, null, 8, ["modelValue"]),
          unref(st).s.overlay.showVitals ? (openBlock(), createElementBlock("div", _hoisted_8$4, [
            createBaseVNode("div", _hoisted_9$4, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(vitals.value, (v) => {
                return openBlock(), createElementBlock("label", {
                  key: v.key,
                  class: "flex cursor-pointer items-center gap-2 text-sm text-white/70"
                }, [
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(st).s.overlay.vitals[v.key] = $event,
                    type: "checkbox",
                    class: "accent-emerald-400"
                  }, null, 8, _hoisted_10$4), [
                    [vModelCheckbox, unref(st).s.overlay.vitals[v.key]]
                  ]),
                  createBaseVNode("span", {
                    class: "inline-block h-2 w-2",
                    style: normalizeStyle({ background: v.color })
                  }, null, 4),
                  createTextVNode(toDisplayString(v.label), 1)
                ]);
              }), 128))
            ]),
            createVNode(_sfc_main$h, {
              modelValue: unref(st).s.overlay.vitalLabels,
              "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(st).s.overlay.vitalLabels = $event),
              label: "Show text labels",
              hint: "HP, STA, FOOD, H2O, GRW next to the icons. Off = icon and bar only."
            }, null, 8, ["modelValue"]),
            _cache[25] || (_cache[25] = createBaseVNode("div", { class: "hint mt-1" }, "Size: drag the violet corner of any vital under Arrange widgets. All five share one size.", -1))
          ])) : createCommentVNode("", true),
          unref(live).self.server?.den || unref(live).self.server?.kind === "yellowtones" ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showServer",
            modelValue: unref(st).s.overlay.showServer,
            "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(st).s.overlay.showServer = $event),
            label: "Server info",
            hint: unref(live).self.server?.den ? "Players online and staff online on your current server." : "Players online on your current server."
          }, null, 8, ["modelValue", "hint"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showWallet",
            modelValue: unref(st).s.overlay.showWallet !== false,
            "onUpdate:modelValue": ($event) => unref(st).s.overlay.showWallet = $event,
            label: "Clawcoins",
            hint: "Your CC balance. Open the main site once in game and sign in with Steam to see it."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showRain",
            modelValue: unref(st).s.overlay.showRain !== false,
            "onUpdate:modelValue": ($event) => unref(st).s.overlay.showRain = $event,
            label: "Clawcoin rain",
            hint: "Shows the rain of the site (Santa's Rain) in game, with the key to join it."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          serverOffers(unref(live).self.server, "prime") ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showPrime",
            modelValue: unref(st).s.overlay.showPrime !== false,
            "onUpdate:modelValue": ($event) => unref(st).s.overlay.showPrime = $event,
            label: "Prime Elder progress",
            hint: "Conditions and mutations of your dinosaur. Needs Yellowtones live position (below)."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showNotifications",
            modelValue: unref(st).s.overlay.showNotifications,
            "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(st).s.overlay.showNotifications = $event),
            label: "Popups",
            hint: "DMs, friend and teleport requests, clan messages. Position and size: Arrange widgets (anchored at the bottom, new popups stack upwards)."
          }, null, 8, ["modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den && unref(st).s.overlay.showNotifications ? (openBlock(), createElementBlock("div", _hoisted_11$4, [
            _cache[26] || (_cache[26] = createBaseVNode("div", null, [
              createBaseVNode("div", { class: "lbl" }, "Popup duration")
            ], -1)),
            createBaseVNode("div", _hoisted_12$3, [
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => unref(st).s.overlay.notificationSeconds = $event),
                type: "range",
                min: "3",
                max: "20",
                step: "1",
                class: "w-36 accent-emerald-400"
              }, null, 512), [
                [
                  vModelText,
                  unref(st).s.overlay.notificationSeconds,
                  void 0,
                  { number: true }
                ]
              ]),
              createBaseVNode("span", _hoisted_13$3, toDisplayString(unref(st).s.overlay.notificationSeconds) + " s", 1)
            ])
          ])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showChat",
            modelValue: unref(st).s.overlay.showChat,
            "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => unref(st).s.overlay.showChat = $event),
            label: "Clan chat feed",
            hint: `Read-only clan chat while playing (clan members only). Reply with ${unref(st).s.hotkeys.social?.label ?? "no key set"}.`
          }, null, 8, ["modelValue", "hint"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(_sfc_main$h, {
            key: "tracker.enabled",
            modelValue: unref(st).s.tracker.enabled,
            "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => unref(st).s.tracker.enabled = $event),
            label: "Quest tracker",
            hint: `Tracked quests with live progress. Configure with ${unref(st).s.hotkeys.quests?.label ?? "no key set"} in game or under Quests.`
          }, null, 8, ["modelValue", "hint"])) : createCommentVNode("", true),
          ["den", "yellowtones"].includes(unref(live).self.server?.kind) ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showGroup",
            modelValue: unref(st).s.overlay.showGroup,
            "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => unref(st).s.overlay.showGroup = $event),
            label: "Group members on the map",
            hint: "Players in your in-game group, with a blue glow around them on the minimap and the full map."
          }, null, 8, ["modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showAllies",
            modelValue: unref(st).s.overlay.showAllies,
            "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => unref(st).s.overlay.showAllies = $event),
            label: "Clan mates on the map",
            hint: "Only members of your clan on the same server are shown. Others never see you."
          }, null, 8, ["modelValue"])) : createCommentVNode("", true)
        ]),
        createBaseVNode("section", _hoisted_14$2, [
          _cache[32] || (_cache[32] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          _cache[33] || (_cache[33] = createBaseVNode("div", { class: "eyebrow mb-1" }, "Minimap", -1)),
          createBaseVNode("div", _hoisted_15$2, [
            _cache[29] || (_cache[29] = createBaseVNode("div", null, [
              createBaseVNode("div", { class: "lbl" }, "Size")
            ], -1)),
            createBaseVNode("div", _hoisted_16$2, [
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => unref(st).s.overlay.minimapSize = $event),
                type: "range",
                min: "160",
                max: "420",
                step: "10",
                class: "w-36 accent-emerald-400"
              }, null, 512), [
                [
                  vModelText,
                  unref(st).s.overlay.minimapSize,
                  void 0,
                  { number: true }
                ]
              ]),
              createBaseVNode("span", _hoisted_17$2, toDisplayString(unref(st).s.overlay.minimapSize) + " px", 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_18$2, [
            _cache[30] || (_cache[30] = createBaseVNode("div", null, [
              createBaseVNode("div", { class: "lbl" }, "Visible range"),
              createBaseVNode("div", { class: "hint" }, "World distance across the minimap.")
            ], -1)),
            createBaseVNode("div", _hoisted_19$2, [
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => unref(st).s.overlay.minimapRangeMeters = $event),
                type: "range",
                min: "300",
                max: "4000",
                step: "100",
                class: "w-36 accent-emerald-400"
              }, null, 512), [
                [
                  vModelText,
                  unref(st).s.overlay.minimapRangeMeters,
                  void 0,
                  { number: true }
                ]
              ]),
              createBaseVNode("span", _hoisted_20$2, toDisplayString(unref(st).s.overlay.minimapRangeMeters) + " m", 1)
            ])
          ]),
          ["den", "yellowtones"].includes(unref(live).self.server?.kind) ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.minimapNames",
            modelValue: unref(st).s.overlay.minimapNames,
            "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => unref(st).s.overlay.minimapNames = $event),
            label: "Names on the minimap",
            hint: unref(live).self.server?.den ? "Show clan mates' and group members' names next to their markers." : "Show your group members' names next to their markers."
          }, null, 8, ["modelValue", "hint"])) : createCommentVNode("", true),
          createVNode(_sfc_main$h, {
            modelValue: !!unref(st).s.overlay.minimapRotate,
            "onUpdate:modelValue": ($event) => unref(st).s.overlay.minimapRotate = $event,
            label: "Rotate minimap with heading",
            hint: "The map turns with you so forward is always up; the N marker on the rim shows north."
          }, null, 8, ["modelValue", "onUpdate:modelValue"]),
          !unref(live).self.server?.den ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.otherServers",
            modelValue: unref(st).s.overlay.otherServers !== false,
            "onUpdate:modelValue": ($event) => unref(st).s.overlay.otherServers = $event,
            label: "Map and stats on other servers",
            hint: "Outside The Dino Den, reads stamina, food and water from the game's own icons, and your position and growth when you open Status Report (Tab). Looks only at the game window, only while it is focused; nothing is sent."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          !unref(live).self.server?.den && !(unref(live).self.server?.kind === "other" && unref(live).self.server.name) ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.yellowtonesLive",
            modelValue: unref(st).s.overlay.yellowtonesLive === true,
            "onUpdate:modelValue": ($event) => unref(st).s.overlay.yellowtonesLive = $event,
            label: "Yellowtones live position",
            hint: "On the Yellowtones server, position and growth update by themselves, without Tab. Turning this on opens the server's own map site: sign in with Discord and link your Steam account there. The window closes by itself when done."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          createBaseVNode("div", _hoisted_21$2, [
            _cache[31] || (_cache[31] = createBaseVNode("div", null, [
              createBaseVNode("div", { class: "lbl" }, "Shape")
            ], -1)),
            createBaseVNode("div", _hoisted_22$1, [
              createBaseVNode("button", {
                type: "button",
                class: normalizeClass(["btn btn-ghost !py-1.5 text-xs", { "!border-emerald-500/50 !bg-emerald-500/15": unref(st).s.overlay.minimapShape === "round" }]),
                onClick: _cache[16] || (_cache[16] = ($event) => unref(st).s.overlay.minimapShape = "round")
              }, "Round", 2),
              createBaseVNode("button", {
                type: "button",
                class: normalizeClass(["btn btn-ghost !py-1.5 text-xs", { "!border-emerald-500/50 !bg-emerald-500/15": unref(st).s.overlay.minimapShape === "square" }]),
                onClick: _cache[17] || (_cache[17] = ($event) => unref(st).s.overlay.minimapShape = "square")
              }, "Square", 2)
            ])
          ]),
          createBaseVNode("p", { class: "mt-2 text-xs text-white/35" }, unref(st).s.overlay.minimapRotate ? "The map turns with you; the N marker on the rim points north." : "The map stays north-up; your arrow shows where you are facing.", 1)
        ]),
        createBaseVNode("section", _hoisted_23$1, [
          _cache[37] || (_cache[37] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          _cache[38] || (_cache[38] = createBaseVNode("div", { class: "eyebrow mb-1" }, "Appearance", -1)),
          createBaseVNode("div", _hoisted_24$1, [
            _cache[35] || (_cache[35] = createBaseVNode("div", null, [
              createBaseVNode("div", { class: "lbl" }, "Opacity")
            ], -1)),
            createBaseVNode("div", _hoisted_25$1, [
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => unref(st).s.overlay.opacity = $event),
                type: "range",
                min: "0.3",
                max: "1",
                step: "0.05",
                class: "w-36 accent-emerald-400"
              }, null, 512), [
                [
                  vModelText,
                  unref(st).s.overlay.opacity,
                  void 0,
                  { number: true }
                ]
              ]),
              createBaseVNode("span", _hoisted_26$1, toDisplayString(Math.round(unref(st).s.overlay.opacity * 100)) + "%", 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_27$1, [
            _cache[36] || (_cache[36] = createBaseVNode("div", null, [
              createBaseVNode("div", { class: "lbl" }, "Scale"),
              createBaseVNode("div", { class: "hint" }, "For 1440p / 4K screens.")
            ], -1)),
            createBaseVNode("div", _hoisted_28$1, [
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => unref(st).s.overlay.scale = $event),
                type: "range",
                min: "0.75",
                max: "2",
                step: "0.05",
                class: "w-36 accent-emerald-400"
              }, null, 512), [
                [
                  vModelText,
                  unref(st).s.overlay.scale,
                  void 0,
                  { number: true }
                ]
              ]),
              createBaseVNode("span", _hoisted_29$1, toDisplayString(Math.round(unref(st).s.overlay.scale * 100)) + "%", 1)
            ])
          ])
        ])
      ]);
    };
  }
});
const OverlayView = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-3b72e626"]]);
const _hoisted_1$7 = { class: "mx-auto max-w-3xl animate-fade-in" };
const _hoisted_2$7 = {
  key: 0,
  class: "mb-4 border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
};
const _hoisted_3$7 = { class: "panel relative mb-4 p-5" };
const _hoisted_4$6 = { class: "panel relative p-5" };
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "HotkeysView",
  setup(__props) {
    const live = useLive();
    const st = useSettings();
    const hook = ref(null);
    onMounted(async () => {
      hook.value = await window.crackedClient.hotkeys.status().catch(() => null);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$7, [
        _cache[16] || (_cache[16] = createBaseVNode("div", { class: "eyebrow" }, "In game", -1)),
        _cache[17] || (_cache[17] = createBaseVNode("h1", { class: "panel-title mt-1 mb-5 text-3xl" }, "Hotkeys", -1)),
        unref(st).s.overlay.layoutName ? (openBlock(), createElementBlock("p", { key: "layout", class: "-mt-3 mb-5 text-sm text-white/60" }, [
          createTextVNode("Hotkeys for "),
          createBaseVNode("b", { class: "text-white/85" }, toDisplayString(unref(st).s.overlay.layoutName), 1),
          createTextVNode(toDisplayString(unref(st).s.overlay.layoutKey === "den" && !unref(live).self.server?.den ? ". Saved separately for each server. The keys of its own menus appear here while you are on it." : ". Saved separately for each server."), 1)
        ])) : createCommentVNode("", true),
        _cache[18] || (_cache[18] = createBaseVNode("p", { class: "-mt-3 mb-5 text-xs text-white/40" }, "Letter and number keys pause automatically while you type: after opening the in-game chat with Enter, during a quick burst of typing, or in any text field of this app. Use F-keys or mouse buttons for hotkeys you need while chatting.", -1)),
        hook.value && !hook.value.running ? (openBlock(), createElementBlock("div", _hoisted_2$7, " Global hotkeys are not active in this session" + toDisplayString(hook.value.available ? "" : " (native keyboard hook could not be loaded)") + ". Push-to-talk and overlay keys will not work until the client is restarted. ", 1)) : createCommentVNode("", true),
        createBaseVNode("section", _hoisted_3$7, [
          _cache[13] || (_cache[13] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          _cache[14] || (_cache[14] = createBaseVNode("p", { class: "mb-2 text-xs text-white/40" }, "Click a key field, then press the key or mouse button you want. Esc cancels, left mouse button cannot be bound. All hotkeys work while The Isle is focused and are never blocked from the game.", -1)),
          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "voice.pttKey",
            modelValue: unref(st).s.voice.pttKey,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(st).s.voice.pttKey = $event),
            label: "Push to talk",
            hint: "Only used in push-to-talk mode.",
            "allow-clear": false
          }, null, 8, ["modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.toggleMute",
            modelValue: unref(st).s.hotkeys.toggleMute,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(st).s.hotkeys.toggleMute = $event),
            label: "Toggle microphone mute"
          }, null, 8, ["modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.toggleDeafen",
            modelValue: unref(st).s.hotkeys.toggleDeafen,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(st).s.hotkeys.toggleDeafen = $event),
            label: "Toggle deafen",
            hint: "Stops incoming voice and transmit."
          }, null, 8, ["modelValue"])) : createCommentVNode("", true)
        ]),
        createBaseVNode("section", _hoisted_4$6, [
          _cache[15] || (_cache[15] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          createVNode(KeyBindingInput, {
            modelValue: unref(st).s.hotkeys.toggleMap,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(st).s.hotkeys.toggleMap = $event),
            label: "Full map",
            hint: unref(live).self.server?.kind === "yellowtones" ? "Opens the map of the Yellowtones site. The game pauses input while it is open." : unref(live).self.server?.den ? "Opens the large Gateway map with your position and clan mates. The game pauses input while it is open." : "Opens the large Gateway map with your position. The game pauses input while it is open."
          }, null, 8, ["modelValue", "hint"]),
          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.quickActions",
            modelValue: unref(st).s.hotkeys.quickActions,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(st).s.hotkeys.quickActions = $event),
            label: "Quick actions",
            hint: "Park, pause growth, body drop, set prime and slay without leaving the game."
          }, null, 8, ["modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.inventory",
            modelValue: unref(st).s.hotkeys.inventory,
            "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(st).s.hotkeys.inventory = $event),
            label: "Inventory",
            hint: "Your parked dinosaurs and skins. Redeem onto your current dino."
          }, null, 8, ["modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.crates",
            modelValue: unref(st).s.hotkeys.crates,
            "onUpdate:modelValue": ($event) => unref(st).s.hotkeys.crates = $event,
            label: "Main site",
            hint: "main.dinoden.gg and den.dinoden.gg inside the game, with your Clawcoins."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.catchRain",
            modelValue: unref(st).s.hotkeys.catchRain,
            "onUpdate:modelValue": ($event) => unref(st).s.hotkeys.catchRain = $event,
            label: "Join the Clawcoin rain",
            hint: "While it rains Clawcoins on the site (Santa's Rain). Does nothing at other times."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.quests",
            modelValue: unref(st).s.hotkeys.quests,
            "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(st).s.hotkeys.quests = $event),
            label: "Quests",
            hint: "Choose which quests the tracker shows, reorder them and claim rewards."
          }, null, 8, ["modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.social",
            modelValue: unref(st).s.hotkeys.social,
            "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(st).s.hotkeys.social = $event),
            label: "Friends & messages",
            hint: "Private messages, friend requests, teleport requests and clan chat."
          }, null, 8, ["modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.accept",
            modelValue: unref(st).s.hotkeys.accept,
            "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => unref(st).s.hotkeys.accept = $event),
            label: "Accept request",
            hint: "Accepts the newest pending teleport or friend request. Does nothing when nothing is pending."
          }, null, 8, ["modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.decline",
            modelValue: unref(st).s.hotkeys.decline,
            "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => unref(st).s.hotkeys.decline = $event),
            label: "Decline request",
            hint: "Declines the newest pending teleport or friend request."
          }, null, 8, ["modelValue"])) : createCommentVNode("", true),
          createVNode(KeyBindingInput, {
            modelValue: unref(st).s.hotkeys.toggleOverlay,
            "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => unref(st).s.hotkeys.toggleOverlay = $event),
            label: "Toggle overlay"
          }, null, 8, ["modelValue"]),
          createVNode(KeyBindingInput, {
            modelValue: unref(st).s.hotkeys.toggleMinimap,
            "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => unref(st).s.hotkeys.toggleMinimap = $event),
            label: "Toggle minimap widget"
          }, null, 8, ["modelValue"]),
          createVNode(KeyBindingInput, {
            modelValue: unref(st).s.hotkeys.editOverlay,
            "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => unref(st).s.hotkeys.editOverlay = $event),
            label: "Arrange overlay widgets",
            hint: "Makes the overlay clickable so you can drag widgets. Press again or Esc to finish."
          }, null, 8, ["modelValue"])
        ])
      ]);
    };
  }
});
const _hoisted_1$6 = { class: "mx-auto max-w-3xl animate-fade-in" };
const _hoisted_2$6 = { class: "panel relative mb-4 p-5" };
const _hoisted_3$6 = { class: "flex items-center gap-4" };
const _hoisted_4$5 = { class: "min-w-0 flex-1" };
const _hoisted_5$4 = { class: "text-sm font-semibold text-white" };
const _hoisted_6$3 = { class: "mt-0.5 text-xs text-white/45" };
const _hoisted_7$3 = { class: "mb-1 flex items-center justify-between gap-3" };
const _hoisted_8$3 = { class: "eyebrow flex items-center gap-1.5" };
const _hoisted_9$3 = ["disabled"];
const _hoisted_10$3 = { class: "mt-3 flex flex-wrap items-center gap-1.5 border-b border-white/5 pb-3" };
const _hoisted_11$3 = ["title", "disabled", "onClick"];
const _hoisted_12$2 = ["disabled"];
const _hoisted_13$2 = { class: "relative" };
const _hoisted_14$1 = { class: "divide-y divide-white/5" };
const _hoisted_15$1 = { class: "w-28 shrink-0 text-sm text-white/85" };
const _hoisted_16$1 = { class: "flex min-w-0 flex-1 flex-wrap items-center gap-1" };
const _hoisted_17$1 = ["title", "disabled", "onClick"];
const _hoisted_18$1 = ["value", "disabled", "onInput"];
const _hoisted_19$1 = ["disabled", "onClick"];
const _hoisted_20$1 = {
  key: 0,
  class: "absolute inset-0 flex items-center justify-center bg-steel-950/70 backdrop-blur-[1px]"
};
const _hoisted_21$1 = { class: "flex items-center gap-3 border border-amber-400/30 bg-black/80 px-4 py-3 text-sm text-white/80" };
const _hoisted_1$5 = { class: "mx-auto max-w-3xl animate-fade-in" };
const _hoisted_2$5 = { class: "panel relative mb-4 p-5" };
const _hoisted_3$5 = { class: "flex items-center justify-between gap-4" };
const _hoisted_4$4 = { class: "text-sm font-semibold text-white/85" };
const _hoisted_5$3 = { class: "text-xs text-white/40" };
const _hoisted_6$2 = { class: "flex gap-2" };
const _hoisted_7$2 = ["disabled"];
const _hoisted_8$2 = {
  key: 0,
  class: "mt-3 h-1.5 w-full bg-black/40"
};
const _hoisted_9$2 = { class: "panel relative mb-4 p-5" };
const _hoisted_10$2 = {
  key: 0,
  class: "panel relative p-5"
};
const _hoisted_11$2 = { class: "grid gap-4 sm:grid-cols-2" };
const _hoisted_12$1 = { class: "block" };
const _hoisted_13$1 = { class: "block" };
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "SettingsView",
  emits: ["navigate"],
  setup(__props, { emit }) {
    const dd = window.crackedClient;
    const live = useLive(), authState = useAuthState();
    const kind = computed(() => live.self.server?.kind || "none");
    const signedIn = computed(() => authState.auth.status === "signed-in");
    const serverTitle = computed(() => live.self.server?.name || ({ none: "Not in a server", unknown: "Server not recognized yet" })[kind.value] || "Other server");
    const serverText = computed(() => ({
      den: "Voice, quests, friends, map and stats live.",
      yellowtones: "Map, growth and Prime Elder live. Stamina, food and water from the screen. This server has no voice.",
      other: "Stamina, food and water from the screen, position and growth with Tab. No voice available here.",
      unknown: "Press Tab in game (Status Report) so the server can be recognized.",
      none: "Start The Isle and join a server: the settings follow the server you play on."
    })[kind.value]);
    const showVoice = computed(() => !!live.self.server?.den || !signedIn.value && kind.value !== "yellowtones");
    const voiceModes = [{ id: "ptt", label: "Push to talk" }, { id: "vad", label: "Voice activation" }, { id: "open", label: "Open mic" }];
    const st = useSettings();
    const upd = useUpdate();
    const updateText = computed(() => {
      const u = upd.update;
      switch (u.status) {
        case "idle":
          return "Not checked yet.";
        case "disabled":
          return u.reason;
        case "checking":
          return "Checking for updates…";
        case "available":
          return `Version ${u.version} is available, downloading…`;
        case "downloading":
          return `Downloading ${u.version}: ${u.percent}%`;
        case "ready":
          return u.waiting ? `Version ${u.version} is ready. It installs by itself as soon as you leave the server.` : `Version ${u.version} is ready, restarting…`;
        case "up-to-date":
          return `You are on the latest version (${u.version}). New ones install by themselves.`;
        case "error":
          return `Update check failed: ${u.message}`;
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$5, [
        _cache[20] || (_cache[20] = createBaseVNode("div", { class: "eyebrow" }, "Client", -1)),
        _cache[21] || (_cache[21] = createBaseVNode("h1", { class: "panel-title mt-1 mb-5 text-3xl" }, "Settings", -1)),
        createBaseVNode("section", { class: "panel relative mb-4 p-5" }, [
          _cache[30] || (_cache[30] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          _cache[31] || (_cache[31] = createBaseVNode("div", { class: "eyebrow mb-1" }, "Current server", -1)),
          createBaseVNode("div", { class: "text-lg font-semibold text-white" }, toDisplayString(serverTitle.value), 1),
          createBaseVNode("div", { class: "text-sm text-white/40" }, toDisplayString(serverText.value), 1)
        ]),
        showVoice.value ? (openBlock(), createElementBlock("section", { key: "voice", class: "panel relative mb-4 p-5" }, [
          _cache[32] || (_cache[32] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          _cache[33] || (_cache[33] = createBaseVNode("div", { class: "eyebrow mb-1" }, "Voice", -1)),
          signedIn.value ? (openBlock(), createElementBlock("div", { key: 0 }, [
            createVNode(_sfc_main$h, {
              modelValue: unref(st).s.voice.autoConnect,
              "onUpdate:modelValue": _cache[34] || (_cache[34] = ($event) => unref(st).s.voice.autoConnect = $event),
              label: "Voice on this server",
              hint: "Connects by itself when your dinosaur is in game. Off: disconnects and stays off."
            }, null, 8, ["modelValue"]),
            createBaseVNode("div", { class: "mt-3 flex items-center gap-2" }, [
              (openBlock(), createElementBlock(Fragment, null, renderList(voiceModes, (m) => {
                return createBaseVNode("button", {
                  key: m.id,
                  type: "button",
                  class: normalizeClass(["btn btn-ghost !py-1.5 text-xs", { "!border-emerald-500/50 !bg-emerald-500/15": unref(st).s.voice.mode === m.id }]),
                  onClick: ($event) => unref(st).s.voice.mode = m.id
                }, toDisplayString(m.label), 11, ["onClick"]);
              }), 64))
            ]),
            createBaseVNode("button", { type: "button", class: "mt-3 text-xs text-emerald-300/60 hover:text-emerald-300", onClick: _cache[35] || (_cache[35] = ($event) => emit("navigate", "voice")) }, "Microphone and all voice settings →")
          ])) : (openBlock(), createElementBlock("div", { key: 1, class: "flex items-center justify-between gap-4" }, [
            _cache[36] || (_cache[36] = createBaseVNode("div", { class: "text-sm text-white/40" }, "Voice works on The Dino Den and needs its sign-in.", -1)),
            createBaseVNode("button", { type: "button", class: "btn btn-ghost shrink-0", onClick: _cache[37] || (_cache[37] = ($event) => emit("navigate", "voice")) }, "Sign in")
          ]))
        ])) : createCommentVNode("", true),
        unref(live).self.server?.den && signedIn.value ? (openBlock(), createElementBlock("section", { key: "rain", class: "panel relative mb-4 p-5" }, [
          createBaseVNode("div", { class: "glow-line-top" }),
          createBaseVNode("div", { class: "eyebrow mb-1" }, "Santa's Rain (Clawcoin rain)"),
          createVNode(_sfc_main$h, {
            modelValue: unref(st).s.general.rainAuto === true,
            "onUpdate:modelValue": ($event) => unref(st).s.general.rainAuto = $event,
            label: "Auto join Santa's Rain",
            hint: "Joins every rain while you are in game on this server. Off: only with the key. Check that the server's rules allow it."
          }, null, 8, ["modelValue", "onUpdate:modelValue"]),
          createVNode(_sfc_main$h, {
            modelValue: unref(st).s.overlay.showRain !== false,
            "onUpdate:modelValue": ($event) => unref(st).s.overlay.showRain = $event,
            label: "Show it in game",
            hint: "Banner with the amount, the players and the time left."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])
        ])) : createCommentVNode("", true),
        createBaseVNode("section", _hoisted_2$5, [
          _cache[10] || (_cache[10] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          _cache[11] || (_cache[11] = createBaseVNode("div", { class: "eyebrow mb-1" }, "Updates", -1)),
          createBaseVNode("div", _hoisted_3$5, [
            createBaseVNode("div", null, [
              createBaseVNode("div", _hoisted_4$4, "CrackedClient-TheIsle v" + toDisplayString(unref(upd).info.version), 1),
              createBaseVNode("div", _hoisted_5$3, toDisplayString(updateText.value), 1)
            ]),
            createBaseVNode("div", _hoisted_6$2, [
              unref(upd).update.status === "ready" ? (openBlock(), createElementBlock("button", {
                key: 0,
                type: "button",
                class: "btn btn-rust",
                onClick: _cache[0] || (_cache[0] = ($event) => unref(dd).update.install())
              }, [
                createVNode(unref(Download), { class: "h-4 w-4" }),
                _cache[8] || (_cache[8] = createTextVNode(" Restart now", -1))
              ])) : (openBlock(), createElementBlock("button", {
                key: 1,
                type: "button",
                class: "btn btn-ghost",
                disabled: unref(upd).update.status === "checking" || unref(upd).update.status === "downloading" || unref(upd).update.status === "disabled",
                onClick: _cache[1] || (_cache[1] = ($event) => unref(dd).update.check())
              }, [
                createVNode(unref(RefreshCw), {
                  class: normalizeClass(["h-4 w-4", { "animate-spin": unref(upd).update.status === "checking" }])
                }, null, 8, ["class"]),
                _cache[9] || (_cache[9] = createTextVNode(" Check now ", -1))
              ], 8, _hoisted_7$2))
            ])
          ]),
          unref(upd).update.status === "downloading" ? (openBlock(), createElementBlock("div", _hoisted_8$2, [
            createBaseVNode("div", {
              class: "h-full bg-emerald-400/70 transition-[width]",
              style: normalizeStyle({ width: `${unref(upd).update.percent}%` })
            }, null, 4)
          ])) : createCommentVNode("", true)
        ]),
        createBaseVNode("section", _hoisted_9$2, [
          _cache[12] || (_cache[12] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          _cache[13] || (_cache[13] = createBaseVNode("div", { class: "eyebrow mb-1" }, "General", -1)),
          createVNode(_sfc_main$h, {
            modelValue: unref(st).s.general.launchOnStartup,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(st).s.general.launchOnStartup = $event),
            label: "Launch with Windows"
          }, null, 8, ["modelValue"]),
          createVNode(_sfc_main$h, {
            modelValue: unref(st).s.general.startMinimized,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(st).s.general.startMinimized = $event),
            label: "Start in the tray",
            hint: "Do not show the window on launch."
          }, null, 8, ["modelValue"]),
          createVNode(_sfc_main$h, {
            modelValue: unref(st).s.general.closeToTray,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(st).s.general.closeToTray = $event),
            label: "Close to tray",
            hint: "Closing the window keeps voice and overlay running."
          }, null, 8, ["modelValue"])
        ]),
        !unref(upd).info.packaged ? (openBlock(), createElementBlock("section", _hoisted_10$2, [
          _cache[17] || (_cache[17] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          _cache[18] || (_cache[18] = createBaseVNode("div", { class: "eyebrow mb-3" }, "Connection (development build only)", -1)),
          createBaseVNode("div", _hoisted_11$2, [
            createBaseVNode("label", _hoisted_12$1, [
              _cache[14] || (_cache[14] = createBaseVNode("span", { class: "mb-1 block text-xs text-white/40" }, "Backend URL", -1)),
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(st).s.backendUrl = $event),
                class: "field",
                spellcheck: "false"
              }, null, 512), [
                [
                  vModelText,
                  unref(st).s.backendUrl,
                  void 0,
                  { trim: true }
                ]
              ])
            ]),
            createBaseVNode("label", _hoisted_13$1, [
              _cache[15] || (_cache[15] = createBaseVNode("span", { class: "mb-1 block text-xs text-white/40" }, "Website URL", -1)),
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(st).s.siteUrl = $event),
                class: "field",
                spellcheck: "false"
              }, null, 512), [
                [
                  vModelText,
                  unref(st).s.siteUrl,
                  void 0,
                  { trim: true }
                ]
              ])
            ])
          ]),
          _cache[19] || (_cache[19] = createBaseVNode("p", { class: "mt-2 text-xs text-white/30" }, "Only change these for a test environment. Sign out and back in after changing the backend.", -1)),
          createBaseVNode("button", {
            type: "button",
            class: "mt-3 text-xs text-emerald-300/60 hover:text-emerald-300",
            onClick: _cache[7] || (_cache[7] = ($event) => unref(dd).app.openExternal(unref(st).s.siteUrl))
          }, [
            createVNode(unref(ExternalLink), { class: "inline h-3 w-3 align-[-1px]" }),
            _cache[16] || (_cache[16] = createTextVNode(" Open website", -1))
          ])
        ])) : createCommentVNode("", true)
      ]);
    };
  }
});
const bgUrl = "" + new URL("bg.webp", import.meta.url).href;
const _hoisted_1$4 = { class: "boot-card" };
const _hoisted_2$4 = { class: "mt-8 w-72" };
const _hoisted_3$4 = { class: "flex items-center justify-between text-xs" };
const _hoisted_4$3 = {
  key: 0,
  class: "font-mono text-white/40"
};
const _hoisted_5$2 = { class: "boot-bar mt-2" };
const _hoisted_6$1 = {
  key: 0,
  class: "mt-6 w-80 text-center"
};
const _hoisted_7$1 = { class: "text-xs leading-relaxed text-white/55" };
const _hoisted_8$1 = ["title"];
const _hoisted_9$1 = { class: "mt-4 flex items-center justify-center gap-2" };
const _hoisted_10$1 = ["disabled"];
const _hoisted_11$1 = { class: "absolute bottom-5 left-0 right-0 text-center text-[11px] text-white/25" };
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "BootScreen",
  emits: ["done"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const upd = useUpdate();
    const phase = ref("checking");
    const detail = ref("Starting");
    const percent = ref(null);
    const errorDetail = ref("");
    const retrying = ref(false);
    const leaving = ref(false);
    let finishTimer = null;
    let installTimer = null;
    function finish(delay = 700) {
      if (finishTimer) return;
      finishTimer = setTimeout(() => {
        leaving.value = true;
        setTimeout(() => emit("done"), 420);
      }, delay);
    }
    function cancelFinish() {
      if (finishTimer) {
        clearTimeout(finishTimer);
        finishTimer = null;
      }
      leaving.value = false;
    }
    const blockedHint = computed(
      () => upd.gate.reason === "update" ? "This version can no longer be used. The update could not be downloaded, check your connection and retry." : "CrackedClient-TheIsle needs to reach the update server to start. Check your internet connection and retry."
    );
    watch(() => upd.update, (u) => {
      switch (u.status) {
        case "checking":
          if (phase.value !== "blocked") {
            phase.value = "checking";
            detail.value = "Starting";
          }
          break;
        case "available":
          cancelFinish();
          phase.value = "downloading";
          detail.value = `Downloading required update ${u.version}`;
          percent.value = 0;
          break;
        case "downloading":
          cancelFinish();
          phase.value = "downloading";
          detail.value = `Downloading required update ${u.version}`;
          percent.value = u.percent;
          break;
        case "ready":
          cancelFinish();
          phase.value = "installing";
          detail.value = `Installing version ${u.version}, restarting`;
          percent.value = 100;
          if (!installTimer) installTimer = setTimeout(() => void window.crackedClient.update.install(), 900);
          break;
        case "error":
          errorDetail.value = u.message;
          break;
      }
    }, { immediate: true, deep: true });
    watch(() => upd.gate, (g) => {
      retrying.value = false;
      if (g.ok) {
        if (phase.value === "downloading" || phase.value === "installing") return;
        phase.value = "done";
        detail.value = g.reason === "dev" ? "Development build" : `Ready · v${upd.info.version}`;
        finish(g.reason === "dev" ? 400 : 700);
        return;
      }
      cancelFinish();
      if (g.reason === "checking") {
        phase.value = "checking";
        detail.value = "Starting";
      } else if (g.reason === "offline") {
        phase.value = "blocked";
        detail.value = "Update server not reachable";
        errorDetail.value = g.message || "";
      } else if (g.reason === "disabled") {
        phase.value = "blocked";
        detail.value = "Not available yet";
        errorDetail.value = g.message || "CrackedClient-TheIsle is not released yet.";
      } else if (g.reason === "update") {
        if (upd.update.status === "error") {
          phase.value = "blocked";
          detail.value = `Update ${g.message || ""} required`;
          errorDetail.value = upd.update.message;
        } else if (phase.value !== "downloading" && phase.value !== "installing") {
          phase.value = "downloading";
          detail.value = `Update ${g.message || ""} required, downloading`;
          percent.value = 0;
        }
      }
    }, { immediate: true, deep: true });
    watch(() => upd.update.status === "error" && upd.gate.reason === "update", (blocked) => {
      if (blocked) {
        phase.value = "blocked";
        detail.value = `Update ${upd.gate.message || ""} required`;
        errorDetail.value = upd.update.status === "error" ? upd.update.message : "";
      }
    });
    async function retry() {
      retrying.value = true;
      errorDetail.value = "";
      phase.value = "checking";
      detail.value = "Starting";
      try {
        await window.crackedClient.update.retry();
      } catch {
      }
      setTimeout(() => {
        if (retrying.value) {
          retrying.value = false;
          if (!upd.gate.ok) phase.value = "blocked";
        }
      }, 8e3);
    }
    const quit = () => window.crackedClient.app.quit();
    onBeforeUnmount(() => {
      if (finishTimer) clearTimeout(finishTimer);
      if (installTimer) clearTimeout(installTimer);
    });
    const barWidth = computed(() => phase.value === "downloading" || phase.value === "installing" ? `${percent.value ?? 0}%` : phase.value === "done" ? "100%" : "0%");
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["boot", { "boot-leave": leaving.value }])
      }, [
        createBaseVNode("div", {
          class: "boot-art",
          style: normalizeStyle({ backgroundImage: `url(${unref(bgUrl)})` })
        }, null, 4),
        _cache[3] || (_cache[3] = createBaseVNode("div", { class: "boot-glow" }, null, -1)),
        _cache[4] || (_cache[4] = createBaseVNode("div", { class: "boot-grid" }, null, -1)),
        createBaseVNode("div", _hoisted_1$4, [
          createBaseVNode("div", {
            class: normalizeClass(["boot-ring", { "boot-ring-spin": phase.value === "checking" || phase.value === "downloading" || phase.value === "installing", "boot-ring-ok": phase.value === "done", "boot-ring-warn": phase.value === "failed" || phase.value === "blocked" }])
          }, [..._cache[0] || (_cache[0] = [
            createStaticVNode('<svg class="h-14 w-14" viewBox="0 0 512 512" fill="none"><path d="M392 178 L256 100 L120 178 L120 334 L256 412 L392 334" stroke="#8b5cf6" stroke-width="66" stroke-linejoin="round" stroke-linecap="round"></path><path d="M70 214 L150 236 L132 268 L214 262 L190 306 L300 268 L236 270 L262 226 L176 230 L196 196 Z" fill="#4cc9e0" stroke="#0b0912" stroke-width="16"></path></svg>', 1)
          ])], 2),
          _cache[1] || (_cache[1] = createBaseVNode("div", { class: "mt-6 font-display text-4xl leading-none text-white", style: { "letter-spacing": ".08em" } }, "CrackedClient-TheIsle", -1)),
          _cache[2] || (_cache[2] = createBaseVNode("div", { class: "mt-2 text-[11px] uppercase tracking-[0.35em] text-white/30" }, "Evrima", -1)),
          createBaseVNode("div", _hoisted_2$4, [
            createBaseVNode("div", _hoisted_3$4, [
              createBaseVNode("span", {
                class: normalizeClass(["text-white/70", { "text-emerald-300": phase.value === "done", "text-amber-300": phase.value === "failed" || phase.value === "blocked" }])
              }, toDisplayString(detail.value), 3),
              percent.value !== null && phase.value !== "done" ? (openBlock(), createElementBlock("span", _hoisted_4$3, toDisplayString(percent.value) + "%", 1)) : createCommentVNode("", true)
            ]),
            createBaseVNode("div", _hoisted_5$2, [
              createBaseVNode("div", {
                class: normalizeClass(["boot-bar-fill", { "boot-bar-indeterminate": phase.value === "checking" }]),
                style: normalizeStyle({ width: barWidth.value })
              }, null, 6)
            ])
          ]),
          phase.value === "blocked" ? (openBlock(), createElementBlock("div", _hoisted_6$1, [
            createBaseVNode("div", _hoisted_7$1, toDisplayString(blockedHint.value), 1),
            errorDetail.value ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: "mt-2 truncate font-mono text-[10px] text-white/30",
              title: errorDetail.value
            }, toDisplayString(errorDetail.value), 9, _hoisted_8$1)) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_9$1, [
              createBaseVNode("button", {
                type: "button",
                class: "btn !px-4 !py-1.5 text-xs",
                disabled: retrying.value,
                onClick: retry
              }, toDisplayString(retrying.value ? "Retrying…" : "Retry"), 9, _hoisted_10$1),
              createBaseVNode("button", {
                type: "button",
                class: "btn btn-ghost !px-4 !py-1.5 text-xs",
                onClick: quit
              }, "Quit")
            ])
          ])) : createCommentVNode("", true)
        ]),
        createBaseVNode("div", _hoisted_11$1, "v" + toDisplayString(unref(upd).info.version), 1)
      ], 2);
    };
  }
});
const BootScreen = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-d6176365"]]);
const _hoisted_1$3 = { class: "mx-auto max-w-5xl animate-fade-in" };
const _hoisted_2$3 = { class: "panel relative overflow-hidden" };
const _hoisted_3$3 = {
  key: 0,
  class: "relative h-56 w-full overflow-hidden"
};
const _hoisted_4$2 = ["src"];
const _hoisted_5$1 = { class: "p-6" };
const _hoisted_6 = { class: "mb-2 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em]" };
const _hoisted_7 = { class: "text-white/30" };
const _hoisted_8 = { class: "inline-flex items-center gap-1 text-white/30" };
const _hoisted_9 = { class: "font-display text-4xl leading-none tracking-wide text-white" };
const _hoisted_10 = { class: "mt-2 text-sm text-white/55" };
const _hoisted_11 = {
  key: 0,
  class: "mt-3 flex items-center gap-2 text-xs text-white/40"
};
const _hoisted_12 = ["src"];
const _hoisted_13 = {
  key: 1,
  class: "flex items-center gap-2 text-sm text-white/40"
};
const _hoisted_14 = ["innerHTML"];
const _hoisted_15 = { class: "mt-6 border-t border-white/5 pt-4" };
const _hoisted_16 = { class: "mb-6 flex items-end justify-between" };
const _hoisted_17 = {
  key: 0,
  class: "mb-4 border border-red-500/20 bg-red-500/5 px-3 py-2 text-sm text-red-300"
};
const _hoisted_18 = {
  key: 1,
  class: "text-sm text-white/40"
};
const _hoisted_19 = {
  key: 2,
  class: "flex flex-col items-center py-16 text-center"
};
const _hoisted_20 = { class: "flex flex-col gap-4" };
const _hoisted_21 = ["onClick"];
const _hoisted_22 = { class: "relative h-52 overflow-hidden" };
const _hoisted_23 = ["src", "alt"];
const _hoisted_24 = {
  key: 1,
  class: "flex h-full items-center justify-center"
};
const _hoisted_25 = { class: "absolute right-3 top-3 text-[10px] font-semibold uppercase tracking-[0.06em] text-white/50" };
const _hoisted_26 = { class: "relative p-5" };
const _hoisted_27 = { class: "text-[10px] font-bold uppercase tracking-[0.1em] text-white/30" };
const _hoisted_28 = { class: "mt-2 text-2xl font-bold leading-tight text-white" };
const _hoisted_29 = { class: "mt-2 text-sm leading-6 text-white/45" };
const _hoisted_30 = { class: "mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-white/30 transition group-hover:text-white/60" };
const _hoisted_31 = {
  key: 0,
  class: "mt-2 flex items-end justify-between"
};
const _hoisted_32 = { class: "text-xs text-white/25" };
const _hoisted_33 = ["onClick"];
const _hoisted_34 = { class: "relative h-36 overflow-hidden sm:h-full" };
const _hoisted_35 = ["src", "alt"];
const _hoisted_36 = {
  key: 1,
  class: "flex h-full items-center justify-center"
};
const _hoisted_37 = { class: "relative flex flex-col p-4" };
const _hoisted_38 = { class: "flex items-center justify-between gap-2" };
const _hoisted_39 = { class: "text-[10px] font-bold uppercase tracking-[0.1em] text-white/30" };
const _hoisted_40 = { class: "inline-flex items-center gap-1 text-[10px] text-white/25" };
const _hoisted_41 = { class: "mt-1.5 text-lg font-bold leading-snug text-white" };
const _hoisted_42 = { class: "mt-1.5 line-clamp-2 text-sm leading-6 text-white/40" };
const _hoisted_43 = { class: "mt-auto flex items-center gap-2 pt-3 text-xs font-semibold uppercase tracking-[0.06em] text-white/25 transition group-hover:text-white/60" };
const _hoisted_44 = ["disabled"];
const PER_PAGE = 8;
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "NewsView",
  setup(__props) {
    const st = useSettings();
    const dd = window.crackedClient;
    const featured = ref([]);
    const archive = ref([]);
    const archiveTotal = ref(0);
    const archivePages = ref(0);
    const page = ref(1);
    const loading = ref(false);
    const loadingMore = ref(false);
    const error = ref("");
    const current = ref(null);
    const detailLoading = ref(false);
    const ACCENT = {
      amber: { badge: "rgba(245, 158, 11, 0.9)", glow: "rgba(245, 158, 11, 0.16)", text: "#e2b06b" },
      emerald: { badge: "rgba(16, 185, 129, 0.9)", glow: "rgba(16, 185, 129, 0.16)", text: "#6ee7b7" },
      sky: { badge: "rgba(14, 165, 233, 0.9)", glow: "rgba(14, 165, 233, 0.16)", text: "#7cc4f2" },
      red: { badge: "rgba(239, 68, 68, 0.9)", glow: "rgba(239, 68, 68, 0.16)", text: "#e0776b" },
      violet: { badge: "rgba(139, 92, 246, 0.9)", glow: "rgba(139, 92, 246, 0.16)", text: "#b79cf5" }
    };
    const accent = (a) => ACCENT[a] || ACCENT.emerald;
    const accentColor = (a) => accent(a).text;
    function resolveImage(p) {
      if (!p) return null;
      if (/^https?:\/\//i.test(p)) return p;
      return assetUrl(p);
    }
    function fmtDate(iso) {
      if (!iso) return "";
      return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    }
    const api = () => "";
    const getJson = (pathname) => dd.publicGet(pathname);
    async function load() {
      loading.value = true;
      error.value = "";
      page.value = 1;
      try {
        const [f, a] = await Promise.all([
          getJson(`${api()}/news?featured=true&limit=2`),
          getJson(`${api()}/news?featured=false&page=1&limit=${PER_PAGE}`)
        ]);
        featured.value = f.articles || [];
        archive.value = a.articles || [];
        archiveTotal.value = a.total || 0;
        archivePages.value = a.totalPages || 0;
      } catch (e) {
        error.value = `Could not load news (${e.message}).`;
      } finally {
        loading.value = false;
      }
    }
    async function loadMore() {
      if (loadingMore.value || page.value >= archivePages.value) return;
      loadingMore.value = true;
      try {
        const next = page.value + 1;
        const data = await getJson(`${api()}/news?featured=false&page=${next}&limit=${PER_PAGE}`);
        archive.value = [...archive.value, ...data.articles || []];
        page.value = next;
      } catch (e) {
        error.value = `Could not load more news (${e.message}).`;
      } finally {
        loadingMore.value = false;
      }
    }
    async function open(a) {
      current.value = a;
      detailLoading.value = true;
      try {
        const data = await getJson(`${api()}/news/${encodeURIComponent(a.slug)}`);
        if (current.value?.slug === a.slug) current.value = { ...a, ...data.article };
      } catch (e) {
        error.value = `Could not load the article (${e.message}).`;
      } finally {
        detailLoading.value = false;
      }
    }
    const empty2 = computed(() => !loading.value && !featured.value.length && !archive.value.length);
    onMounted(load);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        current.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
          createBaseVNode("button", {
            type: "button",
            class: "mb-4 inline-flex items-center gap-1.5 text-xs text-white/50 hover:text-white",
            onClick: _cache[0] || (_cache[0] = ($event) => current.value = null)
          }, [
            createVNode(unref(ArrowLeft), { class: "h-3.5 w-3.5" }),
            _cache[2] || (_cache[2] = createTextVNode(" All news ", -1))
          ]),
          createBaseVNode("article", _hoisted_2$3, [
            _cache[7] || (_cache[7] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
            resolveImage(current.value.image) ? (openBlock(), createElementBlock("div", _hoisted_3$3, [
              createBaseVNode("img", {
                src: resolveImage(current.value.image),
                class: "h-full w-full object-cover",
                alt: ""
              }, null, 8, _hoisted_4$2),
              _cache[3] || (_cache[3] = createBaseVNode("div", { class: "absolute inset-0 bg-gradient-to-t from-steel-950 via-steel-950/40 to-transparent" }, null, -1))
            ])) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_5$1, [
              createBaseVNode("div", _hoisted_6, [
                createBaseVNode("span", {
                  style: normalizeStyle({ color: accentColor(current.value.accent) })
                }, toDisplayString(current.value.category), 5),
                createBaseVNode("span", _hoisted_7, toDisplayString(fmtDate(current.value.publishedAt)), 1),
                createBaseVNode("span", _hoisted_8, [
                  createVNode(unref(Clock), { class: "h-3 w-3" }),
                  createTextVNode(" " + toDisplayString(current.value.readTime), 1)
                ])
              ]),
              createBaseVNode("h1", _hoisted_9, toDisplayString(current.value.title), 1),
              createBaseVNode("p", _hoisted_10, toDisplayString(current.value.excerpt), 1),
              current.value.author ? (openBlock(), createElementBlock("div", _hoisted_11, [
                current.value.author.avatar ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: current.value.author.avatar,
                  class: "h-5 w-5 object-cover",
                  alt: ""
                }, null, 8, _hoisted_12)) : createCommentVNode("", true),
                createTextVNode(" " + toDisplayString(current.value.author.username), 1)
              ])) : createCommentVNode("", true),
              _cache[6] || (_cache[6] = createBaseVNode("div", { class: "divider my-5" }, null, -1)),
              detailLoading.value ? (openBlock(), createElementBlock("div", _hoisted_13, [
                createVNode(unref(RefreshCw), { class: "h-4 w-4 animate-spin" }),
                _cache[4] || (_cache[4] = createTextVNode(" Loading article", -1))
              ])) : (openBlock(), createElementBlock("div", {
                key: 2,
                class: "news-content",
                innerHTML: current.value.content || ""
              }, null, 8, _hoisted_14)),
              createBaseVNode("div", _hoisted_15, [
                createBaseVNode("button", {
                  type: "button",
                  class: "btn btn-ghost text-xs",
                  onClick: _cache[1] || (_cache[1] = ($event) => unref(dd).app.openExternal(`${unref(st).s.siteUrl.replace(/\/+$/, "")}/news/${current.value.slug}`))
                }, [
                  createVNode(unref(ExternalLink), { class: "h-3.5 w-3.5" }),
                  _cache[5] || (_cache[5] = createTextVNode(" Open on dinoden.gg ", -1))
                ])
              ])
            ])
          ])
        ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          createBaseVNode("div", _hoisted_16, [
            _cache[9] || (_cache[9] = createBaseVNode("div", null, [
              createBaseVNode("div", { class: "flex items-center gap-3" }, [
                createBaseVNode("div", { class: "h-px w-10 bg-gradient-to-r from-emerald-500/50 to-transparent" }),
                createBaseVNode("p", { class: "text-xs font-bold uppercase tracking-[0.14em] text-emerald-400/60" }, "News & Updates")
              ]),
              createBaseVNode("h1", { class: "panel-title mt-2 text-3xl" }, "Latest from The Dino Den")
            ], -1)),
            createBaseVNode("button", {
              type: "button",
              class: "btn btn-ghost !px-2 !py-1.5 text-xs",
              onClick: load
            }, [
              createVNode(unref(RefreshCw), {
                class: normalizeClass(["h-3.5 w-3.5", { "animate-spin": loading.value }])
              }, null, 8, ["class"]),
              _cache[8] || (_cache[8] = createTextVNode(" Refresh", -1))
            ])
          ]),
          error.value ? (openBlock(), createElementBlock("div", _hoisted_17, toDisplayString(error.value), 1)) : createCommentVNode("", true),
          loading.value && empty2.value ? (openBlock(), createElementBlock("div", _hoisted_18, "Loading news…")) : empty2.value && !error.value ? (openBlock(), createElementBlock("div", _hoisted_19, [
            createVNode(unref(Image), { class: "mb-3 h-12 w-12 text-white/10" }),
            _cache[10] || (_cache[10] = createBaseVNode("p", { class: "text-lg font-bold text-white/25" }, "No news yet", -1)),
            _cache[11] || (_cache[11] = createBaseVNode("p", { class: "text-sm text-white/15" }, "Check back soon for updates", -1))
          ])) : createCommentVNode("", true),
          createBaseVNode("div", _hoisted_20, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(featured.value, (a) => {
              return openBlock(), createElementBlock("button", {
                key: "f" + a.id,
                type: "button",
                class: "news-card group relative block w-full overflow-hidden text-left",
                onClick: ($event) => open(a)
              }, [
                createBaseVNode("div", {
                  class: "pointer-events-none absolute inset-0 transition-opacity group-hover:opacity-100",
                  style: normalizeStyle({ background: `linear-gradient(135deg, ${accent(a.accent).glow}, transparent 60%)`, opacity: 0.6 })
                }, null, 4),
                createBaseVNode("div", _hoisted_22, [
                  resolveImage(a.image) ? (openBlock(), createElementBlock("img", {
                    key: 0,
                    src: resolveImage(a.image),
                    alt: a.title,
                    class: "absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  }, null, 8, _hoisted_23)) : (openBlock(), createElementBlock("div", _hoisted_24, [
                    createVNode(unref(Image), { class: "h-14 w-14 text-white/10" })
                  ])),
                  _cache[12] || (_cache[12] = createBaseVNode("div", { class: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" }, null, -1)),
                  createBaseVNode("span", {
                    class: "news-badge absolute left-3 top-3",
                    style: normalizeStyle({ background: accent(a.accent).badge })
                  }, toDisplayString(a.category), 5),
                  createBaseVNode("span", _hoisted_25, toDisplayString(a.readTime), 1)
                ]),
                createBaseVNode("div", _hoisted_26, [
                  createBaseVNode("p", _hoisted_27, toDisplayString(fmtDate(a.publishedAt)), 1),
                  createBaseVNode("h2", _hoisted_28, toDisplayString(a.title), 1),
                  createBaseVNode("p", _hoisted_29, toDisplayString(a.excerpt), 1),
                  createBaseVNode("div", _hoisted_30, [
                    _cache[13] || (_cache[13] = createBaseVNode("span", null, "Read more", -1)),
                    createVNode(unref(ArrowRight), { class: "h-3.5 w-3.5 transition group-hover:translate-x-0.5" })
                  ])
                ])
              ], 8, _hoisted_21);
            }), 128)),
            archive.value.length ? (openBlock(), createElementBlock("div", _hoisted_31, [
              _cache[14] || (_cache[14] = createBaseVNode("div", null, [
                createBaseVNode("div", { class: "flex items-center gap-3" }, [
                  createBaseVNode("div", { class: "h-px w-8 bg-gradient-to-r from-emerald-500/50 to-transparent" }),
                  createBaseVNode("p", { class: "text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-400/60" }, "Archive")
                ]),
                createBaseVNode("h2", { class: "mt-1 text-xl font-bold text-white" }, "More Updates")
              ], -1)),
              createBaseVNode("p", _hoisted_32, toDisplayString(archiveTotal.value) + " articles", 1)
            ])) : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList(archive.value, (a) => {
              return openBlock(), createElementBlock("button", {
                key: a.id,
                type: "button",
                class: "news-card group relative grid w-full overflow-hidden text-left sm:grid-cols-[220px_minmax(0,1fr)]",
                onClick: ($event) => open(a)
              }, [
                createBaseVNode("div", {
                  class: "pointer-events-none absolute inset-0 transition-opacity group-hover:opacity-100",
                  style: normalizeStyle({ background: `linear-gradient(135deg, ${accent(a.accent).glow}, transparent 60%)`, opacity: 0.4 })
                }, null, 4),
                createBaseVNode("div", _hoisted_34, [
                  resolveImage(a.image) ? (openBlock(), createElementBlock("img", {
                    key: 0,
                    src: resolveImage(a.image),
                    alt: a.title,
                    class: "absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  }, null, 8, _hoisted_35)) : (openBlock(), createElementBlock("div", _hoisted_36, [
                    createVNode(unref(Image), { class: "h-10 w-10 text-white/10" })
                  ])),
                  _cache[15] || (_cache[15] = createBaseVNode("div", { class: "absolute inset-0 bg-gradient-to-r from-transparent to-steel-950/70" }, null, -1)),
                  createBaseVNode("span", {
                    class: "news-badge absolute left-3 top-3",
                    style: normalizeStyle({ background: accent(a.accent).badge })
                  }, toDisplayString(a.category), 5)
                ]),
                createBaseVNode("div", _hoisted_37, [
                  createBaseVNode("div", _hoisted_38, [
                    createBaseVNode("p", _hoisted_39, toDisplayString(fmtDate(a.publishedAt)), 1),
                    createBaseVNode("span", _hoisted_40, [
                      createVNode(unref(Clock), { class: "h-3 w-3" }),
                      createTextVNode(" " + toDisplayString(a.readTime), 1)
                    ])
                  ]),
                  createBaseVNode("h3", _hoisted_41, toDisplayString(a.title), 1),
                  createBaseVNode("p", _hoisted_42, toDisplayString(a.excerpt), 1),
                  createBaseVNode("div", _hoisted_43, [
                    _cache[16] || (_cache[16] = createBaseVNode("span", null, "Read more", -1)),
                    createVNode(unref(ArrowRight), { class: "h-3.5 w-3.5 transition group-hover:translate-x-0.5" })
                  ])
                ])
              ], 8, _hoisted_33);
            }), 128)),
            page.value < archivePages.value ? (openBlock(), createElementBlock("button", {
              key: 1,
              type: "button",
              class: "btn btn-ghost mx-auto mt-2",
              disabled: loadingMore.value,
              onClick: loadMore
            }, [
              loadingMore.value ? (openBlock(), createBlock(unref(RefreshCw), {
                key: 0,
                class: "h-4 w-4 animate-spin"
              })) : createCommentVNode("", true),
              _cache[17] || (_cache[17] = createTextVNode(" Load more ", -1))
            ], 8, _hoisted_44)) : createCommentVNode("", true)
          ])
        ], 64))
      ]);
    };
  }
});
const NewsView = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-04c2487c"]]);
const _hoisted_1$2 = { class: "mx-auto flex h-full max-w-4xl flex-col animate-fade-in" };
const _hoisted_2$2 = { class: "mb-4" };
const _hoisted_3$2 = { class: "mt-1 text-xs text-white/40" };
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "QuestsView",
  setup(__props) {
    const st = useSettings();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$2, [
        createBaseVNode("div", _hoisted_2$2, [
          _cache[0] || (_cache[0] = createBaseVNode("div", { class: "eyebrow" }, "In-game tracker", -1)),
          _cache[1] || (_cache[1] = createBaseVNode("h1", { class: "panel-title mt-1 text-3xl" }, "Quests", -1)),
          createBaseVNode("p", _hoisted_3$2, "Same quests as dinoden.gg/quests. Tick what the in-game tracker shows, reorder by dragging, and claim rewards. In game: " + toDisplayString(unref(st).s.hotkeys.quests?.label ?? "no key set") + ".", 1)
        ]),
        createVNode(QuestManager)
      ]);
    };
  }
});
const _hoisted_1$1 = { class: "mx-auto flex h-full max-w-4xl flex-col animate-fade-in" };
const _hoisted_2$1 = { class: "mb-4" };
const _hoisted_3$1 = { class: "mt-1 text-xs text-white/40" };
const _hoisted_4$1 = { class: "panel relative min-h-0 flex-1" };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "SocialView",
  setup(__props) {
    const st = useSettings();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("div", _hoisted_2$1, [
          _cache[0] || (_cache[0] = createBaseVNode("div", { class: "eyebrow" }, "Community", -1)),
          _cache[1] || (_cache[1] = createBaseVNode("h1", { class: "panel-title mt-1 text-3xl" }, "Friends & Messages", -1)),
          createBaseVNode("p", _hoisted_3$1, "Your dinoden.gg friends, private messages and the clan chat. In game: " + toDisplayString(unref(st).s.hotkeys.social?.label ?? "no key set") + ".", 1)
        ]),
        createBaseVNode("div", _hoisted_4$1, [
          _cache[2] || (_cache[2] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),
          createVNode(SocialHub)
        ])
      ]);
    };
  }
});
const _hoisted_1 = { class: "relative flex h-screen flex-col overflow-hidden bg-steel-950" };
const _hoisted_2 = { class: "relative z-10 flex min-h-0 flex-1" };
const _hoisted_3 = {
  key: 1,
  class: "flex flex-1 items-center justify-center text-white/30"
};
const _hoisted_4 = { class: "relative min-w-0 flex-1 overflow-y-auto p-6" };
const _hoisted_5 = { class: "pointer-events-none absolute right-4 top-4 z-20" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "App",
  setup(__props) {
    const view = ref("dashboard");
    const booting = ref(true);
    const upd = useUpdate();
    const gated = computed(() => booting.value || !upd.gate.ok);
    const authState = useAuthState();
    const st = useSettings();
    const live = useLive();
    const voice = useVoiceEngine();
    window.__dd = { voice, live, settings: st };
    const signedIn = computed(() => authState.auth.status === "signed-in");
    const denPage = computed(() => ["voice", "social", "quests", "news"].includes(view.value));
    watch(() => st.s.voice, (v) => {
      voice.mode.value = v.mode;
      voice.vadThreshold.value = v.vadThreshold;
      voice.pttReleaseDelayMs.value = v.pttReleaseDelayMs;
      voice.outputGain.value = v.outputGain;
      voice.micId.value = v.micId;
      voice.outputId.value = v.outputId;
    }, { deep: true, immediate: true });
    watch(voice.snapshot, (snap) => window.crackedClient.voice.publish(JSON.parse(JSON.stringify(snap))), { immediate: true });
    watch([() => live.self.server?.kind, () => signedIn.value], ([kind, ok]) => {
      if (kind === "den" || !kind) return;
      // Signed out, the sign-in page stays reachable from Settings (except on a server without voice).
      if (denPage.value && (ok || kind === "yellowtones")) view.value = "dashboard";
    }, { immediate: true });
    const onDen = computed(() => live.self.server?.kind === "den");
    let offTimer = null;
    watch([() => live.self.server?.kind, voice.status], ([kind, status]) => {
      if (kind === "unknown" && status !== "idle") {
        // Could be a short loss of the connection: wait a moment.
        if (!offTimer) offTimer = setTimeout(() => {
          offTimer = null;
          if (!onDen.value) voice.disconnect();
        }, 2e4);
        return;
      }
      clearTimeout(offTimer);
      offTimer = null;
      if (kind && kind !== "den" && status !== "idle") voice.disconnect();
    }, { immediate: true });
    watch(() => st.s.voice.autoConnect, (on, was) => {
      if (was && !on && voice.status.value !== "idle") voice.disconnect();
    });
    let clickCtx = null;
    function click(freq) {
      if (!st.s.voice.pttSounds) return;
      try {
        if (!clickCtx) clickCtx = new AudioContext();
        const o = clickCtx.createOscillator(), g = clickCtx.createGain();
        o.type = "sine";
        o.frequency.value = freq;
        g.gain.value = 1e-4;
        g.gain.exponentialRampToValueAtTime(0.08, clickCtx.currentTime + 0.01);
        g.gain.exponentialRampToValueAtTime(1e-4, clickCtx.currentTime + 0.09);
        o.connect(g);
        g.connect(clickCtx.destination);
        o.start();
        o.stop(clickCtx.currentTime + 0.1);
      } catch {
      }
    }
    onMounted(() => {
      window.crackedClient.voice.onPtt((down) => {
        if (st.s.voice.mode !== "ptt" || !voice.connected.value) return;
        if (down !== voice.pttDown.value) click(down ? 880 : 660);
        voice.setPtt(down);
      });
      window.crackedClient.voice.onCommand((cmd) => {
        if (cmd === "toggleMute") voice.setMicMuted(!voice.micMuted.value);
        else if (cmd === "toggleDeafen") voice.setDeafened(!voice.deafened.value);
        else if (cmd === "connect") void connectVoice();
        else if (cmd === "disconnect") voice.disconnect();
      });
    });
    async function connectVoice() {
      const token = await window.crackedClient.auth.token();
      if (!token || !onDen.value) return;
      await voice.connect({ backendUrl: st.s.backendUrl, token });
    }
    watch([() => signedIn.value, () => live.self.online, () => st.s.voice.autoConnect], ([ok, online, auto]) => {
      if (ok && online && auto && voice.status.value === "idle") void connectVoice();
      if (!ok && voice.status.value !== "idle") voice.disconnect();
    });
    if (signedIn.value && live.self.online && st.s.voice.autoConnect) void connectVoice();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", {
          class: "app-bg",
          style: normalizeStyle({ backgroundImage: `url(${unref(bgUrl)})` })
        }, null, 4),
        _cache[3] || (_cache[3] = createBaseVNode("div", { class: "app-bg-shade" }, null, -1)),
        createVNode(TitleBar, { class: "relative z-10" }),
        createBaseVNode("div", _hoisted_2, [
          gated.value ? (openBlock(), createBlock(BootScreen, {
            key: 0,
            onDone: _cache[0] || (_cache[0] = ($event) => booting.value = false)
          })) : createCommentVNode("", true),
          !unref(authState).loaded || !unref(st).ready ? (openBlock(), createElementBlock("div", _hoisted_3, "Loading…")) : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
            createVNode(Sidebar, {
              active: view.value,
              onNavigate: _cache[1] || (_cache[1] = ($event) => view.value = $event)
            }, null, 8, ["active"]),
            createBaseVNode("main", _hoisted_4, [
              denPage.value && !signedIn.value ? (openBlock(), createBlock(_sfc_main$c, { key: 20 })) : denPage.value && upd.gate.den?.message ? (openBlock(), createElementBlock("div", { key: 21, class: "panel relative p-5 text-sm text-white/60" }, "The Dino Den: " + toDisplayString(upd.gate.den.message), 1)) : view.value === "dashboard" ? (openBlock(), createBlock(_sfc_main$b, {
                key: 0,
                onNavigate: _cache[2] || (_cache[2] = ($event) => view.value = $event)
              })) : view.value === "news" ? (openBlock(), createBlock(NewsView, { key: 1 })) : view.value === "quests" ? (openBlock(), createBlock(_sfc_main$2, { key: 2 })) : view.value === "social" ? (openBlock(), createBlock(_sfc_main$1, { key: 3 })) : view.value === "voice" ? (openBlock(), createBlock(VoiceView, { key: 4 })) : view.value === "overlay" ? (openBlock(), createBlock(OverlayView, { key: 5 })) : view.value === "hotkeys" ? (openBlock(), createBlock(_sfc_main$7, { key: 6 })) : view.value === "settings" ? (openBlock(), createBlock(_sfc_main$5, { key: 8, onNavigate: ($event) => view.value = $event }, null, 8, ["onNavigate"])) : createCommentVNode("", true)
            ]),
            createBaseVNode("div", _hoisted_5, [
              createVNode(NotificationStack)
            ])
          ], 64))
        ])
      ]);
    };
  }
});
const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d690f5f0"]]);
createApp(App).mount("#app");
installTypingGuard();
