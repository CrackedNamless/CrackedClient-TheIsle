// Live dinosaur (F8): new panel, "Freeze aging" like on the site, and an automatic freeze at 100% growth of the last entomb (off until switched on). Styles: art/live-ui.css. Usage: node liveui.mjs <src>
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2]; let f, t;
const open = (n) => { f = path.join(S, n); t = fs.readFileSync(f, "utf8"); }, save = () => fs.writeFileSync(f, t);
const rep = (a, b) => { const c = t.split(a).length - 1; if (c !== 1) throw new Error(`liveui: expected 1, found ${c}: ${a.slice(0, 90)}`); t = t.replace(a, () => b); };
const cut = (a, b, by) => { const i = t.indexOf(a), j = t.indexOf(b, i); if (i < 0 || j < 0 || t.indexOf(a, i + 1) >= 0) throw new Error("liveui: not found: " + a.slice(0, 80)); t = t.slice(0, i) + by + t.slice(j); };

open("out/main/index.js");
rep("    favFriends: []\n", "    favFriends: [],\n    autoFreeze: false,\n    autoFreezeFrom: 3,\n    autoFreezeMax: null\n");
rep('  pauseGrowth: "pause-growth"\n', '  pauseGrowth: "pause-growth",\n  freezeAging: "freeze-aging"\n');
rep('  pauseGrowth: "growth toggled"\n', '  pauseGrowth: "growth toggled",\n  freezeAging: "aging toggled"\n');
rep("body: JSON.stringify(kind === \"pauseGrowth\" ? { pause: opts.pause } : {})\n", "body: JSON.stringify(kind === \"pauseGrowth\" ? { pause: opts.pause } : kind === \"freezeAging\" ? { freeze: opts.freeze === true } : {}),\n      signal: AbortSignal.timeout(3e4)\n");
rep('    const verb = kind === "pauseGrowth" ?', '    if (kind === "freezeAging") autoFreeze.handled();\n    if (kind === "freezeAging" || kind === "pauseGrowth") denSite.refreshSoon();\n    const verb = kind === "freezeAging" ? opts.freeze === true ? "aging frozen" : "aging resumed" : kind === "pauseGrowth" ?');
rep("  if (!dino?.online) return { online: false };\n  return {\n", "  if (!dino?.online) return { online: false };\n  const age = agingOf(dino), met = Object.entries(dino.primeData || {}).filter(([k, v]) => /^bPrimeCondition\\d+$/.test(k) && v).length;\n  if (!dino.isDead) autoFreeze.key = lifeKey(dino, age.entombs);\n  return {\n    aging: age,\n    auto: autoFreeze.state(),\n    primeMet: dino.primeData ? met : null,\n");
rep('      pauseGrowth: flag(flags, "liveDino.pauseGrowth")\n', '      pauseGrowth: flag(flags, "liveDino.pauseGrowth"),\n      freezeAging: flag(flags, "liveDino.freezeAging")\n');
rep("async function getDinoInfo() {\n", `const INHERITED = ["ParentMutationSlot1", "ParentMutationSlot2", "ParentMutationSlot3", "ParentMutationSlot4", ...["A", "B"].flatMap((s) => [1, 2, 3, 4].map((i) => \`ElderMutationSlot\${i}\${s}\`))];
const inherited = (d) => INHERITED.map((k) => {
  const v = d.mutationData?.[k];
  return typeof v === "string" && v.trim() && v !== "None" ? v : "";
});
/** Fully grown, as the site counts it. */
const GROWN = 0.999;
let agingLogged = false;
/** Age and entombs of the dinosaur being played. Each entomb hands on one group of four mutations (three groups at most): this gives the number when the server does not say it. */
function agingOf(d) {
  const said = d.elderReplicationStacks ?? d.elderStacks, list = inherited(d);
  const entombs = said != null && Number.isFinite(Number(said)) ? Number(said) : d.mutationData ? [0, 4, 8].filter((i) => list.slice(i, i + 4).some(Boolean)).length : null;
  if (!agingLogged) {
    agingLogged = true;
    console.log(\`[Dino] fields: \${Object.keys(d).join(", ")} | entombs \${entombs} (\${said != null ? "from the server" : "from the mutations"}), growth \${d.growth}, frozen \${d.agingFrozen}, cost \${d.freezeAgingCost}\`);
  }
  return { grown: (d.growth ?? 0) >= GROWN, frozen: !!d.agingFrozen, minutes: Math.max(0, Number(d.ageAfterFullGrowthMinutes) || 0), alpha: Math.max(0, Math.min(1, Number(d.agingAlpha) || 0)), cost: Number(d.freezeAgingCost) > 0 ? Number(d.freezeAgingCost) : null, entombs };
}
/** One life of one dinosaur: another one after every entomb. */
const lifeKey = (d, entombs) => require("node:crypto").createHash("sha1").update([d.uniqueId || d.dinoClass, entombs, ...inherited(d)].join("|")).digest("hex").slice(0, 16);
/** Freezes the aging at 100% growth of the last entomb. It costs Clawcoins: once per life, never above the price seen when it was switched on, never again after resuming by hand. */
class AutoFreeze {
  key = null;
  on = null;
  busy = false;
  nextAt = 0;
  error = "";
  tries = 0;
  triedKey = null;
  done = null;
  file = () => path.join(electron.app.getPath("userData"), "auto-freeze.json");
  start() {
    setInterval(() => void this.tick(), 5e3);
  }
  list() {
    if (!this.done) {
      try {
        const l = JSON.parse(fs.readFileSync(this.file(), "utf8"));
        this.done = Array.isArray(l) ? l.filter((x) => typeof x === "string") : [];
      } catch {
        this.done = [];
      }
    }
    return this.done;
  }
  write(l) {
    this.done = l.slice(-200);
    try {
      fs.writeFileSync(this.file(), JSON.stringify(this.done));
    } catch (e) {
      console.error("[Auto freeze]", e.message);
    }
  }
  handled(key = this.key) {
    this.error = "";
    if (key && !this.list().includes(key)) this.write([...this.list(), key]);
  }
  state() {
    return { done: !!this.key && this.list().includes(this.key), error: this.error };
  }
  tell(title, body) {
    console.log(\`[Auto freeze] \${title}: \${body}\`);
    sendAll("social:event", { type: "client:notice", title, body });
  }
  async tick() {
    const g = settings.get().general, self = live.self;
    if (g.autoFreeze !== this.on) {
      // Switched on again: the life that was left alone counts again.
      if (this.on === false && g.autoFreeze && this.key) this.write(this.list().filter((k) => k !== this.key));
      this.on = g.autoFreeze;
      this.error = "";
      this.tries = this.nextAt = 0;
    }
    if (!g.autoFreeze || this.busy || Date.now() < this.nextAt) return;
    if (!self.online || self.isDead || !(self.growth >= GROWN)) return;
    this.busy = true;
    this.nextAt = Date.now() + 6e4;
    try {
      const d = await auth.apiFetch("/me/live-dino");
      if (!d?.online || d.isDead || !((d.growth ?? 0) >= GROWN)) {
        this.nextAt = Date.now() + 1e4;
        return;
      }
      const a = agingOf(d), key = this.key = lifeKey(d, a.entombs);
      if (a.frozen) return this.handled(key);
      if (this.list().includes(key)) return;
      if (g.autoFreezeFrom > 0 && !(a.entombs >= g.autoFreezeFrom)) return;
      if (this.triedKey !== key) {
        this.triedKey = key;
        this.tries = 0;
        this.error = "";
      }
      if (this.tries >= 5) return;
      if (!flag(await features(), "liveDino.freezeAging")) {
        this.error = "Freezing is switched off on the server";
        return;
      }
      if (a.cost === null) {
        this.error = "The server gives no price";
        return;
      }
      if (g.autoFreezeMax != null && a.cost > g.autoFreezeMax) {
        const text = \`The price is now \${a.cost.toLocaleString("en-US")} CC, it was \${g.autoFreezeMax.toLocaleString("en-US")}. Switch it off and on to accept.\`;
        if (this.error !== text) this.tell("Aging not frozen", text);
        this.error = text;
        return;
      }
      // Switched off while the server was answering.
      if (!settings.get().general.autoFreeze) return;
      const r = await runDinoAction("freezeAging", { freeze: true });
      if (r.ok) {
        this.handled(key);
        this.tell("Aging frozen", \`100% growth reached\${a.entombs ? \` after entomb \${a.entombs}\` : ""}. Cost \${a.cost.toLocaleString("en-US")} CC.\`);
        return;
      }
      if (++this.tries === 1 || this.tries === 5) this.tell("Aging not frozen", this.tries === 5 ? \`\${r.message}. Tried 5 times, stopped.\` : \`\${r.message}. Trying again.\`);
      this.error = r.message;
    } catch (e) {
      this.nextAt = Date.now() + 15e3;
    } finally {
      this.busy = false;
    }
  }
}
const autoFreeze = new AutoFreeze();
async function getDinoInfo() {
`);
rep("  denStats.start();\n", "  denStats.start();\n  autoFreeze.start();\n");
rep('      const d = await auth.apiFetch("/me/live-dino");\n      if (!live.self.online || !d?.online) return;\n', '      const d = await auth.apiFetch("/me/live-dino");\n      if (!live.self.online || !d?.online) return;\n      agingOf(d);\n');
save();

