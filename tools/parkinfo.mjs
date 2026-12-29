// The Dino Den: everything the server knows about a parked dinosaur, shown when it is opened in the inventory (mutations with what they do, prime, age, perks). Usage: node parkinfo.mjs <src> (after tabhide.mjs, before redesign.mjs)
// The same answer as before (/me/inventory/dinos), only more of it is kept; nothing new is asked and nothing can be changed from here.
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", ov: "out/renderer/assets/overlay-R-SB6i0q.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 110)}`); T[k] = T[k].split(a).join(b); };

rep("main", "      perks: (d.perks || []).map((p) => ({ id: p.id, type: p.type }))\n    })),", `      primeData: d.primeData ?? null,
      elderStacks: d.elderReplicationStacks ?? null,
      parkedAt: d.parkedAt ?? null,
      ageMinutes: d.ageAfterFullGrowthMinutes ?? null,
      agingAlpha: d.agingAlpha ?? null,
      agingFrozen: !!d.agingFrozen,
      perks: (d.perks || []).map((p) => ({ id: p.id, type: p.type, multiplier: p.multiplier ?? null, expiresAt: p.expiresAt ?? null, note: p.note || "" }))
    })),`);

rep("ov", "const GroupWidget = /* @__PURE__ */ defineComponent({", `/** What each mutation does, in the words of the server's site. */
const MUTATION_INFO = {
  "Hemomania": "Extra damage on bleeding targets (5%).",
  "Accelerated Prey Drive": "More damage to animals below 35% health (10%).",
  "Hematophagy": "Restore thirst from corpses (15%).",
  "Osteophagic": "Consume bones to regenerate fractures faster.",
  "Hypermetabolic Inanition": "Lower hunger = more damage dealt (15%).",
  "Cannibalistic": "Adds your own species as preferred prey (for non-cannibal species).",
  "Augmented Tapetum": "Increased vision at night.",
  "Xerocole Adaptation": "Gain water from eating plants (15%).",
  "Hypervigilance": "Wider camera while eating/drinking, louder footsteps from others (50%).",
  "Truculency": "Higher chance to dismount latched animals when bucking (5%).",
  "Photosynthetic Regeneration": "Faster stamina regen during the day (10%).",
  "Cellular Regeneration": "Slightly faster health recovery (10%).",
  "Advanced Gestation": "Faster egg gestation, incubation, cooldown (50%).",
  "Sustained Hydration": "Water drains more slowly (20%).",
  "Enlarged Meniscus": "Fall damage hits stamina before health.",
  "Efficient Digestion": "Food drains more slowly (20%).",
  "Featherweight": "Footprints fade much faster (15%).",
  "Osteosclerosis": "Reduced fracture damage (20%).",
  "Wader": "Less hindered through shallow water (25%).",
  "Epidermal Fibrosis": "Increased bleed resistance (15%).",
  "Congenital Hypoalgesia": "Reduced incoming damage from larger species (15%).",
  "Photosynthetic Tissue": "Faster health / locked-health regen during the day (5%).",
  "Nocturnal": "Faster health / locked-health regen at night (5%).",
  "Hydro-regenerative": "Recover health faster during rain (25%).",
  "Increased Inspiratory Capacity": "Increased O\\u2082 capacity (15%).",
  "Hydrodynamic": "Increased swimming speed (15%).",
  "Submerged Optical Retention": "Increased underwater vision range (5%).",
  "Reabsorption": "Recover water during rain or while swimming in fresh water.",
  "Infrasound Communication": "Significantly less noise when chatting (50%).",
  "Sequential Hermaphroditism": "Changes asset sex. Not inherited by offspring.",
  "Barometric Sensitivity": "Warning before storms or droughts.",
  "Social Behavior": "Increased group size for the leader (\\u00d71.5).",
  "Tactile Endurance": "Convert incoming damage to stamina (25%).",
  "Gastronomic Regeneration": "Eating restores a small amount of health (5%).",
  "Prolific Reproduction": "Babies regen faster, need less food, grow faster (10%). Female only.",
  "Traumatic Thrombosis": "Prevents death from blood loss while resting.",
  "Parthenogenesis": "Nest without a mate. Not inherited. Female only.",
  "Multichambered Lungs": "Reduced stamina regeneration threshold (5%).",
  "Reniculate Kidneys": "Can drink saltwater.",
  "Enhanced Digestion": "Decreased nutrition decay rate (10%).",
  "Reinforced Tendons": "Jumping costs less stamina (25%).",
  "Heightened Ghrelin": "Greatly increased overeating capacity (25%)."
};
const PERK_INFO = { DOUBLE_XP: "2x XP", DOUBLE_CLAWCOINS: "2x Clawcoins", DOUBLE_AMBER: "2x Amber", LUCKY: "Lucky", SHINY: "Shiny", VETERAN: "Veteran", APEX: "Apex" };
/** What full age leaves of each stat: normal dinosaur, prime. */
const AGE_EFFECTS = [["Sprint speed", 0.85, 0.9], ["Acceleration", 0.75, 0.85], ["Turn rate", 0.8, 0.85], ["Attack", 0.9, 0.95], ["Defense", 0.85, 0.9], ["Bleed taken", 1.2, 1.1], ["Fracture taken", 1.2, 1.1], ["Max health", 0.8, 0.9], ["Healing", 0.8, 0.9], ["Max stamina", 0.8, 0.85], ["Stamina recovery", 0.75, 0.8], ["Stamina drain", 1.5, 1.25]];
const PARK_CSS = \`.pk{font-size:13px;line-height:1.35;color:rgba(255,255,255,.8);font-variant-numeric:tabular-nums}
.pk svg{width:15px;height:15px;flex:none;display:block}
.pk-top{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.02)}
.pk-vital{padding:10px 13px 11px;min-width:0}
.pk-vital+.pk-vital{border-left:1px solid rgba(255,255,255,.07)}
.pk-vital div{display:flex;align-items:center;gap:7px;color:rgba(255,255,255,.62)}
.pk-vital b{margin-left:auto;font-size:16px;font-weight:700;color:#fff}
.pk-vital p,.pk-stage p{height:4px;margin-top:7px;background:rgba(255,255,255,.09);overflow:hidden}
.pk-vital p i,.pk-stage p i{display:block;height:100%}
.pk-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(108px,1fr));gap:14px 20px;margin-top:16px}
.pk-fact{min-width:0}
.pk-fact span{display:block;font-size:12px;color:rgba(255,255,255,.5)}
.pk-fact b{display:block;font-size:17px;line-height:1.25;font-weight:700;color:#fff}
.pk-fact.gold b{color:#fcd34d}
.pk-fact i{display:block;font-style:normal;font-size:12px;color:rgba(255,255,255,.5)}
.pk h4{display:flex;align-items:baseline;gap:9px;margin:20px 0 9px;font-size:16px;font-weight:700;color:#fff}
.pk h4 b{font-size:13px;font-weight:600;color:rgba(255,255,255,.5)}
.pk-muts{display:grid;grid-template-columns:1fr 1fr;gap:7px}
.pk-mut{--c:167,139,250;display:flex;gap:11px;padding:10px 12px 11px;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.028);min-width:0}
.pk-mut.parent{--c:92,176,234}.pk-mut.elder{--c:236,170,86}
.pk-mut>span svg{width:18px;height:18px}.pk-mut>span{display:grid;place-items:center;width:32px;height:32px;flex:none;color:rgb(var(--c));background:rgba(var(--c),.13)}
.pk-mut div{min-width:0}
.pk-mut b{display:block;font-size:14.5px;line-height:1.2;font-weight:700;color:#fff}
.pk-mut em{display:block;margin-top:1px;font-style:normal;font-size:12px;font-weight:600;color:rgb(var(--c))}
.pk-mut p{margin-top:4px;font-size:12.5px;line-height:1.3;color:rgba(255,255,255,.62)}
.pk-steps{display:grid;grid-template-columns:repeat(10,1fr);gap:4px}
.pk-steps div{padding-top:6px;border-top:4px solid rgba(255,255,255,.12);text-align:center;font-size:12px;color:rgba(255,255,255,.42)}
.pk-steps .on{border-color:#e9b949;color:#fcd34d;font-weight:700}
.pk-age{display:grid;grid-template-columns:repeat(3,1fr);gap:0 22px}
.pk-age div{display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.06);color:rgba(255,255,255,.62)}
.pk-age b{font-weight:700;color:#f0a58f}
.pk-perks{display:flex;flex-wrap:wrap;gap:7px}
.pk-perk{padding:6px 11px;border:1px solid rgba(251,191,36,.3);background:rgba(251,191,36,.07)}
.pk-perk b{font-weight:700;color:#fcd34d}
.pk-perk span{color:rgba(255,255,255,.55)}
.pk-none{color:rgba(255,255,255,.5)}
.pk-id{margin-top:18px;font-size:12px;color:rgba(255,255,255,.42);word-break:break-all;user-select:text}
.pk-stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;pointer-events:none;color:#fff;font-variant-numeric:tabular-nums}
.pk-stage>div{padding:18px 20px;background:linear-gradient(180deg,rgba(10,8,18,.82),transparent)}
.pk-stage>div:last-child{padding-top:34px;background:linear-gradient(0deg,rgba(10,8,18,.88),transparent)}
.pk-stage span{font-size:13px;color:rgba(255,255,255,.6)}
.pk-stage h3{margin-top:1px;font-size:30px;line-height:1.1;font-weight:700;overflow-wrap:anywhere}
.pk-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}
.pk-stage .pk-tags b{display:flex;align-items:center;gap:5px;padding:3px 9px;font-size:13px;font-weight:700;color:#d9d2f5;background:rgba(167,139,250,.2)}
.pk-stage .pk-tags .f{color:#f9a8d4;background:rgba(244,114,182,.17)}.pk-stage .pk-tags .m{color:#93c5fd;background:rgba(96,165,250,.17)}
.pk-stage .pk-tags .gold{color:#fcd34d;background:rgba(251,191,36,.16)}.pk-stage .pk-tags .dead{color:#fca5a5;background:rgba(248,113,113,.18)}
.pk-stage .pk-tags svg{width:13px;height:13px}
.pk-grow{display:flex;align-items:baseline;justify-content:space-between}
.pk-grow b{font-size:26px;line-height:1;font-weight:700}
.pk-card{position:absolute;left:12px;right:12px;bottom:5px;display:flex;flex-wrap:wrap;gap:5px;pointer-events:none}
.pk-card b{display:flex;align-items:center;gap:4px;padding:2px 7px;font-size:12px;line-height:1.35;font-weight:700;color:#d9d2f5;background:#2b2447}
.pk-card .f{color:#f9a8d4;background:#3b1f35}.pk-card .m{color:#93c5fd;background:#1b2b48}.pk-card .gold{color:#fcd34d;background:#3b2f12}.pk-card .zero{color:rgba(255,255,255,.55);background:#211d30}
.pk-card svg{width:12px;height:12px;flex:none}
@media (max-width:1150px){.pk-muts{grid-template-columns:1fr}}\`;
document.head.append(Object.assign(document.createElement("style"), { textContent: PARK_CSS }));
const PARK_ICONS = {
  own: ["m10 16 1.5 1.5", "m14 8-1.5-1.5", "M15 2c-1.798 1.998-2.518 3.995-2.807 5.993", "m16.5 10.5 1 1", "m17 6-2.891-2.891", "M2 15c6.667-6 13.333 0 20-6", "m20 9 .891.891", "M3.109 14.109 4 15", "m6.5 12.5 1 1", "m7 18 2.891 2.891", "M9 22c1.798-1.998 2.518-3.995 2.807-5.993"],
  parent: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0", "M22 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"],
  elder: ["M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"],
  crown: ["M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z", "M5 21h14"]
};
const pkEl = (tag, cls, kids, key) => createBaseVNode(tag, { class: cls || null, key }, kids);
const pkBar = (v, color) => createBaseVNode("p", null, [createBaseVNode("i", { style: { width: Math.max(0, Math.min(100, v * 100)) + "%", background: color } })]);
const pkIcon = (name) => createBaseVNode("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }, PARK_ICONS[name].map((d) => createBaseVNode("path", { d })));
const pkObject = (v) => v && typeof v === "object" ? v : null;
const pkDay = (v) => {
  const d = v ? new Date(v) : null;
  return d && !isNaN(d) ? d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "";
};
function pkPrime(d) {
  const p = pkObject(d.primeData);
  if (!p) return null;
  const list = [];
  for (let i = 1; i <= 10; i++) if (\`bPrimeCondition\${i}\` in p) list.push([i, !!p[\`bPrimeCondition\${i}\`]]);
  return { ok: !!p.bIsEligiblePrime, list, met: list.filter((c) => c[1]).length };
}
function pkMutations(d) {
  const m = pkObject(d.mutationData), out = [];
  if (!m) return null;
  for (const [cls, label, key] of [["own", "Own", "MutationSlot#"], ["parent", "From parents", "ParentMutationSlot#"], ["elder", "Elder, set A", "ElderMutationSlot#A"], ["elder", "Elder, set B", "ElderMutationSlot#B"]]) for (let i = 1; i <= 4; i++) {
    const k = key.replace("#", i), name = typeof m[k] === "string" ? m[k].trim() : "";
    if (name && name !== "None") out.push({ k, cls, label: \`\${label} \\u00b7 slot \${i}\`, name });
  }
  return out;
}
function pkAge(d, isPrime) {
  if (d.ageMinutes == null && d.agingAlpha == null) return null;
  const min = Math.max(0, Number(d.ageMinutes) || 0), a = Math.max(0, Math.min(1, Number(d.agingAlpha) || 0));
  if (d.growth < 0.999 && !d.agingFrozen && !min) return null;
  const phase = a >= 1 ? "Fully aged" : a > 0 ? \`Declining, \${Math.round(a * 100)}%\` : "Full stats";
  return { time: min >= 60 ? \`\${Math.floor(min / 60)}h \${Math.floor(min % 60)}m\` : \`\${Math.floor(min)}m\`, phase: d.agingFrozen ? "Frozen, " + phase.toLowerCase() : phase, effects: a > 0 ? AGE_EFFECTS.map(([k, n, p]) => [k, Math.round(((isPrime ? p : n) - 1) * a * 1e3) / 10]).filter((e) => e[1]) : [] };
}
/** Over the 3D model: who it is and how far grown. */
const ParkedStage = /* @__PURE__ */ defineComponent({
  __name: "ParkedStage",
  props: { dino: {} },
  setup(props) {
    const h = pkEl;
    return () => {
      const d = props.dino, species = d.dinosaurClass.replace(/^BP_/, "").replace(/_C$/, ""), name = d.customName || d.dinosaurName || species, skin = pkObject(d.skinData), sex = skin && getField(skin, "bIsFemale");
      return h("div", "pk-stage", [
        h("div", "", [
          h("span", "", (name === species ? "" : species + " \\u00b7 ") + "#" + String(d.uniqueID || d.id).slice(-6).toUpperCase()),
          h("h3", "", name),
          h("div", "pk-tags", [
            ...typeof sex === "boolean" ? [h("b", sex ? "f" : "m", sex ? "Female" : "Male", "sex")] : [],
            ...pkPrime(d)?.ok ? [h("b", "gold", [pkIcon("crown"), createTextVNode("Prime")], "prime")] : [],
            ...d.isDead ? [h("b", "dead", "Dead", "dead")] : [],
            ...d.perks.filter((k) => k.type === "SHINY" || k.type === "APEX" || k.type === "VETERAN").map((k) => h("b", "", PERK_INFO[k.type], k.id))
          ])
        ]),
        h("div", "", [h("div", "pk-grow", [h("span", "", "Growth"), h("b", "", Math.round(d.growth * 100) + "%")]), pkBar(d.growth, "linear-gradient(90deg,#7c5ce0,#c4b5fd)")])
      ]);
    };
  }
});
/** On the picture in the list: prime, sex and number of mutations. What the server does not send is left out. */
const ParkedTags = /* @__PURE__ */ defineComponent({
  __name: "ParkedTags",
  props: { dino: {} },
  setup(props) {
    const h = pkEl;
    return () => {
      const d = props.dino, skin = pkObject(d.skinData), sex = skin && getField(skin, "bIsFemale"), muts = pkMutations(d);
      return h("div", "pk-card", [
        ...pkPrime(d)?.ok ? [h("b", "gold", [pkIcon("crown"), createTextVNode("Prime")], "prime")] : [],
        ...typeof sex === "boolean" ? [h("b", sex ? "f" : "m", sex ? "Female" : "Male", "sex")] : [],
        ...muts ? [h("b", muts.length ? "" : "zero", [pkIcon("own"), createTextVNode(muts.length + " Mut")], "mut")] : []
      ]);
    };
  }
});
/** Everything else known about a parked dinosaur. What the server does not send is left out. */
const ParkedInfo = /* @__PURE__ */ defineComponent({
  __name: "ParkedInfo",
  props: { dino: {} },
  setup(props) {
    const h = pkEl, VITALS = [["health", "Health", Heart, "#e5604f"], ["stamina", "Stamina", Zap, "#84c46c"], ["hunger", "Food", Drumstick, "#e6a551"], ["thirst", "Water", Droplets, "#5cb0ea"]];
    const fact = (label, value, more = "", cls = "") => h("div", "pk-fact " + cls, [h("span", "", label), h("b", "", value), ...more ? [h("i", "", more)] : []], label);
    const part = (text, note, content) => h("section", "", [h("h4", "", [h("span", "", text), ...note ? [h("b", "", note)] : []]), content], text);
    return () => {
      const d = props.dino, muts = pkMutations(d), p = pkPrime(d), g = pkAge(d, !!p?.ok);
      const facts = [
        ...p ? [fact("Prime", p.ok ? "Eligible" : "Not eligible", "", p.ok ? "gold" : "")] : [],
        ...g ? [fact("Age when grown", g.time, g.phase)] : [],
        ...d.elderStacks != null ? [fact("Elder stacks", String(d.elderStacks))] : [],
        ...pkDay(d.parkedAt) ? [fact("Parked on", pkDay(d.parkedAt))] : [],
        ...d.status && d.status !== "parked" ? [fact("Status", d.status)] : []
      ];
      return h("div", "pk", [
        h("div", "pk-top", VITALS.map(([k, label, icon, color]) => h("div", "pk-vital", [h("div", "", [createVNode(icon, { style: "color:" + color }), h("span", "", label), h("b", "", String(Math.round(d[k] * 100)))]), pkBar(d[k], color)], k)), "vitals"),
        ...facts.length ? [h("div", "pk-facts", facts, "facts")] : [],
        part("Mutations", muts?.length ? String(muts.length) : "", muts?.length ? h("div", "pk-muts", muts.map((m) => h("div", "pk-mut " + m.cls, [h("span", "", [pkIcon(m.cls)]), h("div", "", [h("b", "", m.name), h("em", "", m.label), ...MUTATION_INFO[m.name] ? [h("p", "", MUTATION_INFO[m.name])] : []])], m.k))) : h("p", "pk-none", muts ? "This dinosaur has no mutations." : "The server sent no mutations for this dinosaur.")),
        ...d.perks.length ? [part("Perks", "", h("div", "pk-perks", d.perks.map((k) => h("div", "pk-perk", [h("b", "", k.multiplier && k.multiplier !== 2 ? (PERK_INFO[k.type] || String(k.type)).replace(/^2x /, "") + " \\u00d7" + k.multiplier : PERK_INFO[k.type] || String(k.type)), h("span", "", [pkDay(k.expiresAt) && " until " + pkDay(k.expiresAt), k.note && " " + k.note].filter(Boolean).join(","))], k.id))))] : [],
        ...p?.list.length ? [part("Prime conditions", \`\${p.met} of \${p.list.length} met\`, h("div", "pk-steps", p.list.map(([i, met]) => h("div", met ? "on" : "", String(i), i))))] : [],
        ...g?.effects.length ? [part("Effect of age", "", h("div", "pk-age", g.effects.map(([k, v]) => h("div", "", [h("span", "", k), h("b", "", (v > 0 ? "+" : "\\u2212") + Math.abs(v) + "%")], k))))] : [],
        h("p", "pk-id", "ID " + d.uniqueID, "id")
      ]);
    };
  }
});
const GroupWidget = /* @__PURE__ */ defineComponent({`);

