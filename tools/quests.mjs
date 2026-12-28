// "Claim all" button in the quest manager (Quests page and in-game panel). Usage: node quests.mjs <src> (after sitemap.mjs)
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], F = { main: "out/main/index.js", hub: "out/renderer/assets/SocialHub-Bs_qHbVL.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
rep("main", 'if (!res.ok) return { ok: false, message: data?.error || `Request failed (${res.status})` };\n    const rewards = Array.isArray(data?.rewards)', 'if (!res.ok) return { ok: false, status: res.status, message: data?.error || `Request failed (${res.status})` };\n    const rewards = Array.isArray(data?.rewards)');
rep("main", '    return { ok: true, message: rewards ? `Rewards claimed: ${rewards}` : "Rewards claimed" };', '    return { ok: true, message: rewards ? `Rewards claimed: ${rewards}` : "Rewards claimed", rewards: Array.isArray(data?.rewards) ? data.rewards : [] };');
rep("main", '      auth.sessionInvalid();\n      return { ok: false, message: "Session expired" };\n    }\n    if (!res.ok) return { ok: false, status:', '      auth.sessionInvalid();\n      return { ok: false, status: 401, message: "Session expired" };\n    }\n    if (!res.ok) return { ok: false, status:');
rep("hub", "    const claimable = computed(() => state2.quests.filter((q) => q.status === \"completed\").length);\n", `    const claimable = computed(() => state2.quests.filter((q) => q.status === "completed").length);
    const claimAllAt = /* @__PURE__ */ ref(null);
    /** Claims every finished quest, one after the other. */
    async function claimAll() {
      if (claiming.value) return;
      const list = state2.quests.filter((q) => q.status === "completed").map((q) => q.id);
      if (!list.length) return;
      message.value = null;
      const sums = /* @__PURE__ */ new Map();
      let done = 0, error = "";
      try {
        for (const [i, id] of list.entries()) {
          claiming.value = id;
          claimAllAt.value = \`\${i + 1}/\${list.length}\`;
          if (i) await new Promise((r) => setTimeout(r, 300));
          let res;
          try {
            res = await window.crackedClient.quests.claim(id);
          } catch (e) {
            res = { ok: false, status: 0, message: e.message };
          }
          if (res.ok) {
            done++;
            for (const r of res.rewards || []) sums.set(r.type, (sums.get(r.type) || 0) + (Number(r.amount) || 0));
            continue;
          }
          error ||= res.message;
          // Signed out, too many requests or server not reachable: the others would fail too.
          if (!res.status || res.status === 401 || res.status === 429 || res.status >= 500) break;
        }
        const got = [...sums].map(([type, amount]) => rewardText({ type, amount })).join(", ");
        message.value = { ok: done === list.length, text: \`\${done} of \${list.length} quests claimed\${got ? \`: \${got}\` : ""}\${error ? \`. \${error}\` : ""}\` };
        await refresh2();
      } finally {
        claiming.value = null;
        claimAllAt.value = null;
      }
    }
`);
rep("hub", 'toDisplayString(claimable.value) + " ready to claim", 1)) : createCommentVNode("", true)\n', `toDisplayString(claimable.value) + " ready to claim", 1)) : createCommentVNode("", true),
            claimable.value || claimAllAt.value ? (openBlock(), createElementBlock("button", {
              key: "claim-all",
              type: "button",
              class: "btn !py-1 !px-2.5 text-[11px]",
              disabled: claiming.value !== null,
              onClick: claimAll
            }, [
              claimAllAt.value ? (openBlock(), createBlock(unref(RefreshCw), { key: 0, class: "h-3 w-3 animate-spin" })) : (openBlock(), createBlock(unref(Check), { key: 1, class: "h-3 w-3" })),
              createTextVNode(" " + toDisplayString(claimAllAt.value ? "Claiming " + claimAllAt.value : "Claim all"), 1)
            ], 8, ["disabled"])) : createCommentVNode("", true)
`);
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("quests ok");
