const MODS_CSS = `.md{display:flex;flex-direction:column;width:min(780px,94vw);max-height:84vh;font-size:14px;line-height:1.35;color:rgba(255,255,255,.8);font-variant-numeric:tabular-nums}
.md button{font:inherit;color:inherit;cursor:pointer}.md button:disabled{cursor:default;opacity:.4}
.md button:focus-visible{outline:2px solid #a78bfa;outline-offset:2px}
.md-head{display:flex;align-items:flex-start;gap:8px;padding:20px 20px 14px}
.md-head h2{margin:0;font-size:30px;line-height:1;font-weight:700;color:#fff}.md-head p{margin:6px 0 0;color:rgba(255,255,255,.62)}
.md-head div{flex:1;min-width:0}
.md-btn{flex:none;height:34px;padding:0 13px;border:1px solid rgba(167,139,250,.45);font-weight:600;color:#ddd4fb!important}.md-btn:hover:not(:disabled){background:rgba(167,139,250,.2)}
.md-btn.x{width:34px;padding:0;border-color:rgba(255,255,255,.16);font-size:20px;line-height:1}
.md-list{flex:1;min-height:0;overflow-y:auto;margin:0;padding:0 20px;list-style:none;border-top:1px solid rgba(255,255,255,.09)}
.md-list li{display:flex;align-items:center;gap:16px;padding:14px 0;border-bottom:1px solid rgba(255,255,255,.09)}
.md-main{flex:1;min-width:0}
.md-main h3{display:flex;align-items:baseline;flex-wrap:wrap;gap:3px 9px;margin:0;font-size:17px;font-weight:700;color:#fff}
.md-main h3 small{font-size:12.5px;font-weight:500;color:rgba(255,255,255,.5)}
.md-main p{margin:2px 0 0}.md-main p.bad{color:#fca5a5}.md-main p.warn{color:#fcd34d}
.md li.off h3,.md li.off p{color:rgba(255,255,255,.5)}
.md-parts{font-size:13px;color:rgba(255,255,255,.55)}.md-parts b{font-weight:600;color:#c4b5fd}
.md-state{flex:none;width:96px;text-align:right;font-weight:600;color:rgba(255,255,255,.55)}.md-state.on{color:#86efac}.md-state.bad{color:#fca5a5}.md-state.warn{color:#fcd34d}
.md-sw{position:relative;flex:none;width:44px;height:24px;border-radius:12px;background:rgba(255,255,255,.2);transition:background .15s}
.md-sw::after{content:"";position:absolute;top:4px;left:4px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .15s}
.md-sw[aria-checked=true]{background:#8b5cf6}.md-sw[aria-checked=true]::after{transform:translateX(20px)}
.md-note{display:flex;align-items:center;gap:14px;margin:0 20px 14px;padding:10px 12px;border-left:3px solid #fcd34d;background:rgba(251,191,36,.1);color:#fff}.md-note span{flex:1}.md-note.bad{border-color:#f87171;background:rgba(248,113,113,.12)}
.md-foot{display:flex;align-items:center;gap:14px;padding:14px 20px 18px;font-size:13px;color:rgba(255,255,255,.55)}.md-foot span{flex:1}`;
document.head.append(Object.assign(document.createElement("style"), { textContent: MODS_CSS }));
/** The mods in the folder of the client: which are there, on and off, start them again. */
const ModsPanel = /* @__PURE__ */ defineComponent({
  __name: "ModsPanel",
  emits: ["close"],
  setup(_props, { emit }) {
    const h = pkEl, api = window.crackedClient.mods, state = ref(null), working = ref(""), failed = ref("");
    let timer = null;
    const get = async () => {
      if (!working.value) state.value = await api.list().catch(() => state.value);
    };
    async function run(what, f) {
      if (working.value) return;
      working.value = what;
      failed.value = "";
      try {
        state.value = await f();
      } catch (e) {
        failed.value = e.message.replace(/^Error invoking remote method '[^']*': (Error: )?/, "");
      }
      working.value = "";
    }
    onMounted(() => {
      void get();
      timer = setInterval(get, 1500);
    });
    onBeforeUnmount(() => clearInterval(timer));
    const button = (cls, kids, onClick, key, more) => createBaseVNode("button", { type: "button", class: cls, onClick, key, ...more }, kids);
    const isWorking = (m) => working.value === m.id || working.value === "*" && m.on && !m.unknown;
    const stands = (m) => isWorking(m) ? ["Working\u2026", ""] : m.unknown ? ["Not used", "warn"] : m.stuck ? ["Waits for the client", "warn"] : !m.on ? ["Off", ""] : m.problems.length ? ["Problem", "bad"] : m.parts.some((p) => p.active) ? ["Running", "on"] : ["Ready", ""];
    const row = (m) => {
      const [text, cls] = stands(m), idle = m.on && !m.problems.length ? m.parts.filter((p) => !p.active) : [];
      const taken = idle.filter((p) => p.one && state.value.mods.some((o) => o.id !== m.id && o.parts.some((x) => x.id === p.id && x.active))), later = idle.filter((p) => !p.one);
      return h("li", m.on && !m.unknown ? "" : "off", [
        h("div", "md-main", [
          h("h3", "", [createTextVNode(m.title), h("small", "", [m.title === m.name ? "" : m.name, m.version && "v" + m.version, m.author && "by " + m.author].filter(Boolean).join(", "))]),
          ...m.description ? [h("p", "", m.description, "text")] : [],
          ...m.unknown ? [h("p", "warn", `The client finds nothing to load in it${m.files ? ` (${m.files})` : ""}.`, "unknown")] : [h("p", "md-parts", ["Changes: ", ...m.parts.flatMap((p, i) => [i ? ", " : "", h("b", "", p.label, p.id)])].map((x) => typeof x === "string" ? createTextVNode(x) : x), "parts")],
          ...m.problems.map((t, i) => h("p", "bad", t, "bad" + i)),
          ...taken.length ? [h("p", "md-parts", `${taken.map((p) => p.label).join(", ")}: another mod is in use.`, "taken")] : [],
          ...later.length && later.length < m.parts.length ? [h("p", "md-parts", `${later.map((p) => p.label).join(", ")}: starts when it is opened.`, "later")] : []
        ]),
        h("span", "md-state " + cls, text),
        button("md-btn", "Restart", () => run(m.id, () => api.restart(m.id)), "again", { disabled: !m.on || m.unknown || !!working.value, "aria-label": "Restart " + m.title }),
        button("md-sw", "", () => run(m.id, () => api.set(m.id, !m.on)), "switch", { role: "switch", "aria-checked": m.on && !m.unknown, "aria-label": m.title, title: m.on ? "Turn off" : "Turn on", disabled: m.unknown || !!working.value })
      ], m.id);
    };
    return () => {
      const s = state.value, l = s?.mods || [], usable = l.filter((m) => !m.unknown), on = usable.filter((m) => m.on);
      return createBaseVNode("div", { class: "absolute inset-0 flex items-center justify-center bg-black/55", onMousedown: (e) => e.target === e.currentTarget && emit("close") }, [
        h("div", "panel md", [
          h("div", "md-head", [
            h("div", "", [h("h2", "", "Mods"), h("p", "", s ? `${l.length} installed, ${on.length} on` : "Looking\u2026")]),
            button("md-btn", "Restart all", () => run("*", () => api.restart(null)), "all", { disabled: !on.length || !!working.value }),
            button("md-btn x", "\u00d7", () => emit("close"), "x", { title: "Close (Esc)", "aria-label": "Close" })
          ], "head"),
          ...s?.restart ? [h("div", "md-note", [h("span", "", "A mod can only be stopped or started again together with the client. It restarts by itself after you close this menu."), button("md-btn", "Restart now", () => run("client", () => api.restartClient()), "client", { disabled: !!working.value })], "restart")] : [],
          ...failed.value ? [h("div", "md-note bad", [h("span", "", failed.value)], "failed")] : [],
          h("ul", "md-list", s && !l.length ? [h("li", "off", [h("p", "", "No mod is installed any more.")], "none")] : l.map(row), "list"),
          h("div", "md-foot", [h("span", "", "A mod is a folder in the mods folder of the client. New ones appear here by themselves."), button("md-btn", "Open folder", () => api.folder(), "folder")], "foot")
        ])
      ]);
    };
  }
});
