// Friends (F5 and the Friends page) in the look of the quests: rows with one line of facts, only what is missing for a teleport, conversations next to the open one. Also the middle line of the small widgets. Styles: art/friends-ui.css, art/align-ui.css. Usage: node friendsui.mjs <src> (after questui.mjs and favfriends.mjs)
import fs from "node:fs"; import path from "node:path";
const A = path.join(process.argv[2], "out/renderer/assets"), HUB = path.join(A, "SocialHub-Bs_qHbVL.js"), OVER = path.join(A, "overlay-R-SB6i0q.js"), INDEX = path.join(A, "index-B4mhdEDq.js");
let t; const rep = (a, b) => { const c = t.split(a).length - 1; if (c !== 1) throw new Error(`friendsui: expected 1, found ${c}: ${a.slice(0, 90)}`); t = t.replace(a, () => b); };
/** Replaces what a component draws, its logic stays. `keep`: the new drawing comes first, the old one follows. */
const draw = (name, code, keep = false) => {
  const i = t.indexOf(`  __name: "${name}",`), a = t.indexOf("    return (_ctx, _cache) => {\n", i), b = t.indexOf(`const ${name} = `, a), next = t.indexOf('  __name: "', i + 12);
  if (i < 0 || a < 0 || b < 0 || next > 0 && next < b) throw new Error("friendsui: " + name + " not found");
  t = t.slice(0, a) + code + (keep ? t.slice(a) : "  }\n});\n" + t.slice(b));
};
t = fs.readFileSync(HUB, "utf8");
rep('const _hoisted_1$3 = { class: "flex h-full min-h-0 flex-col" };\n', `const _hoisted_1$3 = { class: "flex h-full min-h-0 flex-col" };
const frIcon = (i, size = 16, cls = "") => createVNode(i, { size, class: cls, "aria-hidden": "true" });
const frPic = (u, status, small) => createBaseVNode("div", { key: "pic", class: "fr-pic" + (small ? " small" : ""), "data-letter": u?.avatar ? "" : (u?.username || "?").slice(0, 1).toUpperCase() }, [
  u?.avatar ? createBaseVNode("img", { key: "img", src: u.avatar, alt: "" }) : null,
  status ? createBaseVNode("i", { key: "dot", class: status }) : null
]);
const frName = (name, more) => createBaseVNode("div", { class: "fr-name" }, [createBaseVNode("span", { title: name }, name), more ? createBaseVNode("small", { key: "more" }, more) : null]);
const frMoney = (i) => i.cost.toLocaleString(void 0, { useGrouping: "always" }) + (i.currency === "AMBERSHARDS" ? " AS" : " CC");
/** The line to write in, with the emotes. */
const frWrite = ({ input, text, open, groups, send, add, hint, max }) => createBaseVNode("div", { key: "write", class: "fr-write" }, [
  open.value ? createBaseVNode("div", { key: "emotes", class: "fr-emotes" }, groups.flatMap((g) => [
    createBaseVNode("h6", { key: "h" + g.category }, g.category),
    createBaseVNode("div", { key: g.category }, g.emotes.map((x) => createBaseVNode("button", { key: x.name, type: "button", title: ":" + x.name + ":", onClick: () => add(x.name) }, x.emoji)))
  ])) : null,
  createBaseVNode("input", { key: "in", ref: input, class: "fr-in", value: text.value, placeholder: hint, "aria-label": hint, maxlength: max, onInput: (ev) => text.value = ev.target.value, onKeydown: (ev) => {
    if (ev.key !== "Enter" || ev.isComposing) return;
    ev.preventDefault();
    void send();
  } }),
  createBaseVNode("button", { key: "smile", type: "button", class: "fr-ico", title: "Emotes", "aria-label": "Emotes", "aria-expanded": open.value, onClick: () => open.value = !open.value }, [frIcon(Smile, 17)]),
  createBaseVNode("button", { key: "send", type: "button", class: "qm-go", title: "Send", "aria-label": "Send", disabled: !text.value.trim(), onClick: () => void send() }, [frIcon(Send, 16)])
]);
`);
/* clan: the small chat in game keeps its own drawing */
draw("ClanChatPane", `    if (!props.compact) {
      const e = createBaseVNode;
      return () => {
        const c = state2.clan;
        if (!c.info) return e("div", { key: "none", class: "fr-none" }, [frIcon(Shield, 30), e("span", null, "You are not in a clan. Join or create one on dinoden.gg to use the clan chat.")]);
        return e("div", { key: "clan", class: "fr-talk", style: { paddingTop: "10px" } }, [
          e("header", null, [e("span", { style: { color: c.info.color } }, "[" + c.info.tag + "] " + c.info.name), e("small", null, "Only members can read this")]),
          e("div", { key: "log", ref: list, class: "fr-log" }, [
            c.hasMore && props.interactive ? e("button", { key: "old", type: "button", class: "fr-old", onClick: () => loadClanChat2(items.value[0]?.id) }, "Show older messages") : null,
            items.value.length ? null : e("div", { key: "empty", class: "qm-empty" }, "No messages yet."),
            ...items.value.map((m) => e("div", { key: m.id, class: "fr-clan" }, [
              e("time", null, time(m.createdAt)),
              e("div", null, [e("b", { style: { color: c.info.color || "#4cc9e0" } }, m.user.username), e("span", { innerHTML: renderChatText(m.text) })])
            ]))
          ]),
          props.interactive ? frWrite({ input, text, open: showEmotes, groups: emoteGroups.value, send, add: addEmote, hint: "Message your clan", max: 500 }) : null
        ]);
      };
    }
`, true);
draw("FriendsPane", `    const e = createBaseVNode;
    const seenAgo = (iso) => {
      const min = (Date.now() - new Date(iso).getTime()) / 6e4;
      if (!iso || !Number.isFinite(min)) return "Offline";
      if (min < 60) return "Last seen " + Math.max(1, Math.round(min)) + " min ago";
      if (min < 1440) return "Last seen " + Math.round(min / 60) + " h ago";
      const d = Math.round(min / 1440);
      return d <= 30 ? "Last seen " + (d === 1 ? "yesterday" : d + " days ago") : "Last seen " + since(iso);
    };
    const TITLES = { favourites: "Favourites", inGame: "In game", online: "On the website", offline: "Offline" };
    const friendRow = (f) => {
      const info = state2.teleportInfo, playing = f.status === "in_game", tp = playing && info.enabled, missing = tp ? teleportChecks(f).filter((c) => !c.ok) : [], pay = confirmKey.value === "tp" + f.id, sure = confirmKey.value === "rm" + f.id;
      const star = isFav(f) ? "Remove from favourites" : "Add to favourites";
      return e("div", { key: f.id, class: "friend fr-row" + (f.status === "offline" && !isFav(f) ? " is-off" : "") }, [
        e("button", { type: "button", class: "fr-star", title: star, "aria-label": star, "aria-pressed": isFav(f), onClick: () => setFav(f, !isFav(f)) }, [frIcon(FavStar, 16)]),
        frPic(f, f.status),
        e("div", { style: { minWidth: 0 } }, [
          frName(f.username, "Level " + f.level),
          e("div", { class: "fr-sub" }, playing ? [prettyDino(f.dinoClass), f.serverName].filter(Boolean).join(" · ") : f.status === "online" ? "Online on the website" : seenAgo(f.lastOnlineAt)),
          missing.length ? e("div", { key: "need", class: "fr-need", title: teleportHint(f) }, "To teleport: " + missing.map((c) => c.label.charAt(0).toLowerCase() + c.label.slice(1)).join(", ")) : null
        ]),
        e("div", { class: "fr-acts" }, [
          tp ? e("button", { key: "tp", type: "button", class: "qm-go" + (missing.length ? " fr-go-off" : pay ? " fr-pay" : ""), title: missing.length ? "Missing: " + teleportHint(f) : "Teleport to " + f.username + (info.cost > 0 ? " for " + frMoney(info) : ""), disabled: !!busy.value || missing.length > 0, onClick: () => teleport(f) }, pay ? [e("span", { key: "pay" }, "Pay " + frMoney(info) + "?")] : [frIcon(Zap, 14), e("span", { key: "word" }, "Teleport"), info.cost > 0 && !missing.length ? e("small", { key: "cost" }, frMoney(info)) : null]) : null,
          e("button", { key: "dm", type: "button", class: "fr-ico", title: "Message", "aria-label": "Message " + f.username, onClick: () => emit2("dm", f) }, [frIcon(MessageSquare)]),
          e("button", { key: "rm", type: "button", class: "fr-ico is-bad" + (sure ? " is-sure" : ""), title: sure ? "Click again to remove" : "Remove friend", "aria-label": sure ? "Click again to remove" : "Remove " + f.username, disabled: !!busy.value, onClick: () => remove2(f) }, [frIcon(UserMinus), sure ? e("span", { key: "sure" }, "Remove?") : null])
        ])
      ]);
    };
    const foundRow = (u, i) => {
      const can = !(u.relation === "friend" || u.relation === "pending_sent" || !u.allowFriendRequests && u.relation === "none");
      return e("div", { key: u.id, class: "fr-row" + (i === highlighted.value ? " is-hi" : ""), onMouseenter: () => highlighted.value = i, onClick: () => {
        if (can && !busy.value) void addUser(u);
      } }, [
        frPic(u),
        e("div", { style: { minWidth: 0 } }, [frName(u.username, "Level " + u.level), e("div", { class: "fr-sub" }, u.steamId)]),
        e("button", { type: "button", class: "qm-go" + (can ? "" : " fr-go-off"), title: relationTitle(u), disabled: !!busy.value || !can, onClick: (ev) => {
          ev.stopPropagation();
          void addUser(u);
        } }, relationLabel(u))
      ]);
    };
    const finder = () => {
      const q = query.value.trim();
      return e("div", { key: "add", class: "fr-add" }, [
        e("div", { class: "fr-find" }, [
          frIcon(searching.value ? LoaderCircle : Search, 16, searching.value ? "animate-spin" : ""),
          e("input", { ref: searchInput, class: "fr-in", value: query.value, placeholder: "Name or Steam ID", "aria-label": "Name or Steam ID", autocomplete: "off", spellcheck: "false", onInput: (ev) => query.value = ev.target.value, onKeydown: (ev) => {
            const act = { Enter: submitSearch, ArrowDown: () => moveHighlight(1), ArrowUp: () => moveHighlight(-1), Escape: openAdd }[ev.key];
            if (!act || ev.isComposing) return;
            ev.preventDefault();
            void act();
          } }),
          query.value ? e("button", { key: "x", type: "button", class: "fr-ico", title: "Clear", "aria-label": "Clear", onClick: () => {
            resetSearch();
            searchInput.value?.focus();
          } }, [frIcon(X, 15)]) : null
        ]),
        results.value.length ? e("div", { key: "found", class: "fr-found" }, results.value.map(foundRow)) : searched.value && !searching.value ? e("p", { key: "no", class: "fr-tip" }, isSteamId(q) ? "No account has this Steam ID yet. Press Enter to send a request anyway." : "No player found. Try the exact name or the Steam ID.") : q.length < 2 ? e("p", { key: "tip", class: "fr-tip" }, "Type at least 2 characters.") : null
      ]);
    };
    return () => {
      const n = state2.friends.length, playing = state2.friends.filter((f) => f.status === "in_game").length, asks = state2.requests.received, body = [];
      if (asks.length) body.push(e("div", { key: "h-asks", class: "qm-head" }, [e("span", null, "Friend requests"), e("small", null, String(asks.length))]), ...asks.map((r) => e("div", { key: "ask" + r.id, class: "fr-row is-ask" }, [
        frPic(requestUser(r)),
        e("div", { style: { minWidth: 0 } }, [frName(requestUser(r)?.username || "Unknown player"), e("div", { class: "fr-sub" }, "Wants to be your friend")]),
        e("div", { class: "fr-acts" }, [e("button", { type: "button", class: "qm-go", disabled: !!busy.value, onClick: () => accept(r.id) }, "Accept"), e("button", { type: "button", class: "fr-ico is-bad", disabled: !!busy.value, onClick: () => decline(r.id) }, "Decline")])
      ])));
      for (const [key, l] of Object.entries(groups.value)) if (l.length) body.push(e("div", { key: "h-" + key, class: "qm-head" }, [e("span", null, TITLES[key]), e("small", null, String(l.length))]), ...l.map(friendRow));
      if (!n) body.push(e("div", { key: "none", class: "qm-empty" }, "No friends yet. Press Add friend to look for a player by name or Steam ID."));
      return e("div", { class: "fr-pane" }, [
        e("div", { key: "line", class: "fr-line" }, [
          e("p", null, [e("b", null, String(playing)), createTextVNode(" of " + n + (n === 1 ? " friend" : " friends") + " in game")]),
          e("button", { type: "button", class: "qm-tool", "aria-expanded": showAdd.value, onClick: openAdd }, [frIcon(UserPlus, 15), e("span", null, "Add friend")]),
          e("button", { type: "button", class: "qm-tool", title: "Refresh", "aria-label": "Refresh", onClick: () => void loadFriends2() }, [frIcon(RefreshCw, 15)])
        ]),
        showAdd.value ? finder() : null,
        e("div", { key: "list", class: "qm-list" }, body)
      ]);
    };
`);
draw("DmPane", `    const e = createBaseVNode;
    const dayName = (iso) => {
      const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(iso).setHours(0, 0, 0, 0)) / 864e5);
      return days === 0 ? "Today" : days === 1 ? "Yesterday" : day(iso);
    };
    const person = (x) => {
      const d = dayName(x.lastMessage.createdAt);
      return e("button", { key: x.partner.id, type: "button", class: "fr-person" + (x.unread ? " is-new" : ""), "aria-current": active.value?.id === x.partner.id, onClick: () => openThread(x.partner) }, [
        frPic(x.partner),
        e("div", { style: { minWidth: 0 } }, [
          frName(x.partner.username, d === "Today" ? time(x.lastMessage.createdAt) : d),
          e("div", { class: "fr-sub" }, (x.lastMessage.senderId === me.value ? "You: " : "") + x.lastMessage.text)
        ]),
        x.unread ? e("span", { key: "n", class: "fr-badge" }, String(x.unread)) : null
      ]);
    };
    const log = () => {
      const c = conv.value, out = [];
      if (c?.hasMore) out.push(e("button", { key: "old", type: "button", class: "fr-old", onClick: () => loadConversation2(active.value.id, c.messages[0]?.id) }, "Show older messages"));
      if (c && !c.messages.length && !c.loading) out.push(e("div", { key: "empty", class: "qm-empty" }, "No messages yet."));
      let last = "";
      for (const m of c?.messages || []) {
        const d = dayName(m.createdAt), mine = m.senderId === me.value;
        if (d !== last) out.push(e("div", { key: "d" + m.id, class: "fr-day" }, last = d));
        out.push(e("div", { key: m.id, class: "fr-msg" + (mine ? " mine" : "") }, [e("span", { innerHTML: renderChatText(m.text) }), e("small", null, time(m.createdAt) + (mine && m.readAt ? " · read" : ""))]));
      }
      return out;
    };
    return () => {
      const l = state2.threads, a = active.value;
      if (!l.length && !a) return e("div", { key: "none", class: "fr-none" }, [frIcon(Mail, 30), e("span", null, "No messages yet. Use the message button next to a friend to write the first one.")]);
      return e("div", { key: "dm", class: "fr-dm" + (a ? " is-open" : "") }, [
        e("div", { key: "people", class: "fr-people" }, l.length ? l.map(person) : [e("div", { key: "empty", class: "qm-empty" }, "No conversations yet.")]),
        a ? e("div", { key: "talk", class: "fr-talk" }, [
          e("header", null, [e("button", { type: "button", class: "fr-ico fr-back", title: "Back", "aria-label": "Back", onClick: () => active.value = null }, [frIcon(ArrowLeft)]), frPic(a, "", true), e("span", null, a.username)]),
          e("div", { key: "log", ref: list, class: "fr-log" }, log()),
          frWrite({ input, text, open: showEmotes, groups: emoteGroups.value, send, add: addEmote, hint: "Message " + a.username, max: 1000 })
        ]) : e("div", { key: "talk-none", class: "fr-talk" }, [e("div", { class: "fr-none" }, "Choose a conversation.")])
      ]);
    };
`);
draw("SocialHub", `    const e = createBaseVNode;
    const tabButton = (key, label, count, unread, run) => e("button", { key, type: "button", role: "tab", class: "qm-tab fr-tab", "aria-selected": tab.value === key, onClick: () => {
      tab.value = key;
      run?.();
    } }, [e("b", { key: "t", style: { fontWeight: "inherit" } }, label), count ? e("span", { key: "n" }, String(count)) : null, unread ? e("span", { key: "new", class: "fr-badge" }, String(unread)) : null]);
    return () => {
      const clan = state2.clan, call = state2.teleport.incoming;
      return e("div", { class: "qm fr" }, [
        e("div", { key: "bar", class: "qm-bar" }, [e("div", { class: "qm-tabs", role: "tablist" }, [
          tabButton("friends", "Friends", state2.friends.length, pendingRequests.value),
          tabButton("dm", "Messages", 0, unreadDm.value, () => dmOpen.value = null),
          tabButton("clan", clan.info ? "Clan [" + clan.info.tag + "]" : "Clan", 0, tab.value === "clan" ? 0 : clan.unread, () => void loadClanChat2())
        ])]),
        call ? e("div", { key: "call", class: "fr-call", role: "alert" }, [
          frIcon(MapPin, 18),
          e("span", null, [e("b", null, call.from.username), createTextVNode(" wants to teleport to you" + (call.cost ? ", it costs them " + frMoney(call) : ""))]),
          e("button", { type: "button", class: "qm-go", onClick: () => void acceptTeleport() }, "Accept"),
          e("button", { type: "button", class: "fr-ico is-bad", onClick: () => void dd.social.teleportDecline(call.requestId).then((r) => {
            if (r.ok && state2.teleport.incoming?.requestId === call.requestId) state2.teleport.incoming = null;
          }) }, "Decline")
        ]) : state2.teleport.status ? e("div", { key: "status", class: "qm-note", role: "status" }, state2.teleport.status) : null,
        tab.value === "friends" ? createVNode(FriendsPane, { key: "friends", onDm: openDm }) : tab.value === "dm" ? createVNode(DmPane, { key: "dm", open: dmOpen.value }) : createVNode(ClanChatPane, { key: "clan" })
      ]);
    };
`);
fs.writeFileSync(HUB, t);

