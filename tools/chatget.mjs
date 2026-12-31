// The Italian chat comes to every client by itself: downloaded in the background from its own release, then used at once. Usage: node chatget.mjs <src> (after modmenu.mjs)
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)), S = process.argv[2], F = { main: "out/main/index.js", pre: "out/preload/index.js", hub: "out/renderer/assets/SocialHub-Bs_qHbVL.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js", idx: "out/renderer/assets/index-B4mhdEDq.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`chatget, ${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
for (const k of ["main", "hub"]) rep(k, "    modsOff: [],\n", "    modsOff: [],\n    chatGet: null,\n    chatGot: false,\n    chatFits: false,\n");
rep("main", "function registerIpc() {\n", fs.readFileSync(path.join(here, "chatget-part.js"), "utf8").replace(/\r/g, "").replace("__GET__", () => fs.readFileSync(path.join(here, "chatita-mod.json"), "utf8").trim()) + "function registerIpc() {\n");
rep("main", "    chatIta.start();\n", "    chatIta.start();\n    chatGet.start();\n");
rep("main", "    chatIta.stop();\n", "    chatIta.stop();\n    chatGet.stop();\n");
rep("main", "    return { mods: this.list(), restart: this.restart };\n", "    return { mods: this.list(), restart: this.restart, offer: chatGet.view() };\n");
rep("main", '(overlayMode === "mods" || mods.list().length)', '(overlayMode === "mods" || mods.list().length || chatGet.view())');
rep("main", '  modMenu("mods:restart", ', '  modMenu("mods:get", (on) => {\n    chatGet.turn(on === true);\n    return mods.view();\n  });\n  modMenu("mods:restart", ');
rep("pre", 'restart: (id) => electron.ipcRenderer.invoke("mods:restart", id)', 'get: (on) => electron.ipcRenderer.invoke("mods:get", on), restart: (id) => electron.ipcRenderer.invoke("mods:restart", id)');
/* the menu */
rep("ov", "    return () => {\n      const s = state.value, l = s?.mods || [], usable", `    /** The Italian chat that is on its way to the folder, or could be. */
    const offer = (o) => {
      const gb = (n) => (n / 1e9).toFixed(1), left = o.speed ? Math.ceil((o.total - o.got) / o.speed / 60) : 0;
      const [text, cls] = !o.on ? ["Off", ""] : o.state === "loading" ? [Math.floor(o.got / o.total * 100) + "%", "on"] : o.state === "installing" ? ["Installing\\u2026", "on"] : ["Waiting", "warn"];
      return h("li", o.on ? "" : "off", [
        h("div", "md-main", [
          h("h3", "", [createTextVNode("Italian chat"), h("small", "", "not installed yet")]),
          h("p", "", "Game chat in Italian and your lines in English, translated on this PC.", "text"),
          h("p", "md-parts", o.on && o.state === "loading" ? \`Downloading: \${gb(o.got)} of \${gb(o.total)} GB\${left ? \`, about \${left} min left\` : ""}. You can go on playing.\` : \`Download of \${gb(o.total)} GB in the background.\`, "size"),
          ...o.on && o.message ? [h("p", "warn", o.message, "why")] : []
        ]),
        h("span", "md-state " + cls, text),
        button("md-sw", "", () => run("offer", () => api.get(!o.on)), "switch", { role: "switch", "aria-checked": o.on, "aria-label": "Download the Italian chat", title: o.on ? "Stop the download" : "Download", disabled: !!working.value })
      ], ".offer");
    };
    return () => {
      const s = state.value, l = s?.mods || [], usable`);
rep("ov", '[h("li", "off", [h("p", "", "No mod is installed any more.")], "none")] : l.map(row), "list")', '[s.offer ? offer(s.offer) : h("li", "off", [h("p", "", "No mod is installed any more.")], "none")] : [...s?.offer ? [offer(s.offer)] : [], ...l.map(row)], "list")');
rep("idx", "Your installed mods: turn them on and off or restart them. Does nothing while the mods folder is empty.", "Your installed mods: turn them on and off or restart them.");
/* the switches of the Italian chat, also when it arrives while the pages are open */
rep("idx", "void window.crackedClient.chatIta?.has?.().then((v) => chatItaOn.value = v === true, () => {\n});\n", "const askChatIta = () => window.crackedClient.chatIta?.has?.().then((v) => chatItaOn.value = v === true, () => {\n});\nvoid askChatIta();\nsetInterval(() => document.hidden || askChatIta(), 5e3);\n");
rep("idx", "With the mod chat-ita the translation runs on this PC and uses about 5 GB of memory while the game is open; with chat-ita-web the text of the messages goes to free AI services or to your own account.", "The translation runs on this PC and uses about 5 GB of memory while the game is open. With an online translator the text of the messages goes to its services.");
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]);
console.log("chatget ok");
