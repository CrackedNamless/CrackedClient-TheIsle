// Friends (F5 and the main window): a star keeps a friend in the group "Favourites" at the top, online or not. Kept in the settings on this PC. Usage: node favfriends.mjs <src>
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2]; let f, t;
const open = (n) => { f = path.join(S, n); t = fs.readFileSync(f, "utf8"); }, save = () => fs.writeFileSync(f, t);
const rep = (a, b) => { const c = t.split(a).length - 1; if (c !== 1) throw new Error(`favfriends: expected 1, found ${c}: ${a.slice(0, 90)}`); t = t.replace(a, () => b); };
open("out/main/index.js");
rep("    shareGroupStats: true\n", "    shareGroupStats: true,\n    favFriends: []\n");
save();
open("out/renderer/assets/SocialHub-Bs_qHbVL.js");
rep('const UserPlus = createLucideIcon("user-plus", [', `const FavStar = createLucideIcon("star", [
  ["path", { d: "M12 2.5l2.94 5.95 6.56.96-4.75 4.63 1.12 6.54L12 17.49l-5.87 3.09 1.12-6.54L2.5 9.41l6.56-.96z", key: "fav" }]
]);
const UserPlus = createLucideIcon("user-plus", [`);
rep(`    const groups = computed(() => ({
      inGame: state2.friends.filter((f) => f.status === "in_game"),
      online: state2.friends.filter((f) => f.status === "online"),
      offline: state2.friends.filter((f) => f.status === "offline")
    }));
`, `    const favSettings = useSettings();
    const favIds = computed(() => new Set(favSettings.s.general.favFriends || []));
    const isFav = (f) => favIds.value.has(f.id);
    function setFav(f, on) {
      // Before the settings are read nothing can be saved.
      if (!favSettings.ready) return;
      const rest = (favSettings.s.general.favFriends || []).filter((id) => id !== f.id);
      favSettings.s.general.favFriends = on ? [...rest, f.id] : rest;
    }
    const FAV_ORDER = { in_game: 0, online: 1 };
    const groups = computed(() => {
      const others = state2.friends.filter((f) => !isFav(f));
      return {
        favourites: state2.friends.filter(isFav).sort((a, b) => (FAV_ORDER[a.status] ?? 2) - (FAV_ORDER[b.status] ?? 2) || (a.username || "").localeCompare(b.username || "")),
        inGame: others.filter((f) => f.status === "in_game"),
        online: others.filter((f) => f.status === "online"),
        offline: others.filter((f) => f.status === "offline")
      };
    });
`);
rep("window.crackedClient.social.removeFriend(f.friendshipId));\n", `window.crackedClient.social.removeFriend(f.friendshipId)).then(() => {
        if (isFav(f) && !state2.friends.some((x) => x.id === f.id)) setFav(f, false);
      });
`);
rep('toDisplayString(key === "inGame" ? "In game"', 'toDisplayString(key === "favourites" ? "★ Favourites" : key === "inGame" ? "In game"');
// A favourite is never dimmed: the dot and the text say that they are offline.
rep('class: normalizeClass(["friend", { "opacity-60": f.status === "offline" }])', 'class: normalizeClass(["friend", { "opacity-60": f.status === "offline" && !isFav(f) }])');
rep(`                  createBaseVNode("div", _hoisted_34, [
`, `                  createBaseVNode("div", _hoisted_34, [
                    createBaseVNode("button", {
                      type: "button",
                      class: "btn btn-ghost !px-1.5 !py-1",
                      title: isFav(f) ? "Remove from favourites" : "Add to favourites",
                      "aria-pressed": isFav(f),
                      onClick: ($event) => setFav(f, !isFav(f))
                    }, [
                      createVNode(unref(FavStar), { class: "h-3.5 w-3.5", style: normalizeStyle(isFav(f) ? { color: "#fbbf24", fill: "#fbbf24" } : {}) }, null, 8, ["style"])
                    ], 8, ["title", "aria-pressed", "onClick"]),
`);
save(); console.log("favourite friends ok");
