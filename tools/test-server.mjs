import fs from "node:fs"; import assert from "node:assert"; import { EventEmitter } from "node:events";
const src = fs.readFileSync("src/out/main/index.js", "utf8"); const cut = (a, b) => { const i = src.indexOf(a); return src.slice(i, src.indexOf(b, i)); };
const env = { signed: false, found: true, clip: "" }; const live = { self: { online: false }, connection: "disconnected" };
let now = 1e12; const D = { now: () => now };
const code = cut("const COORD_BOUNDS", "class LocalPosition") + cut("class LocalPosition", "const localPosition = new") + "return new LocalPosition();";
const lp = new Function("node_events", "electron", "auth", "live", "gameWindow", "settings", "Date", "console", "setOverlayMode", "overlayMode", "path", "fs", "node_child_process", code)
  ({ EventEmitter }, { clipboard: { readText: () => env.clip } }, { getState: () => ({ status: env.signed ? "signed-in" : "signed-out" }) }, live, { get state() { return { found: env.found, foreground: true }; } }, { get: () => ({ overlay: { enabled: false } }) }, D, { log() {}, warn() {} }, (m) => { env.mode = m; }, "quests");
const step = (ms, msg) => { for (let t = 0; t < ms; t += 500) { now += 500; if (msg) lp.onMessage(msg); lp.tick(); lp.checkServer(); } };
const HUD = { t: "hud", stamina: 0.5, hunger: 0.6, thirst: 0.7 }, NO = { t: "hud", stamina: -1, hunger: -1, thirst: -1 }, kind = () => lp.server().kind;
step(3000, NO); assert.equal(lp.payload(), null); assert.equal(kind(), "none"); assert.equal(lp.present(), false);
for (let i = 0; i < 20; i++) lp.pushLive({ x: 66032, y: -246264, yaw: 5 }), step(1000, NO); assert.equal(lp.payload(), null, "last position from the site must not show in the menu"); assert.equal(kind(), "none");
step(500, HUD); assert.ok(lp.payload()); assert.equal(kind(), "unknown"); lp.pushLive({ x: 66032, y: -246264, yaw: 5 }); assert.equal(kind(), "yellowtones"); assert.ok(lp.payload().position);
step(4000, NO); assert.ok(lp.payload(), "short loss keeps the overlay"); step(500, HUD); step(4000, NO); assert.ok(lp.payload());
step(2500, NO); assert.equal(lp.payload(), null, "menu: nothing"); assert.equal(lp.present(), false);
step(500, HUD); assert.ok(lp.payload().position, "back within 30 s keeps the position");
now += 60e3; step(3000, NO); assert.ok(lp.payload(), "game not focused for a while is not a menu"); step(4000, NO); assert.equal(lp.payload(), null);
step(31e3, NO); assert.equal(kind(), "none"); step(500, HUD); assert.equal(lp.payload().position, undefined, "no old position on the next server"); assert.equal(kind(), "unknown");
let x = 1000; for (let i = 0; i < 12; i++) lp.pushLive({ x: x += 200, y: 2000 }), step(1000, NO); assert.ok(lp.payload(), "moving with the HUD hidden keeps the overlay"); assert.equal(kind(), "yellowtones");
step(6000, NO); step(31e3, NO); assert.equal(lp.payload(), null);
lp.serverName = "The Dino Den #2"; assert.equal(kind(), "den"); lp.serverName = "Some Server"; assert.equal(kind(), "other"); lp.serverName = "";
live.self = { online: true, serverName: "X" }; assert.equal(kind(), "den"); assert.equal(lp.present(), true); live.self = { online: false }; step(500, NO); assert.equal(lp.present(), false); assert.equal(lp.payload(), null);
env.found = false; step(500); assert.equal(kind(), "none"); env.signed = true; assert.equal(lp.server().den, false); env.found = true; step(500, HUD); assert.equal(kind(), "unknown"); assert.equal(lp.server().den, false, "signed in but not on the server");
lp.failures = 99; env.found = true; step(500); assert.equal(lp.present(), true, "without the screen reader the overlay still works");
// which connections may stay open
const E = () => lp.elsewhere, menu = () => { live.self = { online: false }; step(6000, NO); step(31e3, NO); assert.equal(E(), "", "menus: connected again"); assert.equal(lp.inWorld, false); };
lp.failures = 0; env.found = true; live.connection = "connected"; menu();
step(10e3, HUD); lp.pushLive({ x: 1, y: 1 }); assert.equal(E(), ""); for (let i = 0; i < 10; i++) lp.pushLive({ x: 1, y: 1 }), step(1000, HUD); assert.equal(E(), "yellowtones"); step(9e4, HUD); assert.equal(E(), "yellowtones", "site down for a while"); step(6000, NO); assert.equal(E(), "", "menus, at once");
// Yellowtones -> The Dino Den quickly: its old name must not close the connection
step(3000, HUD); assert.equal(E(), ""); step(12e3, HUD); assert.equal(E(), ""); live.self = { online: true, serverName: "EU#2" }; step(1000); assert.equal(E(), ""); assert.equal(kind(), "den");
// The Dino Den loses sight of us for a long time while we stay in game
live.self = { online: false }; step(3e5, HUD); assert.equal(E(), "", "still on The Dino Den"); menu();
// another server, name never seen
step(100e3, HUD); assert.equal(E(), ""); step(30e3, HUD); assert.equal(E(), "other"); live.connection = "disconnected"; step(5000, HUD); assert.equal(E(), "other"); assert.equal(kind(), "other", "does not go back to unknown when the connection is closed"); live.connection = "connected"; menu();
// another server, name read, not signed in to The Dino Den
live.connection = "disconnected"; step(1000, HUD); lp.serverName = "Some Server"; lp.nameAt = now; step(119e3, HUD); assert.equal(E(), ""); step(3000, HUD); assert.equal(E(), "other"); menu();
// not signed in, name unknown: nothing is sure
step(3e5, HUD); assert.equal(E(), ""); menu(); live.connection = "connected";
step(1000, HUD); lp.serverName = "The Dino Den EU"; lp.nameAt = now; step(3e5, HUD); assert.equal(E(), "", "The Dino Den by name"); menu();
step(5000, HUD); for (let i = 0; i < 20; i++) lp.pushLive({ x: 1, y: 1 }), step(1000, HUD); assert.equal(E(), "yellowtones"); step(40e3); assert.equal(E(), "", "screen reader stopped and no live data: connected again"); menu();
console.log("menu and server recognition: all passed");