open("out/renderer/assets/SocialHub-Bs_qHbVL.js");
rep('        case "friend:changed":\n          if (ev.reason.startsWith("hotkey:")) {', '        case "client:notice":\n          notify({ kind: "info", title: ev.title, body: ev.body }, 12e3);\n          break;\n        case "friend:changed":\n          if (ev.reason.startsWith("hotkey:")) {');
rep("    shareGroupStats: true\n", "    shareGroupStats: true,\n    autoFreeze: false,\n    autoFreezeFrom: 3,\n    autoFreezeMax: null\n");
save();

open("out/renderer/assets/overlay-R-SB6i0q.js");
rep("          self: unref(live).self,\n          onClose: closeMode\n        }, null, 8, [\"self\"])) : mode.value === \"inventory\"", "          self: unref(live).self,\n          cc: runtime.value.crates?.cc,\n          onClose: closeMode\n        }, null, 8, [\"self\", \"cc\"])) : mode.value === \"inventory\"");
cut("const _hoisted_1$9 = {", "const PAUSE_GROWTH_MIN = 0.5;", `const Snowflake = createLucideIcon("snowflake", [
  ["path", { d: "M12 2v20M3.34 7l17.32 10M20.66 7 3.34 17", key: "a" }],
  ["path", { d: "m9 4 3 3 3-3M9 20l3-3 3 3M3.9 11.2 8 10.1 6.9 6M17.1 18 16 13.9l4.1-1.1M6.9 18 8 13.9l-4.1-1.1M20.1 11.2 16 10.1 17.1 6", key: "b" }]
]);
/** Price of pausing the growth, as written on the site; it does not send it. */
const PAUSE_GROWTH_COST = 1e4;
const CONFIRM_SECONDS = 6;
`);
rep('  __name: "QuickActions",\n  props: {\n    self: {}\n  },', '  __name: "QuickActions",\n  props: {\n    self: {},\n    cc: {}\n  },');
rep(`    const slayArmed = ref(0);
    const slayConfirm = ref(false);
    let parkTimer = null;
    let slayTimer = null;
    let refreshTimer = null;
`, `    const st = useSettings();
    /** The action waiting for its second click: { kind, wait, left } in seconds. */
    const asked = ref(null);
    let parkTimer = null;
    let askTimer = null;
    let refreshTimer = null;
`);
rep(`      if (!info.value?.primeEligible) return "Not eligible yet";
      return null;
    });`, `      if (!info.value?.primeEligible) return "Not eligible yet";
      return null;
    });
    const aging = computed(() => info.value?.aging || null), frozen = computed(() => !!aging.value?.frozen);
    const freezeReason = computed(() => {
      if (!online.value) return "Not in game";
      if (dead.value) return "Dinosaur is dead";
      if (!aging.value) return "Loading…";
      if (frozen.value) return null;
      if (info.value.features && !info.value.features.freezeAging) return "Disabled by admins";
      if (!aging.value.grown) return "Available at 100% growth";
      return null;
    });`);
