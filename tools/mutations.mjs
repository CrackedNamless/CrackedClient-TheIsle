// The Dino Den: change the mutations of a parked dinosaur from the inventory, several at once, with saved presets. Usage: node mutations.mjs <src> (after parkinfo.mjs, before redesign.mjs)
// Same request and same rules as the inventory page of the server's site: one POST per slot, and the server takes 3,000 Clawcoins for each. Nothing is sent before the button with the price is pressed, and nothing is ever sent twice.
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", pre: "out/preload/index.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 110)}`); T[k] = T[k].split(a).join(b); };

/* ---------- main ---------- */
rep("main", "async function listInventorySkins(opts) {", `const MUTATION_SLOT = /^(MutationSlot[1-4]|ParentMutationSlot[1-4]|ElderMutationSlot[1-4][AB])$/;
let mutationsBusy = false;
/** Changes slots of a parked dinosaur one after the other. Every change is paid, so it stops at the first problem and never repeats a request. */
async function editMutations(userDinoId, wanted) {
  const edits = (Array.isArray(wanted) ? wanted : []).filter((e) => MUTATION_SLOT.test(e?.slot) && typeof e.name === "string" && e.name && e.name !== "None" && e.name.length < 80).slice(0, 16), done = [];
  let data = null;
  const end = (ok, message) => {
    console.log(\`[Inventory] mutations: \${done.length} of \${edits.length} changed\${ok ? "" : ", " + message}\`);
    denSite.refreshSoon();
    return { ok, message, done, mutationData: data };
  };
  if (!Number.isInteger(userDinoId) || !edits.length) return { ok: false, message: "Nothing to change", done, mutationData: null };
  if (mutationsBusy) return { ok: false, message: "The last changes are still running", done, mutationData: null };
  mutationsBusy = true;
  try {
    const base = settings.get().backendUrl.replace(/\\/+$/, "");
    for (const e of edits) {
      const token = auth.getToken();
      if (!token) return end(false, "Not signed in");
      // The last answer shows the whole dinosaur: what it already has is not bought again.
      if (data && Object.values(data).includes(e.name)) {
        done.push(e.slot);
        continue;
      }
      let res, body;
      try {
        res = await fetch(\`\${base}/me/inventory/dinos/\${userDinoId}/mutations/edit\`, {
          method: "POST",
          headers: { Authorization: \`Bearer \${token}\`, "Content-Type": "application/json" },
          body: JSON.stringify({ slot: e.slot, mutationName: e.name }),
          signal: AbortSignal.timeout(2e4)
        });
        body = await res.json().catch(() => ({}));
      } catch {
        return { ...end(false, \`No answer for \${e.name}\`), unknown: true };
      }
      if (res.status === 401) {
        auth.sessionInvalid();
        return end(false, "Session expired");
      }
      if (!res.ok) return end(false, \`\${e.name}: \${body?.error || \`request failed (\${res.status})\`}\`);
      done.push(e.slot);
      const now = body?.dinosaur?.mutationData;
      data = now && typeof now === "object" ? now : { ...data || {}, [e.slot]: e.name };
    }
    return end(true, done.length === 1 ? "Mutation changed" : \`\${done.length} mutations changed\`);
  } finally {
    mutationsBusy = false;
  }
}
/** Saved sets of mutations, only on this PC. */
const mutationPresets = {
  file: () => path.join(electron.app.getPath("userData"), "mutation-presets.json"),
  list() {
    try {
      const l = JSON.parse(fs.readFileSync(this.file(), "utf8"));
      return Array.isArray(l) ? l.filter((p) => p && p.id && p.name && p.slots) : [];
    } catch (e) {
      if (e.code !== "ENOENT") {
        console.error("[Inventory] presets:", e.message);
        try {
          fs.copyFileSync(this.file(), this.file() + ".bad");
        } catch {
        }
      }
      return [];
    }
  },
  write(l) {
    fs.writeFileSync(this.file() + ".tmp", JSON.stringify(l, null, 2));
    fs.renameSync(this.file() + ".tmp", this.file());
    return l;
  },
  save(p) {
    const name = String(p?.name || "").trim().slice(0, 40), species = String(p?.species || "").slice(0, 60), slots = {};
    for (const [k, v] of Object.entries(p?.slots || {})) if (MUTATION_SLOT.test(k) && typeof v === "string" && v && v !== "None" && v.length < 80) slots[k] = v;
    if (!name || !Object.keys(slots).length) throw new Error("A preset needs a name and at least one mutation");
    const l = this.list(), old = l.find((x) => x.species === species && x.name.toLowerCase() === name.toLowerCase());
    if (old) Object.assign(old, { name, slots });
    else l.push({ id: require("node:crypto").randomUUID(), name, species, slots });
    return this.write(l);
  },
  remove(id) {
    return this.write(this.list().filter((p) => p.id !== id));
  }
};
async function listInventorySkins(opts) {`);
rep("main", '  electron.ipcMain.handle("inventory:skins",', `  electron.ipcMain.handle("inventory:editMutations", (_e, id, edits) => editMutations(Number(id), edits));
  electron.ipcMain.handle("inventory:presets", (_e, action, arg) => action === "save" ? mutationPresets.save(arg) : action === "remove" ? mutationPresets.remove(arg) : mutationPresets.list());
  electron.ipcMain.handle("inventory:skins",`);
rep("pre", '    skins: (opts) => electron.ipcRenderer.invoke("inventory:skins", opts),', `    editMutations: (userDinoId, edits) => electron.ipcRenderer.invoke("inventory:editMutations", userDinoId, edits),
    presets: (action, arg) => electron.ipcRenderer.invoke("inventory:presets", action, arg),
    skins: (opts) => electron.ipcRenderer.invoke("inventory:skins", opts),`);

/* ---------- overlay ---------- */
rep("ov", "const GroupWidget = /* @__PURE__ */ defineComponent({", `const MU_COST = 3e3;
const MU_FEMALE = ["Parthenogenesis", "Prolific Reproduction"];
const MU_GROUPS = [["own", "Own", "MutationSlot#"], ["parent", "From parents", "ParentMutationSlot#"], ["elder", "Elder, set A", "ElderMutationSlot#A"], ["elder", "Elder, set B", "ElderMutationSlot#B"]];
const MU_CSS = \`.mu{display:flex;flex-direction:column;flex:1;min-height:0}
.mu button{font:inherit;color:inherit;text-align:left;cursor:pointer}.mu button:disabled{cursor:default}
.mu button:focus-visible,.pk h4 button:focus-visible{outline:2px solid #a78bfa;outline-offset:1px}
.pk h4 button{margin-left:auto;padding:4px 12px;border:1px solid rgba(167,139,250,.45);background:rgba(167,139,250,.12);font-size:13px;font-weight:700;color:#ddd4fb}
.pk h4 button:hover{background:rgba(167,139,250,.24)}
.mu-head{display:flex;align-items:baseline;gap:12px;padding-right:12px}
.mu-head h4{margin:0;font-size:18px}
.mu-head span{margin-left:auto;font-size:13px;color:rgba(255,255,255,.6)}.mu-head span b{color:#fcd34d;font-weight:700}
.mu-presets{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin-top:12px;padding:0 12px 12px 0;border-bottom:1px solid rgba(255,255,255,.08)}
.mu-presets>span{color:rgba(255,255,255,.55);margin-right:3px}
.mu-chip{display:flex;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04)}
.mu-chip button{padding:5px 11px}.mu-chip button:hover{background:rgba(167,139,250,.2)}
.mu-chip b{font-weight:700;color:#fff}.mu-chip i{margin-left:6px;font-style:normal;font-size:12px;color:rgba(255,255,255,.5)}
.mu-chip .x{padding:5px 9px;border-left:1px solid rgba(255,255,255,.1);color:rgba(255,255,255,.5)}.mu-chip .x:hover,.mu-chip .x.sure{color:#fca5a5;background:rgba(248,113,113,.16)}
.mu .mu-line{padding:5px 11px;border:1px solid rgba(167,139,250,.45);color:#ddd4fb;font-weight:600}.mu .mu-line:hover:not(:disabled){background:rgba(167,139,250,.2)}.mu .mu-line:disabled{opacity:.4}
.mu input{height:32px;padding:0 10px;border:1px solid rgba(255,255,255,.16);background:rgba(0,0,0,.3);font:inherit;color:#fff;outline:none}.mu input:focus{border-color:#a78bfa}
.mu-body{flex:1;min-height:0;overflow-y:auto;padding:0 12px 8px 0}
.mu-note{margin-top:10px;padding:8px 12px;border-left:3px solid #a78bfa;background:rgba(167,139,250,.1);color:rgba(255,255,255,.85)}
.mu-note.bad{border-color:#f87171;background:rgba(248,113,113,.12)}.mu-note.good{border-color:#e9b949;background:rgba(251,191,36,.1)}
.mu-body h5{margin:14px 0 7px;font-size:14px;font-weight:700;color:rgba(255,255,255,.75)}
.mu-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}
.mu-slot{position:relative;display:flex;min-width:0;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03)}
.mu-slot>button:first-child{flex:1;min-width:0;min-height:58px;padding:9px 12px}
.mu-slot>button:first-child:hover:not(:disabled){background:rgba(167,139,250,.13)}
.mu-slot em{display:block;font-style:normal;font-size:12px;color:rgba(255,255,255,.5)}
.mu-slot b{display:block;font-size:14.5px;line-height:1.25;font-weight:700;color:#fff}
.mu-slot b.empty{font-weight:600;color:#c4b5fd}
.mu-slot s{font-size:12.5px;color:rgba(255,255,255,.45)}
.mu-slot.new{border-color:rgba(233,185,73,.6);background:rgba(251,191,36,.07)}.mu-slot.new b{color:#fcd34d}
.mu-slot.off{border-style:dashed;background:none}.mu-slot.off b{font-size:13px;font-weight:500;color:rgba(255,255,255,.5)}
.mu-slot .undo{padding:0 12px;border-left:1px solid rgba(233,185,73,.3);color:rgba(255,255,255,.65)}.mu-slot .undo:hover{color:#fff;background:rgba(255,255,255,.08)}
.mu-opt{padding:9px 12px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);min-width:0}
.mu .mu-opt:hover{border-color:rgba(167,139,250,.6);background:rgba(167,139,250,.14)}
.mu-opt b{display:block;font-size:14.5px;font-weight:700;color:#fff}.mu-opt span{display:block;margin-top:2px;font-size:12.5px;line-height:1.3;color:rgba(255,255,255,.62)}
.mu-find{display:flex;align-items:center;gap:10px;margin:12px 12px 10px 0}.mu-find input{flex:1;min-width:0}
.mu-hint{margin:0 12px 10px 0;font-size:12.5px;color:rgba(255,255,255,.55)}
.mu-foot{display:flex;gap:9px;padding-top:12px}
.mu-foot .btn{flex:1;text-align:center;justify-content:center}.mu-foot .mu-line{padding:0 18px}
.mu-body .mu-hint{margin-top:14px}
@media (max-width:1150px){.mu-grid{grid-template-columns:1fr}}\`;
document.head.append(Object.assign(document.createElement("style"), { textContent: MU_CSS }));
const muOptions = {};
/** Every slot of the dinosaur with what is in it and whether it can be changed (the rules of the site). */
function muSlots(d) {
  const m = pkObject(d.mutationData) || {}, prime = !!pkPrime(d)?.ok, out = [];
  MU_GROUPS.forEach(([cls, group, key], g) => {
    for (let i = 1; i <= 4; i++) {
      const k = key.replace("#", i), v = typeof m[k] === "string" ? m[k].trim() : "", cur = v === "None" ? "" : v;
      let lock = "";
      if (k === "MutationSlot4" && !cur && (d.growth < 0.75 || !prime)) lock = "Opens for a prime dinosaur at 75% growth";
      else if ((k === "MutationSlot2" || k === "MutationSlot3") && d.growth < 0.5) lock = "Opens at 50% growth";
      else if (g > 1 && !cur) lock = "Empty, can only be filled in game";
      out.push({ k, g, group, label: \`\${group} \\u00b7 slot \${i}\`, i, cur, lock });
    }
  });
  return out;
}
/** What has to be bought so that the dinosaur has all mutations of a preset. Those it already has stay where they are and are not bought twice. */
function muPlan(preset, slots, options, banned) {
  const next = {}, left = [], wanted = [], has = new Set(slots.map((s) => s.cur).filter(Boolean));
  for (const s of slots) {
    const name = preset.slots[s.k];
    if (name && !wanted.some((w) => w.name === name)) wanted.push({ k: s.k, name });
  }
  const names = wanted.map((w) => w.name), missing = wanted.filter((w) => !has.has(w.name));
  const fits = (s, name) => !s.lock && !next[s.k] && !names.includes(s.cur) && !banned(name) && (options[s.k] || []).includes(name);
  const later = missing.filter((w) => {
    const s = slots.find((x) => x.k === w.k);
    if (!fits(s, w.name)) return true;
    next[s.k] = w.name;
    return false;
  });
  for (const w of later) {
    const s = slots.find((x) => preset.slots[x.k] && fits(x, w.name)) || slots.find((x) => !x.cur && fits(x, w.name));
    if (s) next[s.k] = w.name;
    else left.push(w.name);
  }
  return { next, left, have: wanted.length - missing.length };
}
const MutationEditor = /* @__PURE__ */ defineComponent({
  __name: "MutationEditor",
  props: { dino: {}, cc: {} },
  emits: ["close", "changed"],
  setup(props, { emit }) {
    const h = pkEl, species = props.dino.dinosaurClass.replace(/^BP_/, "").replace(/_C$/, "");
    const options = ref(muOptions[species] || null), failed = ref(""), plan = ref({}), active = ref(null), query = ref(""), presets = ref([]), naming = ref(null), removing = ref(null), busy = ref(false), stale = ref(false), note = ref(null);
    const slots = computed(() => muSlots(props.dino)), skin = pkObject(props.dino.skinData), male = !!skin && getField(skin, "bIsFemale") === false;
    const banned = (name) => male && MU_FEMALE.includes(name);
    const count = computed(() => Object.keys(plan.value).length), cost = computed(() => count.value * MU_COST);
    const short = computed(() => props.cc != null && cost.value * 100 > props.cc);
    const cc = (n) => Math.floor(n).toLocaleString("en-US") + " CC";
    async function loadOptions() {
      failed.value = "";
      try {
        const r = await window.crackedClient.publicGet("/shop/dinos/mutations?dinoClass=" + encodeURIComponent(species)), o = {};
        for (const [k, l] of Object.entries(r?.slots || {})) o[k] = (Array.isArray(l) ? l : []).map((x) => x.mutationName).filter((x) => x && x !== "None");
        if (!Object.keys(o).length) throw new Error("none for this species");
        options.value = muOptions[species] = o;
      } catch (e) {
        failed.value = "The list of mutations could not be loaded: " + e.message.replace(/^Error invoking remote method '[^']*': (Error: )?/, "");
      }
    }
    const tell = (text, kind = "") => note.value = { text, kind };
    const store = async (action, arg) => {
      try {
        presets.value = await window.crackedClient.inventory.presets(action, arg);
        return true;
      } catch (e) {
        tell(e.message.replace(/^Error invoking remote method '[^']*': (Error: )?/, ""), "bad");
        return false;
      }
    };
    onMounted(() => {
      if (!options.value) void loadOptions();
      void store("list");
    });
    /** Not offered: what is in any other slot, now or after the changes. */
    const choices = computed(() => {
      const a = active.value;
      if (!a || !options.value) return [];
      const taken = new Set([...slots.value.map((s) => s.cur), ...Object.entries(plan.value).filter(([k]) => k !== a.k).map(([, v]) => v)]), q = query.value.trim().toLowerCase();
      return (options.value[a.k] || []).filter((n) => !taken.has(n) && !banned(n) && (!q || (n + " " + (MUTATION_INFO[n] || "")).toLowerCase().includes(q)));
    });
    const leaveField = () => document.activeElement?.matches?.("input") && document.activeElement.blur();
    const drop = (k) => {
      const { [k]: _gone, ...rest } = plan.value;
      plan.value = rest;
    };
    const open = (s) => {
      active.value = s;
      query.value = "";
      note.value = null;
    };
    function pick(name) {
      leaveField();
      plan.value = { ...plan.value, [active.value.k]: name };
      active.value = null;
    }
    function use(p) {
      const r = muPlan(p, slots.value, options.value, banned), n = Object.keys(r.next).length;
      plan.value = r.next;
      removing.value = null;
      tell([\`\${p.name}: \${n ? \`\${n} to change\` : "nothing to change"}\`, r.have ? \`\${r.have} already there\` : "", r.left.length ? "no slot for " + r.left.join(", ") : ""].filter(Boolean).join(" \\u00b7 "));
    }
    async function savePreset() {
      const name = naming.value.trim(), all = {};
      if (!name) return;
      for (const s of slots.value) if (plan.value[s.k] || s.cur) all[s.k] = plan.value[s.k] || s.cur;
      if (await store("save", { name, species, slots: all })) {
        leaveField();
        naming.value = null;
        tell(\`Preset \${name} saved\`, "good");
      }
    }
    function remove2(p) {
      if (removing.value !== p.id) return removing.value = p.id;
      removing.value = null;
      void store("remove", p.id);
    }
    /** The server did not answer: the change may have been made and paid, so the dinosaur is read again before anything else can be bought. */
    async function reread(why) {
      try {
        const l = await window.crackedClient.inventory.dinos({ q: String(props.dino.uniqueID || ""), page: 1, limit: 60 }), d = l.items.find((x) => x.id === props.dino.id);
        if (!d) throw new Error("not found");
        const m = pkObject(d.mutationData) || {}, has = Object.values(m), before = count.value;
        emit("changed", d.id, m);
        for (const [k, v] of Object.entries(plan.value)) if (has.includes(v)) drop(k);
        tell(\`\${why}. Checked again: \${before > count.value ? "that change was made." : "nothing was changed by it."}\`, "bad");
      } catch {
        plan.value = {};
        stale.value = true;
        tell(why + ". The change may have been made. Go back to the list and refresh it before you change anything.", "bad");
      }
    }
    async function apply() {
      if (busy.value || stale.value || !count.value) return;
      busy.value = true;
      note.value = null;
      try {
        const r = await window.crackedClient.inventory.editMutations(props.dino.id, slots.value.filter((s) => plan.value[s.k]).map((s) => ({ slot: s.k, name: plan.value[s.k] })));
        if (r.mutationData) emit("changed", props.dino.id, r.mutationData);
        for (const k of r.done) drop(k);
        if (r.unknown) return await reread(r.message);
        tell(r.ok ? r.message : (r.done.length ? \`\${r.done.length} changed, then it stopped. \` : "") + r.message, r.ok ? "good" : "bad");
      } catch (e) {
        tell(e.message, "bad");
      } finally {
        busy.value = false;
      }
    }
    const button = (cls, kids, onClick, key, more) => createBaseVNode("button", { type: "button", class: cls || null, onClick, key, ...more }, kids);
    const noteBox = () => note.value ? [h("p", "mu-note " + note.value.kind, note.value.text, "note")] : failed.value ? [h("p", "mu-note bad", failed.value, "note")] : [];
    function slotCard(s) {
      const to = plan.value[s.k], name = to || s.cur;
      if (s.lock) return h("div", "mu-slot off", [button("", [h("em", "", "Slot " + s.i), h("b", "", s.cur ? \`\${s.cur} \\u00b7 \${s.lock.toLowerCase()}\` : s.lock)], null, "a", { disabled: true })], s.k);
      return h("div", "mu-slot" + (to ? " new" : ""), [
        button("", [h("em", "", "Slot " + s.i), h("b", name ? "" : "empty", name || "Add a mutation"), ...to && s.cur ? [h("s", "", s.cur)] : []], () => open(s), "a", { disabled: busy.value || !options.value, title: MUTATION_INFO[name] || "" }),
        ...to ? [button("undo", "Undo", () => drop(s.k), "b", { disabled: busy.value })] : []
      ], s.k);
    }
    function picker() {
      const a = active.value;
      return h("div", "pk mu", [
        h("div", "mu-head", [h("h4", "", a.label), h("span", "", a.cur ? "Now: " + a.cur : "Empty now")]),
        h("div", "mu-find", [
          createBaseVNode("input", { value: query.value, placeholder: "Search by name or effect", spellcheck: "false", onInput: (e) => query.value = e.target.value }),
          button("mu-line", "Back", () => {
            leaveField();
            active.value = null;
          }, "back", { style: { height: "32px" } })
        ]),
        h("p", "mu-hint", "Mutations this dinosaur already has are not listed."),
        h("div", "mu-body", [h("div", "mu-grid", choices.value.map((n) => button("mu-opt", [h("b", "", n), h("span", "", MUTATION_INFO[n] || "")], () => pick(n), n))), ...choices.value.length ? [] : [h("p", "pk-none", "No mutation found.", "none")]])
      ], "picker");
    }
    return () => {
      if (active.value) return picker();
      const own = presets.value.filter((p) => p.species === species), other = presets.value.filter((p) => p.species !== species), elder = slots.value.some((s) => s.g > 1 && s.cur);
      const filled = slots.value.some((s) => s.cur || plan.value[s.k]);
      return h("div", "pk mu", [
        h("div", "mu-head", [h("h4", "", "Edit mutations"), h("span", "", [createTextVNode(\`\${cc(MU_COST)} per change\`), ...props.cc != null ? [createTextVNode(" \\u00b7 you have "), h("b", "", cc(props.cc / 100))] : []])]),
        h("div", "mu-presets", [
          h("span", "", "Presets", "label"),
          ...[...own, ...other].map((p) => h("div", "mu-chip", [
            button("", [h("b", "", p.name), h("i", "", p.species === species ? String(new Set(Object.values(p.slots)).size) : p.species)], () => use(p), "use", { disabled: busy.value || !options.value, title: [...new Set(Object.values(p.slots))].join(", ") }),
            button("x" + (removing.value === p.id ? " sure" : ""), removing.value === p.id ? "Delete?" : "\\u00d7", () => remove2(p), "x", { title: "Delete this preset" })
          ], p.id)),
          ...naming.value === null ? [button("mu-line", "Save as preset", () => naming.value = "", "save", { disabled: !filled })] : [
            createBaseVNode("input", { key: "name", value: naming.value, maxlength: "40", placeholder: "Name of the preset", spellcheck: "false", onVnodeMounted: (v) => v.el.focus(), onInput: (e) => naming.value = e.target.value, onKeydown: (e) => e.key === "Enter" && savePreset() }),
            button("mu-line", "Save", savePreset, "ok", { disabled: !naming.value.trim() }),
            button("mu-line", "Cancel", () => {
              leaveField();
              naming.value = null;
            }, "no")
          ]
        ]),
        h("div", "mu-body", [
          ...noteBox(),
          ...!options.value && !failed.value ? [h("p", "mu-note", "Loading the mutations\\u2026", "load")] : [],
          ...failed.value ? [button("mu-line", "Try again", loadOptions, "again", { style: { marginTop: "9px" } })] : [],
          ...MU_GROUPS.slice(0, elder ? 4 : 2).map(([, name], g) => h("section", "", [h("h5", "", name), h("div", "mu-grid", slots.value.filter((s) => s.g === g).map(slotCard))], name)),
          ...elder ? [] : [h("p", "mu-hint", "Elder slots can be changed here once they are filled in game.", "elder")]
        ]),
        h("div", "mu-foot", [
          button("mu-line", count.value ? "Cancel" : "Done", () => emit("close"), "close", { disabled: busy.value }),
          button("btn", busy.value ? "Changing\\u2026" : !count.value ? "No changes yet" : short.value ? \`Not enough Clawcoins: \${cc(cost.value)} needed\` : \`Apply \${count.value} \${count.value === 1 ? "change" : "changes"} for \${cc(cost.value)}\`, apply, "apply", { disabled: busy.value || stale.value || !count.value || short.value })
        ])
      ], "editor");
    };
  }
});
const GroupWidget = /* @__PURE__ */ defineComponent({`);

/* the button in the page of the dinosaur */
rep("ov", '  __name: "ParkedInfo",\n  props: { dino: {} },\n  setup(props) {', '  __name: "ParkedInfo",\n  props: { dino: {} },\n  emits: ["edit"],\n  setup(props, { emit }) {');
rep("ov", "const part = (text, note, content) => h(\"section\", \"\", [h(\"h4\", \"\", [h(\"span\", \"\", text), ...note ? [h(\"b\", \"\", note)] : []]), content], text);", "const part = (text, note, content, more = []) => h(\"section\", \"\", [h(\"h4\", \"\", [h(\"span\", \"\", text), ...note ? [h(\"b\", \"\", note)] : [], ...more]), content], text);");
rep("ov", '"This dinosaur has no mutations." : "The server sent no mutations for this dinosaur.")),', '"This dinosaur has no mutations." : "The server sent no mutations for this dinosaur."), d.isDead || !muts ? [] : [createBaseVNode("button", { type: "button", onClick: () => emit("edit") }, "Edit mutations")]),');

/* the inventory panel */
rep("ov", '  __name: "InventoryPanel",\n  props: {\n    self: {}\n  },', '  __name: "InventoryPanel",\n  props: {\n    self: {},\n    cc: {}\n  },');
rep("ov", "createBlock(InventoryPanel, {\n          key: 3,\n          self: unref(live).self,\n          onClose: closeMode\n        }, null, 8, [\"self\"])", "createBlock(InventoryPanel, {\n          key: 3,\n          self: unref(live).self,\n          cc: runtime.value.crates?.cc,\n          onClose: closeMode\n        }, null, 8, [\"self\", \"cc\"])");
rep("ov", "    const selectedDino = ref(null);\n", `    const selectedDino = ref(null);
    const mutEdit = ref(false);
    watch(() => selectedDino.value?.id, () => mutEdit.value = false);
    function mutationsChanged(id, mutationData) {
      dinos.value = dinos.value.map((d) => d.id === id ? { ...d, mutationData } : d);
      if (selectedDino.value?.id === id) selectedDino.value = { ...selectedDino.value, mutationData };
    }
`);
const a = T.ov.indexOf('              createBaseVNode("div", { key: selectedDino.value.id, class: "min-h-0 flex-1 overflow-y-auto"'), endMark = "                ], -1))\n              ])\n", b = T.ov.indexOf(endMark, a) + endMark.length;
if (a < 0 || b < a || b - a > 3800) throw new Error("page of the dinosaur not found " + (b - a));
const page = T.ov.slice(a, b).replace('createVNode(ParkedInfo, { dino: selectedDino.value }, null, 8, ["dino"])', 'createVNode(ParkedInfo, { dino: selectedDino.value, onEdit: () => mutEdit.value = true }, null, 8, ["dino"])').replace(/\n$/, "");
if (!page.includes("onEdit")) throw new Error("page without the button");
T.ov = T.ov.slice(0, a) + `              mutEdit.value ? (openBlock(), createBlock(MutationEditor, {
                key: "mu" + selectedDino.value.id,
                dino: selectedDino.value,
                cc: __props.cc,
                onClose: () => mutEdit.value = false,
                onChanged: mutationsChanged
              }, null, 8, ["dino", "cc"])) : (openBlock(), createElementBlock(Fragment, { key: "info" }, [
` + page + "\n              ], 64))\n" + T.ov.slice(b);
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("mutations ok");