/* wider window; the text scrolls, the redeem button stays in sight */
rep("ov", 'class: "panel relative flex w-[1080px] max-w-[94vw] flex-col animate-fade-in",\n  style: { "height": "84vh" }', 'class: "panel relative flex w-[1080px] max-w-[94vw] flex-col animate-fade-in",\n  style: { "height": "84vh", "width": "1280px" }');
rep("ov", 'const _hoisted_12$1 = { class: "flex min-h-0 flex-col overflow-y-auto" };', 'const _hoisted_12$1 = { class: "flex min-h-0 flex-col" };');
rep("ov", 'const _hoisted_22 = { class: "mt-auto pt-5" };', 'const _hoisted_22 = { class: "mt-auto pt-3" };');
rep("ov", 'const _hoisted_10$1 = {\n  key: 2,\n  class: "grid min-h-0 flex-1 gap-5 px-5 pb-5 lg:grid-cols-[minmax(0,1fr)_360px]"\n};', 'const _hoisted_10$1 = {\n  key: 2,\n  class: "grid min-h-0 flex-1 gap-5 px-5 pb-5",\n  style: { "grid-template-columns": "minmax(0,1fr) minmax(0,1.32fr)", "grid-template-rows": "minmax(0,1fr)" }\n};');
const hint = '_cache2[18] || (_cache2[18] = createBaseVNode("div", { class: "pointer-events-none absolute bottom-3 left-0 right-0 text-center text-[10px] text-white/30" }, "Drag to rotate · scroll to zoom", -1))';
rep("ov", hint, 'createVNode(ParkedStage, { dino: selectedDino.value }, null, 8, ["dino"])');
const a = T.ov.indexOf('              createBaseVNode("p", _hoisted_13$1,'), end = '              createBaseVNode("div", _hoisted_22, [', b = T.ov.indexOf(end, a);
if (a < 0 || b < 0 || b - a > 4500) throw new Error("details not found " + (b - a));
T.ov = T.ov.slice(0, a) + '              createBaseVNode("div", { key: selectedDino.value.id, class: "min-h-0 flex-1 overflow-y-auto", style: { "padding-right": "12px" } }, [\n                createVNode(ParkedInfo, { dino: selectedDino.value }, null, 8, ["dino"])\n              ]),\n' + T.ov.slice(b);
// The whole animal also fits when the picture is higher than wide.
rep("ov", "      camera.position.set(...VIEW_CAMERA.position);\n", "      const back = Math.max(1, 1.5 / (w / h));\n      camera.position.set(...VIEW_CAMERA.position.map((v, i) => VIEW_CAMERA.target[i] + (v - VIEW_CAMERA.target[i]) * back));\n");
rep("ov", "      controls.maxDistance = 8;\n", "      controls.maxDistance = 12;\n");
const fade = '                        _cache2[30] || (_cache2[30] = createBaseVNode("div", { class: "pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0f0c19] via-[#0f0c19]/80 to-transparent" }, null, -1))';
rep("ov", fade, fade + ',\n                        createVNode(ParkedTags, { dino: d }, null, 8, ["dino"])');
rep("ov", '"Click to view & redeem"', '"Click for details"');
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("parkinfo ok");