rep("kind === \"pauseGrowth\" ? { pause: !paused.value } : void 0);", "kind === \"pauseGrowth\" ? { pause: !paused.value } : kind === \"freezeAging\" ? { freeze: !frozen.value } : void 0);");
rep("        busy.value = null;\n        slayConfirm.value = false;\n", "        busy.value = null;\n");
const money = 'n.toLocaleString("en-US") + " CC"';
cut("    function armSlay() {", "const QuickActions = ", `    function dropAsk() {
      clearInterval(askTimer);
      askTimer = asked.value = null;
    }
    /** The first click asks, the second does it. Slay can only be confirmed after a wait. */
    function ask(kind) {
      if (busy.value) return;
      if (asked.value?.kind === kind) {
        if (asked.value.wait > 0) return;
        dropAsk();
        void run(kind);
        return;
      }
      dropAsk();
      message.value = null;
      asked.value = { kind, wait: kind === "slay" ? SLAY_ARM_SECONDS : 0, left: CONFIRM_SECONDS };
      askTimer = setInterval(() => {
        const a = asked.value;
        if (a.wait > 0) asked.value = { ...a, wait: a.wait - 1 };
        else if (a.left > 1) asked.value = { ...a, left: a.left - 1 };
        else dropAsk();
      }, 1e3);
    }
    let autoTimer = null;
    function setAuto(on) {
      if (!st.ready) return;
      const g = st.s.general;
      g.autoFreezeMax = on ? aging.value?.cost ?? null : null;
      g.autoFreeze = on;
      clearTimeout(autoTimer);
      autoTimer = setTimeout(load, 6e3);
    }
    onMounted(() => {
      void load();
      refreshTimer = setInterval(load, 5e3);
    });
    onBeforeUnmount(() => {
      for (const t of [parkTimer, askTimer, refreshTimer]) if (t) clearInterval(t);
      clearTimeout(autoTimer);
    });
    const e = createBaseVNode, money = (n) => ${money}, icon = (i, size = 18) => createVNode(i, { size, "aria-hidden": "true" });
    const pct = (v) => v >= 0.999 ? 100 : Math.floor(v * 100);
    const age = computed(() => {
      const a = aging.value;
      if (!a || !a.grown && !a.frozen && !a.minutes) return null;
      const m = Math.floor(a.minutes), phase = a.alpha >= 1 ? "Fully aged" : a.alpha > 0 ? "Declining" : "Plateau";
      return { time: m >= 60 ? Math.floor(m / 60) + "h " + m % 60 + "m" : m + "m", phase, hint: a.frozen ? "Frozen, stats stay as they are" : a.alpha >= 1 ? "Stats at their aged minimum" : a.alpha > 0 ? "Stats " + Math.round(a.alpha * 100) + "% declined" : "Full stats for now" };
    });
    const fact = (label, value, note) => e("div", { key: label, class: "la-fact" }, [e("span", null, label), e("b", null, value), e("small", { title: note || "" }, note || "")]);
    /** One action: { kind, icon, name, text, why, cost, label, working, confirm, cls } */
    const row = (o) => {
      const a = asked.value?.kind === o.kind ? asked.value : null, now = busy.value === o.kind;
      const text = now ? o.working : o.why || (a ? o.confirm : o.text);
      return e("div", { key: o.kind, class: "la-row " + (o.cls || "") + (o.why ? " is-off" : ""), "data-kind": o.kind }, [
        icon(o.icon),
        e("div", { style: { minWidth: 0 } }, [e("div", { class: "la-name" }, o.name), e("div", { class: "la-text" + (o.why && !now ? " why" : "") }, text)]),
        e("div", { class: "la-cost" + (o.cost ? "" : " free") }, o.cost ? money(o.cost) : o.cost === 0 ? "Free" : ""),
        e("button", { type: "button", class: "la-go" + (o.kind === "slay" ? " red" : "") + (a ? " ask" : ""), disabled: !!busy.value || !!o.why || a?.wait > 0, onClick: () => o.confirm ? ask(o.kind) : run(o.kind) }, now ? "Working…" : a ? a.wait > 0 ? "Wait " + a.wait + "s" : "Confirm" : o.label)
      ]);
    };
    const autoState = () => {
      const g = st.s.general, a = aging.value, from = g.autoFreezeFrom;
      if (!g.autoFreeze) return null;
      if (!online.value || !a) return ["", "Waits until you are in game."];
      if (dead.value) return ["", "Waits for your next dinosaur."];
      if (a.frozen) return ["ok", "Aging is frozen."];
      if (info.value.auto?.done) return ["", "Resumed by hand: this life is left alone. Switch it off and on to freeze again."];
      if (from > 0 && a.entombs == null) return ["bad", "The server does not say how often this dinosaur was entombed. Choose \\"Any life\\" to use it anyway."];
      if (from > 0 && a.entombs < from) return ["", "Not yet: this is entomb " + a.entombs + " of " + from + "."];
      if (info.value.auto?.error) return ["bad", info.value.auto.error];
      return a.grown ? ["ok", "100% reached, freezing now."] : ["ok", "Ready: freezes at 100% growth, now at " + pct(growth.value) + "%."];
    };
    const autoBox = () => {
      const g = st.s.general, s = autoState(), cost = g.autoFreeze ? g.autoFreezeMax ?? aging.value?.cost : aging.value?.cost;
      return e("div", { key: "auto", class: "la-auto" + (g.autoFreeze ? " on" : "") }, [
        e("div", { key: "a", class: "la-line" }, [
          e("div", null, [e("div", { class: "la-name", id: "la-auto-name" }, "Auto freeze"), e("div", { class: "la-text" }, "Freezes by itself as soon as the last entomb reaches 100% growth. " + (cost ? "Pays up to " + money(cost) + ", once per life." : "Pays the price of the site, once per life."))]),
          e("button", { type: "button", class: "la-switch", role: "switch", "aria-checked": !!g.autoFreeze, "aria-labelledby": "la-auto-name", onClick: () => setAuto(!g.autoFreeze) })
        ]),
        g.autoFreeze ? e("div", { key: "b", class: "la-pick" }, [e("span", null, "Last entomb"), ...[[1, "1"], [2, "2"], [3, "3"], [0, "Any life"]].map(([n, label]) => e("button", { key: n, type: "button", class: "la-chip", "aria-pressed": g.autoFreezeFrom === n, title: n === 3 ? "After the third entomb all 16 mutation slots can be full" : "", onClick: () => g.autoFreezeFrom = n }, label))]) : null,
        s ? e("div", { key: "c", class: "la-state " + s[0], role: "status" }, [e("i"), e("span", null, s[1])]) : null
      ]);
    };
    return () => {
      const i = info.value, cls = props.self.dinoClass || i?.dinoClass || "", a = aging.value, on = online.value, cost = a?.cost, bd = i?.bodyDrop;
      const short = (n) => props.cc != null && props.cc / 100 < n ? " You have " + money(Math.floor(props.cc / 100)) + "." : "";
      return e("div", { class: "absolute inset-0 flex items-center justify-center bg-black/55", onMousedown: withModifiers(() => emit("close"), ["self"]) }, [
        e("div", { class: "panel relative animate-fade-in la", style: { width: "760px", maxWidth: "94vw", maxHeight: "92vh" } }, [
          e("div", { class: "glow-line-top" }),
          e("div", { class: "la-top" }, [
            e("div", { key: cls, class: "la-pic" + (dead.value ? " is-dead" : "") }, on && cls ? [e("img", { src: assetUrl("/images/dino/" + cls.replace(/^BP_/, "").replace(/_C$/, "") + ".webp"), alt: "", draggable: "false", onError: (ev) => ev.target.style.visibility = "hidden" })] : []),
            e("div", { style: { minWidth: 0 } }, [
              e("div", { class: "font-display text-3xl leading-none tracking-[0.08em] text-white" }, on ? unref(prettyDino)(cls) : "NOT IN GAME"),
              e("div", { class: "la-sub" }, [props.self.serverName || i?.serverName, i?.parking ? "Parking " + i.parking.used + " of " + i.parking.total : ""].filter(Boolean).join(" · ")),
              on ? e("div", { key: "tags", class: "la-tags" }, [
                dead.value ? e("span", { key: "d", class: "la-tag bad" }, "Dead") : null,
                frozen.value ? e("span", { key: "f", class: "la-tag ice" }, [icon(Snowflake, 12), e("span", null, "Aging frozen")]) : null,
                paused.value ? e("span", { key: "p", class: "la-tag" }, [icon(Pause, 12), e("span", null, "Growth paused")]) : null,
                i?.primeEligible ? e("span", { key: "e", class: "la-tag gold" }, [icon(Crown, 12), e("span", null, "Prime eligible")]) : null
              ]) : null
            ]),
            e("div", { class: "la-tools" }, [
              e("button", { type: "button", class: "btn btn-ghost !px-2 !py-1.5", title: "Refresh", "aria-label": "Refresh", onClick: load }, [createVNode(unref(RefreshCw), { class: "h-3.5 w-3.5" + (loading2.value && !i ? " animate-spin" : "") })]),
              e("button", { type: "button", class: "btn btn-ghost !px-2 !py-1.5", title: "Close (Esc)", "aria-label": "Close", onClick: () => emit("close") }, [createVNode(unref(X), { class: "h-3.5 w-3.5" })])
            ])
          ]),
          on ? e("div", { key: "facts", class: "la-facts" }, [
            fact("Growth", pct(growth.value) + "%", paused.value ? "Paused" : growth.value >= 0.999 ? "Fully grown" : "Growing"),
            fact("Age", age.value ? age.value.phase : "–", age.value ? age.value.time + " · " + age.value.hint : "Starts at 100% growth"),
            fact("Entombs", a?.entombs == null ? "–" : String(a.entombs), a?.entombs == null ? "" : a.entombs >= 3 ? "All mutation slots open" : 3 - a.entombs + " more until all slots are open"),
            fact("Prime", i?.primeMet == null ? "–" : i.primeMet + " of 10", i?.primeEligible ? "Eligible" : i?.primeMet == null ? "" : "Conditions met")
          ]) : null,
          e("div", { key: "vitals", style: { padding: "0 20px" } }, [createVNode(_sfc_main$h, { self: props.self, compact: "" }, null, 8, ["self"])]),
          message.value ? e("div", { key: "message", class: "la-note" + (message.value.ok ? "" : " bad"), style: { marginTop: "12px", marginBottom: 0 }, role: "status" }, message.value.text) : null,
          e("div", { key: "body", class: "la-body" }, [
            e("div", { key: "h1", class: "la-head" }, "Growth and aging"),
            row({ kind: "pauseGrowth", icon: paused.value ? Play : Pause, name: paused.value ? "Resume growth" : "Pause growth", text: paused.value ? "Your dinosaur grows again." : growth.value >= 0.999 ? "Already fully grown, there is nothing to stop." : "Stops the growth at " + pct(growth.value) + "%.", why: pauseReason.value, cost: paused.value ? 0 : PAUSE_GROWTH_COST, label: paused.value ? "Resume" : "Pause", working: "Asking the server…", confirm: paused.value ? null : "This costs " + money(PAUSE_GROWTH_COST) + ". Resuming is free." + short(PAUSE_GROWTH_COST) }),
            row({ kind: "freezeAging", icon: frozen.value ? Play : Snowflake, cls: frozen.value ? "is-ice" : "", name: frozen.value ? "Resume aging" : "Freeze aging", text: frozen.value ? "Aging is frozen, also while parked." : "Stats stay where they are now, also while parked.", why: freezeReason.value, cost: frozen.value ? 0 : cost, label: frozen.value ? "Resume" : "Freeze", working: "Asking the server…", confirm: frozen.value ? "It ages again from here. Freezing again costs " + (cost ? money(cost) : "the full price") + "." : "This costs " + (cost ? money(cost) : "Clawcoins") + "." + (cost ? short(cost) : "") }),
            autoBox(),
            e("div", { key: "h2", class: "la-head" }, "Dinosaur"),
            row({ kind: "park", icon: Archive, name: "Park", text: "Saves it to your inventory. Stay still for " + PARK_HOLD_SECONDS + " seconds.", why: parkReason.value, label: "Park", working: parkRemaining.value > 0 ? "Stay still, " + parkRemaining.value + "s" : "Parking…" }),
            row({ kind: "prime", icon: Crown, name: "Set prime", text: "Marks all 10 prime conditions as met.", why: primeReason.value, label: "Set prime", working: "Asking the server…" }),
            // Like on the site: only for carnivores, and only while the admins allow it.
            bd && bd.featureEnabled && bd.isCarnivore ? row({ kind: "bodyDrop", icon: Bone$1, name: "Body drop", text: "Spawns a corpse to eat next to you.", why: bodyDropReason.value, label: "Request", working: "Spawning…" }) : null,
            row({ kind: "slay", icon: Skull, cls: "is-danger", name: "Slay", text: "Kills your dinosaur instantly.", why: slayReason.value, label: "Slay", working: "Slaying…", confirm: "Your dinosaur dies and cannot be brought back." })
          ])
        ])
      ]);
    };
  }
});
`);
save();
fs.appendFileSync(path.join(S, "out/renderer/assets/overlay-CDU3fmQB.css"), "\n" + fs.readFileSync("art/live-ui.css", "utf8")); console.log("live dinosaur ok");