t = fs.readFileSync(OVER, "utf8");
rep('  class: "panel relative flex w-[720px] max-w-[94vw] flex-col animate-fade-in",\n  style: { "height": "78vh" }\n};\nconst _hoisted_2$1 = { class: "flex items-start justify-between gap-4 px-5 pt-4 pb-2" };\nconst _hoisted_3$1 = { class: "min-h-0 flex-1 px-3 pb-3" };\nconst _hoisted_4$1 = { class: "h-full border border-white/[0.06] bg-black/25" };',
  '  class: "panel relative flex max-w-[94vw] flex-col animate-fade-in",\n  style: { "height": "82vh", "width": "860px" }\n};\nconst _hoisted_2$1 = { class: "flex items-center justify-between gap-4 px-5 pt-4 pb-1" };\nconst _hoisted_3$1 = { class: "min-h-0 flex-1 px-5 pb-4" };\nconst _hoisted_4$1 = { class: "h-full" };');
rep('              createBaseVNode("div", { class: "eyebrow" }, "Community"),\n              createBaseVNode("div", { class: "font-display text-3xl leading-none tracking-[0.08em] text-white" }, "FRIENDS & MESSAGES")', '              createBaseVNode("div", { class: "font-display text-3xl leading-none tracking-[0.08em] text-white" }, "FRIENDS")');
rep('class: "box-border flex h-full w-full items-center gap-2 overflow-hidden whitespace-nowrap bg-steel-950/80 px-3 leading-none"', 'class: "cc-even box-border flex h-full w-full items-center gap-2 overflow-hidden whitespace-nowrap bg-steel-950/80 px-3 leading-none"');
fs.writeFileSync(OVER, t);
t = fs.readFileSync(INDEX, "utf8");
rep('const _hoisted_4$1 = { class: "panel relative min-h-0 flex-1" };', 'const _hoisted_4$1 = { class: "min-h-0 flex-1" };');
rep('          _cache[2] || (_cache[2] = createBaseVNode("div", { class: "glow-line-top" }, null, -1)),\n          createVNode(SocialHub)', "          createVNode(SocialHub)");
fs.writeFileSync(INDEX, t);
fs.appendFileSync(path.join(A, "SocialHub-NctZCXN1.css"), fs.readFileSync("art/friends-ui.css", "utf8")); fs.appendFileSync(path.join(A, "overlay-CDU3fmQB.css"), fs.readFileSync("art/align-ui.css", "utf8")); console.log("friends panel ok");
