// The chat of the game in Italian, and an Italian line turned into English to paste into it. Works only with a mod that brings the translator (mods/<name>/translate/); without it nothing of this is shown or started. Usage: node chatita.mjs <src> (after rain, basemap, f1keys and friendsui)
import fs from "node:fs"; import path from "node:path"; import { createHash } from "node:crypto";
const S = process.argv[2], here = path.dirname(path.resolve(process.argv[1])), F = { main: "out/main/index.js", pre: "out/preload/index.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js", hub: "out/renderer/assets/SocialHub-Bs_qHbVL.js", idx: "out/renderer/assets/index-B4mhdEDq.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b) => { const c = T[k].split(a).length - 1; if (c !== 1) throw new Error(`chatita: ${k}: expected 1, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].replace(a, () => b); };
for (const k of ["main", "hub"]) {
  rep(k, '    catchRain: { type: "key", code: 21, label: "Y" },\n', '    catchRain: { type: "key", code: 21, label: "Y" },\n    chatWrite: { type: "key", code: 20, label: "T" },\n');
  rep(k, "    showRain: true,\n", "    showRain: true,\n    showChatIta: true,\n");
}
/* main */
const engine = JSON.parse(fs.readFileSync(path.join(here, "chatita-engine.json"), "utf8")).files;
const accountFile = path.join(here, "../../translate/account/account.cjs"), account = fs.existsSync(accountFile) ? createHash("sha256").update(fs.readFileSync(accountFile)).digest("hex") : "";
rep("main", "function registerIpc() {\n", fs.readFileSync(path.join(here, "chatita-part.js"), "utf8").replace(/\r/g, "").replace("const chatIta = new ChatIta();\n", () => "const chatIta = new ChatIta();\n" + fs.readFileSync(path.join(here, "chatcover-part.js"), "utf8").replace(/\r/g, "")).replace("__ENGINE__", () => JSON.stringify(engine, null, 2)).replace("__ACCOUNT__", account) + `function registerIpc() {
  const chatPage = (e) => !!e.sender && [mainWin, overlayWin].some((w) => w && !w.isDestroyed() && w.webContents === e.sender);
  electron.ipcMain.handle("chatita:has", (e) => chatPage(e) && !!chatIta.find());
  electron.ipcMain.handle("chatita:choose", (e, what) => chatPage(e) && chatIta.choose(what));
  electron.ipcMain.handle("chatita:tab", (e) => chatPage(e) && chatIta.switchTab());
  electron.ipcMain.on("chatita:scroll", (e, lines) => chatPage(e) && overlayMode === "write" && chatCover.scroll(Number(lines)));
  electron.ipcMain.handle("chatita:login", (e) => chatPage(e) && overlayMode === "write" && chatIta.login());
  electron.ipcMain.handle("chatita:english", (e, text) => chatPage(e) ? chatIta.toEnglish(text) : { ok: false });
  electron.ipcMain.handle("chatita:send", (e, italian, english) => chatPage(e) && overlayMode === "write" && chatIta.send(italian, english));
`);
rep("main", "rain: denRain.runtime() };", "rain: denRain.runtime(), chatIta: chatIta.runtime() };");
rep("main", '  sendAll("overlay:runtime", overlayRuntime());\n}\nconst SHIELD_QUIET_MS', '  sendAll("overlay:runtime", overlayRuntime());\n  void chatCover.sync();\n}\nconst SHIELD_QUIET_MS');
rep("main", '    uIOhook.on("mouseup",', '    uIOhook.on("wheel", (e) => chatCover.wheel(e));\n    uIOhook.on("keydown", (e) => chatIta.stray(e));\n    uIOhook.on("mouseup",');
// While the line goes to the game for a moment to press Tab there, it is not to come back too early.
rep("main", '    if (overlayMode === "none" || !overlayWin || overlayWin.isDestroyed()) return;\n    setTimeout(() => {\n      if (overlayMode === "none" || !overlayWin || overlayWin.isDestroyed() || overlayWin.isFocused()) return;', '    if (overlayMode === "none" || !overlayWin || overlayWin.isDestroyed()) return;\n    setTimeout(() => {\n      if (overlayMode === "none" || !overlayWin || overlayWin.isDestroyed() || overlayWin.isFocused() || chatIta.visiting) return;');
rep("main", '    if (overlayMode === "none" || !gameInFront) return void (this.tries = 0);', '    if (overlayMode === "none" || !gameInFront || chatIta.visiting) return void (this.tries = 0);');
rep("main", "    denRain.start();\n", "    denRain.start();\n    chatIta.start();\n");
rep("main", "    denRain.stop();\n", "    denRain.stop();\n    chatIta.stop();\n");
rep("main", '    if (this.matches(s.hotkeys.quests, e)) this.emit("quests");\n', '    if (this.matches(s.hotkeys.chatWrite, e)) this.emit("chatWrite");\n    if (this.matches(s.hotkeys.quests, e)) this.emit("quests");\n');
rep("main", '  hotkeys.on("quests", () => {\n', '  hotkeys.on("chatWrite", () => {\n    if (gameActive() && chatIta.mod && settings.get().overlay.enabled && settings.get().overlay.showChatIta !== false) toggleOverlayMode("write");\n  });\n  hotkeys.on("quests", () => {\n');
// What is typed in the panel does nothing else, like on the page of F1.
rep("main", '    const onSite = overlayMode === "crates" && e.type === "key";\n', '    const onSite = (overlayMode === "crates" || overlayMode === "write") && e.type === "key";\n');
// The Enter that closed the panel must be over before the game has the keyboard again.
rep("main", 'hotkeys.pressed.has("key:" + (UiohookKey.Escape ?? 1)) || [', 'hotkeys.pressed.has("key:" + (UiohookKey.Escape ?? 1)) || hotkeys.pressed.has("key:" + (UiohookKey.Enter ?? 28)) || [');
rep("pre", "  overlay: {\n", '  chatIta: {\n    has: () => electron.ipcRenderer.invoke("chatita:has"),\n    english: (text) => electron.ipcRenderer.invoke("chatita:english", text),\n    choose: (what) => electron.ipcRenderer.invoke("chatita:choose", what),\n    login: () => electron.ipcRenderer.invoke("chatita:login"),\n    tab: () => electron.ipcRenderer.invoke("chatita:tab"),\n    scroll: (lines) => electron.ipcRenderer.send("chatita:scroll", lines),\n    send: (italian, english) => electron.ipcRenderer.invoke("chatita:send", italian, english)\n  },\n  overlay: {\n');
/* overlay */
rep("ov", 'const CratesFrame = /* @__PURE__ */ defineComponent({', `/** Above the chat of the game, whatever the size of its window and where it was found in it. */
const chatItaAbove = (chat) => {
  const h = window.innerHeight, p = chat?.place || { x: 0, y: 0, s: 1 }, k = h / 1440 * p.s;
  // A chat high up in the window: never out of it.
  return { position: "absolute", left: Math.max(0, Math.min(window.innerWidth - 480, Math.round(p.x * h + 69 * k))) + "px", bottom: Math.max(0, Math.min(h - 240, Math.round(h - p.y * h - 1006 * k))) + "px", width: Math.max(480, Math.round(794 * k)) + "px", boxSizing: "border-box" };
};
const ChatItaNote = /* @__PURE__ */ defineComponent({
  __name: "ChatItaNote",
  props: { chat: Object },
  setup(props) {
    return () => {
      const c = props.chat, w = c.waiting, text = c.copied || c.failed || w?.text, say = c.copied ? "Copiato. Ora nel gioco: Invio, Ctrl+V, Invio" : c.failed ? "Non tradotto e non inviato. " + (c.key ? "Premi " + c.key + " per riprovare, il testo è ancora lì." : "") : w?.done ? "Pronto. " + (w.why || "Lo invio adesso.") : "Traduco, poi lo invio da solo.";
      return createVNode("div", { "data-chatnote": "", class: "text-white", style: { ...chatItaAbove(c), padding: "9px 12px", background: "rgba(13,10,22,0.94)", border: "1px solid var(--accent-border, rgba(139,92,246,0.4))", fontSize: "14px", lineHeight: 1.35 } }, !text ? "Traduzione ferma: " + c.error : [createVNode("b", { style: { display: "block", overflowWrap: "anywhere" } }, text), say]);
    };
  }
});
const ChatItaPanel = /* @__PURE__ */ defineComponent({
  __name: "ChatItaPanel",
  props: { chat: Object },
  emits: ["close"],
  setup(props, { emit }) {
    const it = ref(""), en = ref(""), busy = ref(false), note = ref(""), box = ref(null);
    /** The Italian that the English stands for. */
    let of = "", wait = null, turn = 0, old = "";
    const st = useSettings(), api = window.crackedClient.chatIta, clean = () => it.value.replace(/\\s+/g, " ").trim();
    async function translate() {
      clearTimeout(wait);
      const text = clean(), me = ++turn;
      if (!text) {
        en.value = of = note.value = "";
        busy.value = false;
        return;
      }
      busy.value = true;
      const r = await api.english(text).catch(() => ({ ok: false, message: "Traduzione non riuscita, riprova." }));
      if (me !== turn) return;
      busy.value = false;
      if (!r.ok) {
        note.value = r.message || "";
        return;
      }
      note.value = "";
      en.value = r.text;
      of = text;
    }
    function typed(e) {
      it.value = e.target.value;
      clearTimeout(wait);
      wait = setTimeout(translate, { pc: 350, web: 900 }[props.chat?.using] || 600);
    }
    function enter() {
      if (!clean()) return emit("close");
      // Closes at once: the translation is finished and sent while the player goes on.
      clearTimeout(wait);
      turn++;
      void api.send(clean(), of === clean() ? en.value : "");
    }
    onMounted(() => {
      const focus = () => box.value?.focus();
      focus();
      // What could not be translated before.
      if (props.chat?.draft) {
        it.value = old = props.chat.draft;
        void translate();
      }
      setTimeout(focus, 60);
      setTimeout(focus, 250);
    });
    onBeforeUnmount(() => clearTimeout(wait));
    // The key that opened the panel may still be held down.
    const held = (e) => e.repeat && it.value === old && e.key.length === 1 && e.preventDefault();
    const field = { boxSizing: "border-box", width: "100%", height: "42px", padding: "0 12px", border: "1px solid rgba(255,255,255,0.18)", background: "rgba(0,0,0,0.35)", color: "#fff", fontSize: "17px", outline: "none" }, label = { display: "block", margin: "8px 0 4px", fontSize: "13.5px", fontWeight: 600, color: "rgba(255,255,255,0.7)" };
    /** Tab: Local or Global in the game. The translator is chosen with the mouse only. */
    let away = false;
    const keys = (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        if (e.repeat || away) return;
        away = true;
        void api.tab().catch(() => false).then(() => {
          away = false;
          box.value?.focus();
        });
      } else if (e.key === "PageUp" || e.key === "PageDown") {
        e.preventDefault();
        api.scroll(e.key === "PageUp" ? -7 : 7);
      }
    };
    /** Chosen: is the own account ready, and how much of it is used. */
    const accountLine = () => {
      const a = props.chat?.using === "account" && props.chat.account;
      if (!a) return null;
      const text = !a.here ? a.name + " Code non è installato su questo PC. Intanto uso i servizi gratuiti." : a.signing ? "Completa l'accesso nel browser, poi torna qui." : !a.signed ? a.name + " non è collegato. Intanto uso i servizi gratuiti." : a.name + " collegato" + (a.plan ? ", piano " + a.plan[0].toUpperCase() + a.plan.slice(1) : "") + (a.use ? ". Limite del piano usato: " + a.use + "%" + (a.use >= 85 ? ", uso i servizi gratuiti" : "") : "");
      return createVNode("div", { "data-account": "", style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", marginTop: "10px", fontSize: "13.5px", color: a.signed ? "#86efac" : "rgba(255,255,255,0.75)" } }, [createVNode("span", null, text), a.here && !a.signed && !a.signing ? createVNode("button", { type: "button", tabindex: -1, class: "btn !px-3 !py-1 text-xs", style: { flex: "none" }, onClick: () => void api.login() }, "Accedi") : null]);
    };
    return () => createVNode("div", { class: "pointer-events-auto absolute inset-0 text-white", onMousedown: (e) => e.target === e.currentTarget && emit("close") }, [
      createVNode("div", { "data-chatita": "", onKeydownCapture: keys, onWheel: (e) => e.preventDefault(), style: { ...chatItaAbove(props.chat), padding: "12px 14px 14px", background: "rgba(15,11,26,0.97)", border: "1px solid rgba(139,92,246,0.5)", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" } }, [
        createVNode("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" } }, [createVNode("b", { style: { fontSize: "16px" } }, ["Scrivi in italiano ", createVNode("span", { "data-tab": "", style: { marginLeft: "6px", fontSize: "13px", fontWeight: 600, color: "#7fd3f0" } }, props.chat?.tab === 1 ? "Global" : "Local")]), props.chat?.choices.length ? createVNode("div", { role: "group", "aria-label": "Traduttore", style: { display: "flex", gap: "4px", marginLeft: "auto", marginRight: "12px" } }, props.chat.choices.map((v) => [v, { pc: "Sul PC", web: "Online" }[v] || props.chat.account?.name]).map(([v, name]) => createVNode("button", { type: "button", tabindex: -1, "aria-pressed": String(props.chat.using === v), style: { height: "28px", padding: "0 12px", fontSize: "13px", fontWeight: 600, color: props.chat.using === v ? "#fff" : "rgba(255,255,255,0.6)", background: props.chat.using === v ? "rgba(139,92,246,0.45)" : "rgba(255,255,255,0.07)" }, onClick: () => {
          void api.choose(v);
          box.value?.focus();
        } }, name))) : null, createVNode("button", { type: "button", tabindex: -1, class: "btn btn-ghost !px-3 !py-1 text-xs", onClick: () => emit("close") }, [createVNode(X, { class: "h-3.5 w-3.5" }), createTextVNode(" Esc")])]),
        accountLine(),
                createVNode("input", { id: "chatita-it", ref: box, type: "text", "aria-label": "Italiano", maxlength: 200, autocomplete: "off", spellcheck: "false", value: it.value, style: { ...field, marginTop: "10px" }, onInput: typed, onKeydown: (e) => e.key === "Enter" ? (e.preventDefault(), e.repeat || e.isComposing || enter()) : held(e) }),
        createVNode("label", { for: "chatita-en", style: label }, busy.value ? "Inglese, sto traducendo\\u2026" : "Inglese, puoi correggerlo"),
        createVNode("input", { id: "chatita-en", type: "text", maxlength: 400, autocomplete: "off", spellcheck: "false", value: en.value, style: { ...field, borderColor: "rgba(139,92,246,0.6)", opacity: busy.value ? 0.6 : 1 }, onInput: (e) => en.value = e.target.value, onKeydown: (e) => e.key === "Enter" && (e.preventDefault(), e.repeat || (en.value.trim() && !busy.value ? void api.send(of, en.value) : enter())) }),
        createVNode("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", marginTop: "10px", fontSize: "13.5px" } }, [
          createVNode("span", { style: { color: note.value ? "#fca5a5" : "rgba(255,255,255,0.7)" } }, note.value || (props.chat?.state === "ready" ? (st.s.general.chatPaste === false ? "Invio copia l'inglese. Poi nel gioco: Invio, Ctrl+V, Invio." : st.s.general.chatSend === false ? "Invio lo mette nella chat, un altro Invio lo spedisce. Tab: Local o Global." : "Invio chiude, traduce e spedisce da solo. Tab: Local o Global. Esc: scrivi tu nel gioco.") : props.chat?.state === "error" ? "Traduzione ferma: " + props.chat.error : "Il traduttore si sta avviando\\u2026")),
          createVNode("button", { type: "button", tabindex: -1, class: "btn !px-4 !py-2 text-sm", style: { flex: "none" }, disabled: !clean(), onClick: enter }, st.s.general.chatPaste === false ? "Copia" : st.s.general.chatSend === false ? "Metti in chat" : "Invia")
        ])
      ])
    ]);
  }
});
const CratesFrame = /* @__PURE__ */ defineComponent({`);
rep("ov", '    const chips = computed(() => [\n', '    const chatItaOn = ref(false);\n    void window.crackedClient.chatIta.has().then((v) => chatItaOn.value = v === true, () => {\n    });\n    const chips = computed(() => [\n      ...chatItaOn.value ? [{ key: "chatita", label: "Chat in italiano", get: () => st.s.overlay.showChatIta !== false, set: (v) => {\n        st.s.overlay.showChatIta = v;\n      } }] : [],\n');
rep("ov", "    // Until it is moved: top centre.\n", `    const showChatNote = computed(() => {
      const c = runtime.value.chatIta;
      return !!c && st.s.overlay.showChatIta !== false && mode.value === "none" && (!!c.copied || !!c.failed || !!c.waiting || c.state === "error" && c.open);
    });
    // Until it is moved: top centre.
`);
rep("ov", "            showRain.value ? (openBlock(), createBlock(_sfc_main$f, mergeProps({\n              key: 9,", `            showChatNote.value ? (openBlock(), createBlock(ChatItaNote, { key: 10, chat: runtime.value.chatIta }, null, 8, ["chat"])) : createCommentVNode("", true),
            showRain.value ? (openBlock(), createBlock(_sfc_main$f, mergeProps({
              key: 9,`);
rep("ov", ': mode.value === "quests" ? (openBlock(), createBlock(_sfc_main$4, {', ': mode.value === "write" ? (openBlock(), createBlock(ChatItaPanel, {\n          key: 12,\n          chat: runtime.value.chatIta,\n          onClose: closeMode\n        }, null, 8, ["chat"])) : mode.value === "quests" ? (openBlock(), createBlock(_sfc_main$4, {');
/* settings pages, only with the mod */
rep("idx", 'const KeyBindingInput = ', `const chatItaOn = /* @__PURE__ */ ref(false);
void window.crackedClient.chatIta?.has?.().then((v) => chatItaOn.value = v === true, () => {
});
const KeyBindingInput = `);
rep("idx", '          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {\n            key: "hotkeys.catchRain",', `          chatItaOn.value ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.chatWrite",
            modelValue: unref(st).s.hotkeys.chatWrite,
            "onUpdate:modelValue": ($event) => unref(st).s.hotkeys.chatWrite = $event,
            label: "Write in Italian",
            hint: "Turns an Italian line into English and sends it in the chat of the game."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(KeyBindingInput, {
            key: "hotkeys.catchRain",`);
rep("idx", '          unref(live).self.server?.den ? (openBlock(), createBlock(_sfc_main$h, {\n            key: "overlay.showRain",', `          chatItaOn.value ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showChatIta",
            modelValue: unref(st).s.overlay.showChatIta !== false,
            "onUpdate:modelValue": ($event) => unref(st).s.overlay.showChatIta = $event,
            label: "Chat in Italian",
            hint: "Reads the open chat of the game and shows it in Italian in the same place. With the mod chat-ita the translation runs on this PC and uses about 5 GB of memory while the game is open; with chat-ita-web the text of the messages goes to free AI services or to your own account."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          chatItaOn.value ? (openBlock(), createBlock(_sfc_main$h, {
            key: "general.chatAuto",
            modelValue: unref(st).s.general.chatAuto !== false,
            "onUpdate:modelValue": ($event) => unref(st).s.general.chatAuto = $event,
            label: "Italian line when the chat opens",
            hint: "Opening the chat of the game to write brings up the line for Italian. Esc goes back to the game to write there directly."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          chatItaOn.value ? (openBlock(), createBlock(_sfc_main$h, {
            key: "general.chatPaste",
            modelValue: unref(st).s.general.chatPaste !== false,
            "onUpdate:modelValue": ($event) => unref(st).s.general.chatPaste = $event,
            label: "Put the English into the chat",
            hint: "The client presses Ctrl+V in the game for you, and Enter to open the chat when it is closed. Off: the text is only copied."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          chatItaOn.value ? (openBlock(), createBlock(_sfc_main$h, {
            key: "general.chatSend",
            modelValue: unref(st).s.general.chatSend !== false,
            "onUpdate:modelValue": ($event) => unref(st).s.general.chatSend = $event,
            label: "And send it at once",
            hint: "Enter in the Italian line also presses Enter in the game. Off: the English waits in the chat for your Enter."
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
          unref(live).self.server?.den ? (openBlock(), createBlock(_sfc_main$h, {
            key: "overlay.showRain",`);
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]);
fs.copyFileSync(path.join(here, "../art/chatreader.ps1"), path.join(S, "out/main/chatreader.ps1"));
console.log("chat translation ok");
