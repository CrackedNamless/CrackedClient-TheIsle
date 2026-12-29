// Finished quests are claimed by themselves; switch in the quest panel (F6) and on the Quests page. Runs after questui. Usage: node autoclaim.mjs <src>
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2]; let f, t;
const open = (n) => { f = path.join(S, "out", n); t = fs.readFileSync(f, "utf8"); }, save = () => fs.writeFileSync(f, t);
const rep = (a, b) => { const i = t.indexOf(a); if (i < 0 || t.indexOf(a, i + 1) >= 0) throw new Error("autoclaim: " + (i < 0 ? "missing " : "twice ") + a.slice(0, 90)); t = t.slice(0, i) + b + t.slice(i + a.length); };

open("main/index.js");
rep("    autoPrime: false,\n", "    autoPrime: false,\n    questAutoClaim: false,\n");
rep("async function claimQuest(userQuestId) {", "async function sendClaim(userQuestId) {");
rep("class SiteSocket extends node_events.EventEmitter {", fs.readFileSync("tools/autoclaim-part.js", "utf8") + "class SiteSocket extends node_events.EventEmitter {");
rep('electron.ipcMain.handle("quests:list", () => listQuests());', 'electron.ipcMain.handle("quests:list", async () => ({ ...await listQuests(), auto: autoClaim.state() }));');
rep("  autoPrime.start();\n", "  autoPrime.start();\n  autoClaim.start();\n");
save();

open("renderer/assets/SocialHub-Bs_qHbVL.js");
rep("    autoPrime: false,\n", "    autoPrime: false,\n    questAutoClaim: false,\n");
rep("  loadedAt: 0,\n  lastEvent: null\n", "  loadedAt: 0,\n  autoError: \"\",\n  lastEvent: null\n");
rep("    state.quests = res.quests;\n", "    state.quests = res.quests;\n    state.autoError = res.auto?.error || \"\";\n");
rep("      state.lastEvent = { kind: ev.kind,", "      if (ev.kind === \"auto\") return scheduleRefresh(200);\n      state.lastEvent = { kind: ev.kind,");
rep(`          e("div", { class: "qm-tools" }, [
`, `          e("div", { class: "qm-tools" }, [
            e("button", { type: "button", class: "qm-tool qm-auto", "aria-pressed": !!st.s.general.questAutoClaim, title: "Claims the rewards of finished quests by itself", onClick: () => {
              if (st.ready) st.s.general.questAutoClaim = !st.s.general.questAutoClaim;
            } }, [e("span", null, "Auto claim"), e("i")]),
`);
rep(`        message.value ? e("div", { key: "message",`, `        st.s.general.questAutoClaim && s.autoError ? e("div", { key: "auto", class: "qm-note bad", role: "status" }, "Auto claim tries again. " + s.autoError) : null,
        message.value ? e("div", { key: "message",`);
save();

fs.appendFileSync(path.join(S, "out/renderer/assets/SocialHub-NctZCXN1.css"), `
/* Auto claim switch of the quest panel */
.qm-auto i { position: relative; flex: none; width: 32px; height: 18px; border-radius: 9px; background: rgba(255,255,255,.2); transition: background .15s; }
.qm-auto i::after { content: ""; position: absolute; top: 3px; left: 3px; width: 12px; height: 12px; border-radius: 50%; background: #fff; transition: transform .15s; }
.qm-auto[aria-pressed="true"] { color: var(--q-fg) !important; }
.qm-auto[aria-pressed="true"] i { background: var(--q-ac); }
.qm-auto[aria-pressed="true"] i::after { transform: translateX(14px); background: var(--q-ac-fg); }
`);
console.log("autoclaim ok");
