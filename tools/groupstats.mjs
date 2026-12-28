// Stats of the group members who use this client too. Usage: node groupstats.mjs <src> (after selfupdate.mjs, before redesign.mjs)
import fs from "node:fs"; import path from "node:path";
const F = path.join(process.argv[2], "out/main/index.js"); let t = fs.readFileSync(F, "utf8");
const rep = (a, b, n = 1) => { const c = t.split(a).length - 1; if (c !== n) throw new Error(`expected ${n}, found ${c}: ${a.slice(0, 110)}`); t = t.split(a).join(b); };

/* which fields the servers give, names only: needed to recognise a member on both sides */
rep("const live = new LiveFeed();\n", `const live = new LiveFeed();
const fieldsLogged = /* @__PURE__ */ new Set();
function logFieldNames(kind, o) {
  if (!o || typeof o !== "object" || fieldsLogged.has(kind)) return;
  fieldsLogged.add(kind);
  console.log(\`[Group] \${kind} fields: \${Object.keys(o).map((k) => k + ":" + (o[k] === null ? "null" : typeof o[k])).join(", ")}\`);
}
live.on("self", (s) => s?.online && logFieldNames("self", s));
live.on("allies", (a) => {
  logFieldNames("allies", a?.clan || a?.groupId ? a : null);
  logFieldNames("member", a?.group?.[0]);
  logFieldNames("user", a?.group?.[0] && auth.getUser());
});
`);
fs.writeFileSync(F, t); console.log("groupstats ok");
