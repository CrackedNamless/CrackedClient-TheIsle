// Quests (F6 and the Quests page): finished ones first with their rewards, then the others in even rows; the settings of the tracker open with a button. Styles: art/quests-ui.css. Usage: node questui.mjs <src> (after quests.mjs and redesign.mjs)
import fs from "node:fs"; import path from "node:path";
const A = path.join(process.argv[2], "out/renderer/assets"), HUB = path.join(A, "SocialHub-Bs_qHbVL.js"), OVER = path.join(A, "overlay-R-SB6i0q.js"), CSS = path.join(A, "SocialHub-NctZCXN1.css"), INDEX = path.join(A, "index-B4mhdEDq.js");
let t; const rep = (a, b) => { const c = t.split(a).length - 1; if (c !== 1) throw new Error(`questui: expected 1, found ${c}: ${a.slice(0, 90)}`); t = t.replace(a, () => b); };
t = fs.readFileSync(HUB, "utf8");
rep('const UserPlus = createLucideIcon("user-plus", [', `const QmSliders = createLucideIcon("sliders", [
  ["path", { d: "M3 6h10M19 6h2M3 12h2M11 12h10M3 18h8M17 18h4", key: "a" }],
  ["circle", { cx: "16", cy: "6", r: "2.5", key: "b" }],
  ["circle", { cx: "8", cy: "12", r: "2.5", key: "c" }],
  ["circle", { cx: "14", cy: "18", r: "2.5", key: "d" }]
]);
const UserPlus = createLucideIcon("user-plus", [`);
// Money is counted in hundredths.
rep('  const fmt = (n) => hours ? ', '  const fmt = (n) => o.type === "spend_currency" ? Math.floor(n / 100).toLocaleString(void 0, { useGrouping: "always" }) : hours ? ');
rep('r.amount + " XP" : (r.amount / 100).toLocaleString() +', 'r.amount.toLocaleString(void 0, { useGrouping: "always" }) + " XP" : (r.amount / 100).toLocaleString(void 0, { useGrouping: "always" }) +');
// Up and down: past the next quest that can be seen, not past one of another group.
rep(`      const ids = t.value.questIds;
      const i = ids.indexOf(q.id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= ids.length) return;
      [ids[i], ids[j]] = [ids[j], ids[i]];
`, `      const ids = t.value.questIds, seen = active.value.filter(isTracked).map((x) => x.id), to = seen[seen.indexOf(q.id) + dir];
      if (to === void 0 || !ids.includes(q.id)) return;
      ids.splice(ids.indexOf(q.id), 1);
      ids.splice(ids.indexOf(to) + (dir > 0 ? 1 : 0), 0, q.id);
`);
const a = t.indexOf('    return (_ctx, _cache) => {\n      return openBlock(), createElementBlock("div", _hoisted_1$4, ['), b = t.indexOf("const QuestManager = ", a); if (a < 0 || b < 0) throw new Error("questui: panel not found");
t = t.slice(0, a) + `    const ready = computed(() => ordered.value.filter((q) => q.status === "completed")), past = computed(() => ordered.value.filter((q) => q.status === "claimed"));
    const active = computed(() => ordered.value.filter((q) => q.status !== "completed" && q.status !== "claimed"));
    const setOpen = /* @__PURE__ */ ref(false), over = /* @__PURE__ */ ref(null);
    const sumText = (list) => {
      const sums = /* @__PURE__ */ new Map();
      for (const q of list) for (const r of q.template.rewards || []) sums.set(r.type, (sums.get(r.type) || 0) + (Number(r.amount) || 0));
      return [...sums].map(([type, amount]) => rewardText({ type, amount })).join(", ");
    };
    const e = createBaseVNode, icon = (i, size = 15) => createVNode(i, { size, "aria-hidden": "true" });
    const eye = (on, can, title, run) => e("button", { type: "button", class: "qm-eye", "aria-pressed": on, disabled: !can, title, "aria-label": title, onClick: run }, [icon(on ? Eye : EyeOff, 17)]);
    const pay = (list) => e("div", { class: "qm-pay" }, (list || []).map((r, i) => e("span", { key: i }, rewardText(r))));
    const goals = (list, progress) => e("div", { class: "qm-goals" }, (list || []).map((o, i) => {
      const p = objectiveProgress(o, progress);
      return e("div", { key: i, class: "qm-goal" + (p.done ? " is-done" : "") }, [e("span", { title: p.label }, p.label), e("span", null, p.text), e("div", { class: "qm-track" }, [e("i", { style: { width: p.pct + "%" } })])]);
    }));
    const meta = (rarity, parts) => e("div", { class: "qm-meta" }, [rarity ? e("b", { key: "r", style: { color: rarityColor(rarity) } }, rarity) : null, ...parts.filter(Boolean).map((p, i) => typeof p === "string" ? e("span", { key: i }, p) : p)]);
    const name = (n) => e("div", { class: "qm-name", title: n }, n);
    const CATEGORY = { daily: "Daily", weekly: "Weekly", permanent: "Permanent" };
    const left = (q) => {
      if (!q.cycleEndsAt || q.status === "claimed") return null;
      const text = formatCountdown(q.cycleEndsAt, now.value), soon = new Date(q.cycleEndsAt).getTime() - now.value < 36e5;
      return e("span", { key: "left", class: soon ? "soon" : "" }, text === "resetting" ? text : text + " left");
    };
    const questRow = (q) => {
      const on = isTracked(q), done = q.status === "completed", old = q.status === "claimed", c = questCategory(q), drag = on && !done && !old;
      const about = meta(q.template.rarity, [CATEGORY[c], left(q), on && !old && !t.value.show[c] ? "Hidden in the tracker" : null]);
      return e("div", {
        key: q.id,
        class: "qm-row" + (done ? " is-ready" : old ? " is-past" : "") + (over.value === q.id && dragId.value !== null && dragId.value !== q.id ? " is-over" : "") + (dragId.value === q.id ? " is-drag" : ""),
        draggable: drag,
        onDragstart: () => onDragStart(q),
        onDragend: () => { dragId.value = over.value = null; },
        onDragover: (ev) => { if (drag) { ev.preventDefault(); over.value = q.id; } },
        onDrop: () => { onDrop(q); over.value = null; }
      }, [
        old ? e("span", { key: "eye" }) : eye(on, true, on ? "Remove from the tracker" : "Show in the tracker", () => toggleTrack(q)),
        e("div", { key: "about", style: { minWidth: 0 } }, old ? [name(q.template.name)] : [name(q.template.name), e("p", { class: "qm-text", title: q.template.description }, q.template.description || ""), about]),
        old ? null : goals(q.template.objectives, q.progress),
        pay(q.template.rewards),
        e("div", { key: "end", class: "qm-end" }, done ? [e("button", { type: "button", class: "qm-go", disabled: claiming.value !== null, onClick: () => claim(q) }, claiming.value === q.id ? "Claiming" : "Claim")] : old ? "Claimed" : [
          drag ? e("div", { key: "move", class: "qm-move" }, [
            e("button", { type: "button", title: "Move up", "aria-label": "Move up", onClick: () => move(q, -1) }, [icon(ChevronUp, 17)]),
            e("button", { type: "button", title: "Move down", "aria-label": "Move down", onClick: () => move(q, 1) }, [icon(ChevronDown, 17)])
          ]) : null,
          e("span", { key: "pct", class: "qm-pct" }, Math.floor(questCompletion(q) * 100) + "%")
        ])
      ]);
    };
    const achRow = (x) => {
      const can = isTrackableAchievement(x), on = isAchTracked(x), old = x.unlocked || isHiddenAch(x);
      return e("div", { key: "a" + x.id, class: "qm-row" + (old ? " is-past" : "") }, [
        old ? e("span", { key: "eye" }) : eye(on, can, !can ? "No live progress for this achievement" : on ? "Remove from the tracker" : "Show in the tracker", () => toggleAchTrack(x)),
        e("div", { key: "about", style: { minWidth: 0 } }, [
          name(isHiddenAch(x) && x.name === "???" ? "Hidden achievement" : x.name),
          old ? null : e("p", { key: "text", class: "qm-text", title: x.description }, x.description || ""),
          old ? null : meta(x.rarity, [on && !t.value.show.achievements ? "Hidden in the tracker" : null])
        ]),
        old ? null : goals(x.objectives, x.progress),
        pay(x.rewards),
        e("div", { key: "end", class: "qm-end" }, x.unlocked ? x.unlockedAt ? new Date(x.unlockedAt).toLocaleDateString() : "Unlocked" : isHiddenAch(x) ? "Locked" : [e("span", { key: "pct", class: "qm-pct" }, Math.floor(achievementCompletion(x) * 100) + "%")])
      ]);
    };
    const head = (key, title, note, more) => e("div", { key: "head-" + key, class: "qm-head" }, [e("span", null, title), note ? e("small", { key: "note" }, note) : null, more || null]);
    const toggle = (key, label, hint) => createVNode(_sfc_main$6, { key, modelValue: t.value[key], "onUpdate:modelValue": (v) => t.value[key] = v, label, hint });
    const trackerSettings = () => e("div", { key: "set", class: "qm-set" }, [
      e("div", { key: "show", class: "qm-line wide" }, [e("span", null, "Show in the tracker"), e("div", { class: "qm-pick" }, CATEGORIES.map((c) => e("button", { key: c.key, type: "button", class: "qm-chip", "aria-pressed": !!t.value.show[c.key], onClick: () => t.value.show[c.key] = !t.value.show[c.key] }, [icon(t.value.show[c.key] ? Check : EyeOff, 13), e("span", null, c.label)])))]),
      toggle("enabled", "Show tracker in game"),
      toggle("trackAll", "Track everything", "Off: only the quests with an open eye."),
      toggle("showCompleted", "Keep finished quests until claimed"),
      toggle("compact", "Compact rows", "Without progress bars."),
      e("label", { key: "sort", class: "qm-line" }, [e("span", null, "Order"), e("select", { class: "field", value: t.value.sort, onChange: (ev) => t.value.sort = ev.target.value }, [["manual", "My order"], ["progress", "Most progress first"], ["expiry", "Expiring soonest"], ["rarity", "Rarity"]].map(([v, l]) => e("option", { key: v, value: v, selected: t.value.sort === v }, l)))]),
      e("label", { key: "max", class: "qm-line" }, [e("span", null, "Quests on screen"), e("span", { style: { display: "flex", alignItems: "center" } }, [e("input", { type: "range", min: 1, max: 12, value: t.value.maxVisible, style: { "--fill": (t.value.maxVisible - 1) / 11 * 100 + "%" }, onInput: (ev) => t.value.maxVisible = Number(ev.target.value) }), e("output", null, String(t.value.maxVisible))])]),
      e("p", { key: "hint", class: "qm-hint wide" }, "To change the size of the tracker, drag its violet corner while you arrange the overlay.")
    ]);
    const tabs = [{ key: "all", label: "All" }, ...CATEGORIES];
    return () => {
      const s = state2, first = s.loading && !s.loadedAt, list = [];
      if (showQuests.value) {
        if (ready.value.length) list.push(head("ready", "Ready to claim", sumText(ready.value), e("button", { key: "all", type: "button", class: "qm-go", disabled: claiming.value !== null, onClick: claimAll }, claimAllAt.value ? "Claiming " + claimAllAt.value : "Claim all")), ...ready.value.map(questRow));
        if (active.value.length) list.push(head("active", "In progress", view.value === "all" ? "" : { daily: s.dailyResetsAt, weekly: s.weeklyResetsAt }[view.value] ? "New quests in " + formatCountdown(view.value === "daily" ? s.dailyResetsAt : s.weeklyResetsAt, now.value) : ""), ...active.value.map(questRow));
      }
      if (showAchievements.value && s.achievements.length) list.push(head("ach", "Achievements", unlockedCount.value + " of " + s.achievements.length + " unlocked"), ...orderedAchievements.value.map(achRow));
      if (showQuests.value && past.value.length) list.push(head("past", "Claimed", String(past.value.length)), ...past.value.map(questRow));
      if (!list.length && !s.error) list.push(e("div", { key: "empty", class: "qm-empty" }, first ? "Loading quests…" : view.value === "all" ? "No quests right now." : view.value === "achievements" ? "No achievements right now." : "No " + view.value + " quests right now."));
      return e("div", { class: "qm" }, [
        e("div", { key: "bar", class: "qm-bar" }, [
          e("div", { class: "qm-tabs", role: "tablist" }, tabs.map((c) => e("button", { key: c.key, type: "button", role: "tab", class: "qm-tab", "aria-selected": view.value === c.key, onClick: () => view.value = c.key }, [c.label, e("span", { key: "n" }, String(c.key === "all" ? s.quests.filter((q) => q.status !== "claimed").length : countFor(c.key)))]))),
          e("div", { class: "qm-tools" }, [
            e("button", { type: "button", class: "qm-tool", "aria-expanded": setOpen.value, onClick: () => setOpen.value = !setOpen.value }, [icon(QmSliders), e("span", null, "Tracker")]),
            e("button", { type: "button", class: "qm-tool", title: "Refresh", "aria-label": "Refresh", disabled: s.loading, onClick: () => void refresh2() }, [createVNode(RefreshCw, { size: 15, class: s.loading ? "animate-spin" : "" })])
          ])
        ]),
        setOpen.value ? trackerSettings() : null,
        s.error ? e("div", { key: "error", class: "qm-note bad", role: "alert" }, "The quests could not be loaded: " + s.error) : null,
        message.value ? e("div", { key: "message", class: "qm-note" + (message.value.ok ? "" : " bad"), role: "status" }, message.value.text) : null,
        e("div", { key: "list", class: "qm-list" }, list)
      ]);
    };
  }
});
` + t.slice(b); fs.writeFileSync(HUB, t);
t = fs.readFileSync(OVER, "utf8");
rep('  class: "panel relative flex w-[860px] max-w-[94vw] flex-col animate-fade-in",\n  style: { "height": "82vh" }\n};\nconst _hoisted_2$4 = { class: "flex items-start justify-between gap-4 p-5 pb-3" };', '  class: "panel relative flex max-w-[94vw] flex-col animate-fade-in",\n  style: { "height": "82vh", "width": "960px" }\n};\nconst _hoisted_2$4 = { class: "flex items-center justify-between gap-4 px-5 pt-4 pb-1" };');
rep(`              createBaseVNode("div", { class: "eyebrow" }, "Quest tracker"),
              createBaseVNode("div", { class: "font-display text-3xl leading-none tracking-[0.08em] text-white" }, "QUESTS"),
              createBaseVNode("div", { class: "mt-0.5 text-xs text-white/40" }, "Tick what you want on screen, drag to reorder, claim finished quests. Same quests as dinoden.gg/quests.")
`, `              createBaseVNode("div", { class: "font-display text-3xl leading-none tracking-[0.08em] text-white" }, "QUESTS")
`);
fs.writeFileSync(OVER, t);
t = fs.readFileSync(INDEX, "utf8");
rep('"Same quests as dinoden.gg/quests. Tick what the in-game tracker shows, reorder by dragging, and claim rewards. In game: "', '"The eye shows a quest in the in-game tracker; drag quests to change their order. In game: "');
fs.writeFileSync(INDEX, t);
fs.appendFileSync(CSS, fs.readFileSync("art/quests-ui.css", "utf8")); console.log("quest panel ok");
