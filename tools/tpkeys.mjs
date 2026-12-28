// Accept / decline keys for teleport requests: they work even when the PC's clock is wrong, and a refusal by the server is shown. Usage: node tpkeys.mjs <src> (after groupglow.mjs)
import fs from "node:fs"; import path from "node:path";
const f = path.join(process.argv[2], "out/main/index.js"); let t = fs.readFileSync(f, "utf8");
const rep = (a, b) => { const c = t.split(a).length - 1; if (c !== 1) throw new Error(`expected 1, found ${c}: ${a.slice(0, 100)}`); t = t.split(a).join(b); };
rep("let pendingTeleport = null;\n", `let pendingTeleport = null;
let answeringTeleport = false;
/** The server tells when a request expires (its own time, ours can be minutes off); this only drops one that was forgotten. */
const TELEPORT_KEEP_MS = 3e5;
`);
rep(`from: ev.request.from.username, expiresAt: new Date(ev.request.expiresAt).getTime() || Date.now() + 6e4 };`, `from: ev.request.from.username, at: Date.now() };`);
rep(`    if (pendingTeleport && pendingTeleport.expiresAt > Date.now()) {
      const id = pendingTeleport.requestId;
      pendingTeleport = null;
      const r = accept ? await social.teleportAccept(id) : await social.teleportDecline(id);
`, `    if (answeringTeleport) return;
    if (pendingTeleport && Date.now() - pendingTeleport.at < TELEPORT_KEEP_MS) {
      const id = pendingTeleport.requestId;
      answeringTeleport = true;
      const r = await (accept ? social.teleportAccept(id) : social.teleportDecline(id)).finally(() => answeringTeleport = false);
      // After an error the key can be pressed again, until the server says that the request is over.
      if (r.ok && pendingTeleport?.requestId === id) pendingTeleport = null;
      console.log(\`[Teleport] \${accept ? "accept" : "decline"}: \${r.ok ? "ok" : r.message}\`);
`);
// A request only comes from The Dino Den: no need to recognise the server first.
rep("    if (localPosition.server().den) void answer(true);", "    if (pendingTeleport || localPosition.server().den) void answer(true);");
rep("    if (localPosition.server().den) void answer(false);", "    if (pendingTeleport || localPosition.server().den) void answer(false);");
// The server's own reason instead of only the number.
rep("    if (!res.ok) throw new Error(`HTTP ${res.status}`);\n    return await res.json();\n  }\n}\nconst auth = ", "    if (!res.ok) {\n      const b = await res.json().catch(() => null);\n      throw new Error(typeof b?.error === \"string\" && b.error ? b.error.slice(0, 160) : `HTTP ${res.status}`);\n    }\n    return await res.json();\n  }\n}\nconst auth = ");
fs.writeFileSync(f, t);
// The popup with the keys goes away once the request is answered or over.
const h = path.join(process.argv[2], "out/renderer/assets/SocialHub-Bs_qHbVL.js"); t = fs.readFileSync(h, "utf8");
rep('            if (what !== "error") state$1.teleport.incoming = null;\n', '            if (what !== "error") {\n              state$1.teleport.incoming = null;\n              dropAsked();\n            }\n');
rep('        case "teleport:update": {\n', '        case "teleport:update": {\n          dropAsked();\n');
rep("let clanFocused = false;\n", 'function dropAsked() {\n  state$1.notifications = state$1.notifications.filter((n) => !(n.kind === "teleport" && n.action));\n}\nlet clanFocused = false;\n');
fs.writeFileSync(h, t); console.log("teleport keys ok");
