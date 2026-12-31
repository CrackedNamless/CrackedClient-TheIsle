"use strict";
const electron = require("electron");
function on(channel, cb) {
  const handler = (_e, payload) => cb(payload);
  electron.ipcRenderer.on(channel, handler);
  return () => electron.ipcRenderer.removeListener(channel, handler);
}
const api = {
  app: {
    info: () => electron.ipcRenderer.invoke("app:info"),
    openExternal: (url) => electron.ipcRenderer.invoke("shell:open", url),
    minimize: () => electron.ipcRenderer.invoke("window:minimize"),
    maximize: () => electron.ipcRenderer.invoke("window:maximize"),
    close: () => electron.ipcRenderer.invoke("window:close"),
    quit: () => electron.ipcRenderer.invoke("app:quit"),
    isMaximized: () => electron.ipcRenderer.invoke("window:isMaximized"),
    onMaximized: (cb) => on("window:maximized", cb)
  },
  settings: {
    get: () => electron.ipcRenderer.invoke("settings:get"),
    set: (s) => electron.ipcRenderer.invoke("settings:set", s),
    onChange: (cb) => on("settings:changed", cb)
  },
  auth: {
    state: () => electron.ipcRenderer.invoke("auth:state"),
    start: () => electron.ipcRenderer.invoke("auth:start"),
    cancel: () => electron.ipcRenderer.invoke("auth:cancel"),
    logout: () => electron.ipcRenderer.invoke("auth:logout"),
    openVerify: () => electron.ipcRenderer.invoke("auth:openVerify"),
    token: () => electron.ipcRenderer.invoke("auth:token"),
    onChange: (cb) => on("auth:changed", cb)
  },
  live: {
    snapshot: () => electron.ipcRenderer.invoke("live:snapshot"),
    refreshClan: () => electron.ipcRenderer.invoke("live:refreshClan"),
    onConnection: (cb) => on("live:connection", cb),
    onSelf: (cb) => on("live:self", cb),
    onAllies: (cb) => on("live:allies", cb),
    onServer: (cb) => on("live:server", cb)
  },
  voice: {
    /** App renderer -> main: publish the engine state (relayed to the overlay). */
    publish: (snap) => {
      electron.ipcRenderer.send("voice:snapshot", snap);
    },
    snapshot: () => electron.ipcRenderer.invoke("voice:snapshot:get"),
    onPtt: (cb) => on("voice:ptt", cb),
    onCommand: (cb) => on("voice:command", cb),
    onState: (cb) => on("voice:state", cb)
  },
  hotkeys: {
    capture: () => electron.ipcRenderer.invoke("hotkeys:capture"),
    cancelCapture: () => electron.ipcRenderer.invoke("hotkeys:cancelCapture"),
    status: () => electron.ipcRenderer.invoke("hotkeys:status"),
    /** Tell main a text field gained / lost focus so plain-key hotkeys pause while typing. */
    setTyping: (v) => {
      electron.ipcRenderer.send("hotkeys:typing", v);
    }
  },
  chatIta: {
    has: () => electron.ipcRenderer.invoke("chatita:has"),
    english: (text) => electron.ipcRenderer.invoke("chatita:english", text),
    choose: (what) => electron.ipcRenderer.invoke("chatita:choose", what),
    login: () => electron.ipcRenderer.invoke("chatita:login"),
    tab: () => electron.ipcRenderer.invoke("chatita:tab"),
    scroll: (lines) => electron.ipcRenderer.send("chatita:scroll", lines),
    send: (italian, english) => electron.ipcRenderer.invoke("chatita:send", italian, english)
  },
  overlay: {
    onViewMouse: (cb) => on("view:mouse", cb),
    onViewKeys: (cb) => on("view:keys", cb),
    runtime: () => electron.ipcRenderer.invoke("overlay:runtime"),
    setEditMode: (on2) => electron.ipcRenderer.invoke("overlay:setEditMode", on2),
    setMode: (mode) => electron.ipcRenderer.invoke("overlay:setMode", mode),
    crates: (action) => electron.ipcRenderer.invoke("overlay:crates", action),
    hub: (action) => electron.ipcRenderer.invoke("overlay:hub", action),
    savePlacement: (id, placement) => electron.ipcRenderer.invoke("overlay:savePlacement", id, placement),
    onRuntime: (cb) => on("overlay:runtime", cb),
    onWaypoint: (cb) => on("overlay:waypoint", cb)
  },
  /** GET <site><path> as bytes via main (no CORS); /SkinViewer, /draco, /images only. */
  siteFetch: (pathname) => electron.ipcRenderer.invoke("site:fetch", pathname),
  /** GET <backend><path> via main (no CORS). Public endpoints only. */
  publicGet: (pathname) => electron.ipcRenderer.invoke("public:get", pathname),
  inventory: {
    dinos: (opts) => electron.ipcRenderer.invoke("inventory:dinos", opts),
    redeem: (userDinoId) => electron.ipcRenderer.invoke("inventory:redeem", userDinoId),
    editMutations: (userDinoId, edits) => electron.ipcRenderer.invoke("inventory:editMutations", userDinoId, edits),
    presets: (action, arg) => electron.ipcRenderer.invoke("inventory:presets", action, arg),
    skins: (opts) => electron.ipcRenderer.invoke("inventory:skins", opts),
    redeemSkin: (userSkinId, gender) => electron.ipcRenderer.invoke("inventory:redeemSkin", userSkinId, gender)
  },
  social: {
    chatState: () => electron.ipcRenderer.invoke("social:chatState"),
    chatJoin: (room) => electron.ipcRenderer.invoke("social:chatJoin", room),
    chatSend: (text) => electron.ipcRenderer.invoke("social:chatSend", text),
    onEvent: (cb) => on("social:event", cb),
    friends: () => electron.ipcRenderer.invoke("social:call", "friends"),
    friendRequests: () => electron.ipcRenderer.invoke("social:call", "friendRequests"),
    acceptRequest: (id) => electron.ipcRenderer.invoke("social:call", "acceptRequest", id),
    declineRequest: (id) => electron.ipcRenderer.invoke("social:call", "declineRequest", id),
    removeFriend: (friendshipId) => electron.ipcRenderer.invoke("social:call", "removeFriend", friendshipId),
    sendRequest: (steamId) => electron.ipcRenderer.invoke("social:call", "sendRequest", steamId),
    search: (q) => electron.ipcRenderer.invoke("social:call", "search", q),
    teleportInfo: () => electron.ipcRenderer.invoke("social:call", "teleportInfo"),
    teleportTo: (friendId) => electron.ipcRenderer.invoke("social:call", "teleportTo", friendId),
    teleportAccept: (requestId) => electron.ipcRenderer.invoke("social:call", "teleportAccept", requestId),
    teleportDecline: (requestId) => electron.ipcRenderer.invoke("social:call", "teleportDecline", requestId),
    dmThreads: () => electron.ipcRenderer.invoke("social:call", "dmThreads"),
    dmMessages: (userId, before) => electron.ipcRenderer.invoke("social:call", "dmMessages", userId, before),
    dmSend: (userId, text) => electron.ipcRenderer.invoke("social:call", "dmSend", userId, text),
    clanChat: (before) => electron.ipcRenderer.invoke("social:call", "clanChat", before),
    clanSend: (text) => electron.ipcRenderer.invoke("social:call", "clanSend", text),
    dmRead: (userId) => electron.ipcRenderer.invoke("social:call", "dmRead", userId),
    emotes: () => electron.ipcRenderer.invoke("social:call", "emotes")
  },
  quests: {
    list: () => electron.ipcRenderer.invoke("quests:list"),
    achievements: () => electron.ipcRenderer.invoke("quests:achievements"),
    claim: (userQuestId) => electron.ipcRenderer.invoke("quests:claim", userQuestId),
    onEvent: (cb) => on("quests:event", cb)
  },
  dino: {
    info: () => electron.ipcRenderer.invoke("dino:info"),
    action: (kind, opts) => electron.ipcRenderer.invoke("dino:action", kind, opts)
  },
  profile: {
    get: () => electron.ipcRenderer.invoke("profile:get"),
    refresh: () => electron.ipcRenderer.invoke("profile:refresh"),
    onChange: (cb) => on("profile:changed", cb)
  },
  update: {
    state: () => electron.ipcRenderer.invoke("update:state"),
    check: () => electron.ipcRenderer.invoke("update:check"),
    retry: () => electron.ipcRenderer.invoke("update:retry"),
    install: () => electron.ipcRenderer.invoke("update:install"),
    onChange: (cb) => on("update:changed", cb),
    gate: () => electron.ipcRenderer.invoke("update:gate"),
    onGate: (cb) => on("update:gate", cb)
  }
};
api.mods = { points: () => electron.ipcRenderer.invoke("mods:points"), list: () => electron.ipcRenderer.invoke("mods:list"), set: (id, on) => electron.ipcRenderer.invoke("mods:set", id, on), get: (on) => electron.ipcRenderer.invoke("mods:get", on), restart: (id) => electron.ipcRenderer.invoke("mods:restart", id), restartClient: () => electron.ipcRenderer.invoke("mods:restart-client"), folder: () => electron.ipcRenderer.invoke("mods:folder") };
/** The own map of the user (see mods), now and whenever it changes. */
api.mods.onMap = (cb) => {
  let told = false;
  const h = (_e, m) => {
    told = true;
    cb(m);
  };
  electron.ipcRenderer.on("mods:map", h);
  electron.ipcRenderer.invoke("mods:map").then((m) => told || !m || cb(m)).catch(() => {
  });
  return () => electron.ipcRenderer.removeListener("mods:map", h);
};
electron.contextBridge.exposeInMainWorld("crackedClient", api);
