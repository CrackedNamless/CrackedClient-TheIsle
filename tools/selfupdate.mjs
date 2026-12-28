// The client updates itself from the releases of its GitHub repository. Usage: node selfupdate.mjs <src> [owner/repo] (last step)
// Each release holds latest.json (signed, see release.mjs) and two zips: "app" (the resources folder, same Electron) and "full".
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2], here = path.dirname(process.argv[1]), F = { main: "out/main/index.js", idx: "out/renderer/assets/index-B4mhdEDq.js" };
const T = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, fs.readFileSync(path.join(S, f), "utf8")]));
const rep = (k, a, b, n = 1) => { const c = T[k].split(a).length - 1; if (c !== n) throw new Error(`${k}: expected ${n}, found ${c}: ${a.slice(0, 100)}`); T[k] = T[k].split(a).join(b); };
const conf = JSON.parse(fs.readFileSync(path.join(here, "release.json"), "utf8")), repo = process.argv[3] || conf.repo;
if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error("bad repository name: " + repo);
const pkgFile = path.join(S, "package.json"), pkg = JSON.parse(fs.readFileSync(pkgFile, "utf8")); pkg.version = conf.version; fs.writeFileSync(pkgFile, JSON.stringify(pkg, null, 2) + "\n");
const helper = fs.readFileSync(path.join(here, "update-helper.ps1"), "utf8").replace(/\r/g, ""), source = fs.readFileSync(path.join(here, "selfupdate-main.js"), "utf8").replace(/\r/g, "");
rep("main", " * This client never downloads or installs anything by itself. `gate.den` follows", " * `gate.den` follows");
rep("main", '  state = { status: "disabled", reason: "This client does not update itself." };\n', "");
rep("main", "  install() {\n  }\n}\nconst updater = new Updater();\n", "}\nconst updater = new Updater();\n" + source.replace('"@REPO@"', () => JSON.stringify(repo)).replace('"@KEY@"', () => JSON.stringify(fs.readFileSync(path.join(here, "release-public-key.txt"), "utf8").trim())).replace('"@HELPER@"', () => JSON.stringify(helper)));
rep("main", '  updater.on("change", (s) => sendAll("update:changed", s));\n', '  selfUpdate.on("change", (s) => sendAll("update:changed", s));\n');
rep("main", 'electron.ipcMain.handle("update:state", () => updater.state);', 'electron.ipcMain.handle("update:state", () => selfUpdate.state);');
rep("main", 'electron.ipcMain.handle("update:check", () => updater.check());', 'electron.ipcMain.handle("update:check", () => selfUpdate.check(true));');
rep("main", 'electron.ipcMain.handle("update:install", () => updater.install());', 'electron.ipcMain.handle("update:install", () => selfUpdate.install());');
rep("main", "  void updater.init();\n", "  void updater.init();\n  selfUpdate.start();\n");
rep("main", "    if (!settings.get().general.startMinimized) mainWin?.show();", '    // Reopened after an update: as it was before.\n    if (process.argv.includes("--in-tray") || process.argv.includes("--hidden")) return;\n    if (!settings.get().general.startMinimized || process.argv.includes("--updated")) {\n      const at = process.argv.find((a) => a.startsWith("--at="))?.slice(5).split(",").map(Number);\n      if (at?.length === 4 && at.every(Number.isFinite)) mainWin?.setBounds({ x: at[0], y: at[1], width: at[2], height: at[3] });\n      if (process.argv.includes("--quiet")) mainWin?.showInactive();\n      else mainWin?.show();\n    }');
rep("main", '    { label: "Open CrackedClient-TheIsle", click: () => showMain() },\n', '    { label: "Open CrackedClient-TheIsle", click: () => showMain() },\n    { label: "Check for updates", click: () => void selfUpdate.check(true) },\n');
rep("idx", "return `Version ${u.version} is ready. Restart to install.`;", 'return u.waiting ? `Version ${u.version} is ready. It installs by itself as soon as you close the open panel.` : `Version ${u.version} is ready, restarting…`;');
rep("idx", "return `You are on the latest version (${u.version}).`;", "return `You are on the latest version (${u.version}). New ones install by themselves.`;");
/* starts with Windows (hidden, next to the clock), so the check also happens when the PC is switched on */
rep("main", "    launchOnStartup: false,\n", "    launchOnStartup: true,\n    startupAsked: false,\n");
rep("main", "  if (!electron.app.isPackaged) return;\n  try {\n    electron.app.setLoginItemSettings({ openAtLogin: s.general.launchOnStartup, args: s.general.startMinimized ? [\"--hidden\"] : [] });", "  // Test copies must not register themselves.\n  if (!electron.app.isPackaged || process.env.CRACKED_HEADLESS) return;\n  try {\n    electron.app.setLoginItemSettings({ openAtLogin: s.general.launchOnStartup, args: [\"--hidden\"] });");
rep("main", "  applyLoginItem(settings.get());\n}\nfunction createWindows", "  // Switched on once; afterwards the choice in the settings counts.\n  if (!settings.get().general.startupAsked) settings.patch(\"general\", { launchOnStartup: true, startupAsked: true });\n  applyLoginItem(settings.get());\n}\nfunction createWindows");
for (const [k, f] of Object.entries(F)) fs.writeFileSync(path.join(S, f), T[k]); console.log("self update ok");
