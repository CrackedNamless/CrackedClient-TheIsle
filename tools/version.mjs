// Name and version of the client in the bottom right corner of the overlay. Always there: no switch, and style sheets of mods cannot hide it. Usage: node version.mjs <src>
import fs from "node:fs"; import path from "node:path";
const f = path.join(process.argv[2], "out/renderer/assets/overlay-R-SB6i0q.js"); let t = fs.readFileSync(f, "utf8");
const a = 'createApp(_sfc_main).mount("#app");\n'; if (t.split(a).length !== 2) throw new Error("version: mount not found once");
t = t.replace(a, () => a + String.raw`void window.crackedClient.app.info().then(({ version }) => {
  const el = document.createElement("cc-version");
  // Set on the element itself with !important: stronger than any style sheet. Below the widgets, which start 24 px higher.
  el.style.cssText = Object.entries({ all: "initial", display: "block", position: "fixed", right: "8px", bottom: "5px", "z-index": "2147483647", "pointer-events": "none", "white-space": "nowrap", font: "600 12px/14px Rajdhani, sans-serif", color: "rgba(255,255,255,.75)", "text-shadow": "0 0 3px #000, 0 1px 2px #000", opacity: "1", visibility: "visible", transform: "none", filter: "none", "clip-path": "none" }).map(([k, v]) => k + ":" + v + "!important").join(";");
  // Closed: nothing from the page's styles reaches the text.
  el.attachShadow({ mode: "closed" }).textContent = "CrackedClient-TheIsle v" + version;
  document.body.append(el);
});
`); fs.writeFileSync(f, t); console.log("version ok");
