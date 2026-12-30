// Publishes a new version: every installed client finds it within 5 minutes and updates itself. Usage: node tools/release.mjs <version> "<what is new>" [--dry]
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
const [version, notes = ""] = process.argv.slice(2).filter((a) => a !== "--dry"), dry = process.argv.includes("--dry");
const root = path.join(path.dirname(path.resolve(process.argv[1])), ".."), REPO = path.resolve(root, "../repo"), KEY = path.resolve(root, "../release-key/private.pem"), GH = process.env.GH_EXE || "C:/Program Files/GitHub CLI/gh.exe", ELECTRON = "44.4.5";
process.chdir(root);
if (!/^\d+\.\d+\.\d+$/.test(version || "")) throw new Error("version like 1.2.3 needed");
const env = { ...process.env }; delete env.GITHUB_TOKEN; delete env.GH_TOKEN; // the sign-in of gh itself
const run = (f, a, o = {}) => execFileSync(f, a, { stdio: "inherit", env, ...o }), out = (f, a, o = {}) => execFileSync(f, a, { encoding: "utf8", env, ...o }).trim();
const conf = JSON.parse(fs.readFileSync("tools/release.json", "utf8")); conf.version = version; fs.writeFileSync("tools/release.json", JSON.stringify(conf, null, 2) + "\n");
const check = out("bash", ["tools/check.sh"], { stdio: ["ignore", "pipe", "ignore"] });
if ((check.match(/syntax ok/g) || []).length !== 6 || !check.includes("self update ok")) throw new Error("the build is not complete, see tools/check.sh");
run(process.execPath, ["tools/package.mjs", "src", `dl/electron-v${ELECTRON}-win32-x64.zip`, "stage"]);
fs.rmSync("tmp/prof", { recursive: true, force: true });
if ((out("bash", ["tools/boot.sh"], { stdio: ["ignore", "pipe", "ignore"] }).match(/^errors: none/gm) || []).length !== 2) throw new Error("the start check failed, see tools/boot.sh");
// The mods folder is always published empty.
fs.mkdirSync("stage/mods", { recursive: true }); if (fs.readdirSync("stage/mods").length) throw new Error("stage/mods is not empty");
run(process.execPath, ["tools/dist.mjs", "stage", version, ELECTRON, "dist", KEY]);
// Always the same name: releases/latest/download/CrackedClient-TheIsle-Setup.exe is the newest one, and it downloads the newest client.
run(process.execPath, ["tools/installer.mjs", "dist/CrackedClient-TheIsle-Setup.exe"]);
/* sources */
for (const d of ["app", "tools", "art", "installer", "relay"]) fs.rmSync(path.join(REPO, d), { recursive: true, force: true });
fs.cpSync("src/out", path.join(REPO, "app/out"), { recursive: true }); fs.copyFileSync("src/package.json", path.join(REPO, "app/package.json"));
const local = /Users.{1,2}Admin|Cracke.?Client/; // scripts tied to this PC stay here
for (const f of fs.readdirSync("tools")) if (!(f.endsWith(".sh") && local.test(fs.readFileSync("tools/" + f, "utf8")))) fs.cpSync("tools/" + f, path.join(REPO, "tools", f), { recursive: true });
for (const d of ["art", "installer", "relay"]) fs.cpSync(d, path.join(REPO, d), { recursive: true, filter: (p) => !/[\\/](\.wrangler|node_modules)([\\/]|$)/.test(p) });
// The address of the relay stays out of the public sources (the released client itself needs it).
const relayFile = path.resolve(path.dirname(KEY), "relay.txt"), relay = fs.existsSync(relayFile) ? fs.readFileSync(relayFile, "utf8").trim() : "";
if (relay) {
  const host = new URL(relay).hostname, hidden = [host], files = fs.readdirSync(REPO, { recursive: true, withFileTypes: true }).filter((f) => f.isFile() && !/[\\/]\.git([\\/]|$)/.test(f.parentPath)).map((f) => path.join(f.parentPath, f.name));
  const main = path.join(REPO, "app/out/main/index.js"); fs.writeFileSync(main, fs.readFileSync(main, "utf8").replaceAll(relay, ""));
  for (const f of files) { const t = fs.readFileSync(f, "latin1"); if (hidden.some((h) => t.includes(h))) throw new Error("the relay address is still in " + f); }
}
// The mods of this PC (mods/<name>/) are never published: not their folders, not their contents.
const own = fs.existsSync("mods") ? fs.readdirSync("mods", { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name) : [], under = (d) => fs.readdirSync(d, { recursive: true, withFileTypes: true }).filter((f) => f.isFile() && !/[\\/]\.git([\\/]|$)/.test(f.parentPath)).map((f) => path.join(f.parentPath, f.name));
const texts = own.flatMap((n) => under(path.join("mods", n))).map((f) => fs.readFileSync(f)).filter((b) => b.length > 40);
for (const f of [...under(REPO), ...under("stage")]) {
  if (path.relative(f.startsWith(REPO) ? REPO : "stage", f).split(path.sep).slice(0, -1).some((d) => own.includes(d) || d === "LOCALE")) throw new Error("a mod of this PC would be published: " + f);
  const b = fs.readFileSync(f); if (texts.some((t) => b.includes(t))) throw new Error("the text of a mod of this PC would be published: " + f);
}
// Also the ones in the client this PC uses (its folder stands in private/mods-dir.txt): names of folders, texts and pictures.
const used = fs.existsSync("private/mods-dir.txt") ? fs.readFileSync("private/mods-dir.txt", "utf8").trim() : "";
if (used && fs.existsSync(used)) {
  const names = fs.readdirSync(used, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name), parts = under(used).filter((f) => fs.statSync(f).size < 1e8 && !/^LICENSE/i.test(path.basename(f))).map((f) => fs.readFileSync(f)).filter((b) => b.length > 300).map((b) => b.subarray(b.length >> 2, (b.length >> 2) + 150));
  for (const f of [...under(REPO), ...under("stage").filter((f) => /\.asar$/.test(f) || !/\.(exe|dll|pak|bin|dat)$/.test(f))]) {
    if (path.relative(f.startsWith(REPO) ? REPO : "stage", f).split(path.sep).slice(0, -1).some((d) => names.includes(d) || d === "basemap" || d === "translate") || /\.gguf$|^(llama|ggml|mtmd)[^/\\]*\.(exe|dll)$/i.test(path.basename(f))) throw new Error("a mod of this PC would be published: " + f);
    const b = fs.readFileSync(f); if (parts.some((t) => b.includes(t))) throw new Error("something of a mod of this PC would be published: " + f);
  }
  own.push(...names.filter((n) => !own.includes(n)));
}
console.log("own mods kept out:", own.join(", ") || "none");
if (dry) { console.log("dry run: nothing published"); process.exit(0); }
const git = (...a) => run("git", ["-C", REPO, ...a]);
git("add", "-A"); if (out("git", ["-C", REPO, "status", "--porcelain"])) git("commit", "-q", "-m", `Version ${version}${notes ? "\n\n" + notes : ""}\n\nCo-Authored-By: Claude Code <noreply@anthropic.com>`);
git("push", "-u", "origin", "main");
// Published as a draft first: the clients see it only when all files are there.
run(GH, ["release", "create", "v" + version, ...fs.readdirSync("dist").map((f) => path.resolve("dist", f)), "--repo", conf.repo, "--target", "main", "--title", "CrackedClient-TheIsle " + version, "--notes", notes || "New version.", "--draft"]);
run(GH, ["release", "edit", "v" + version, "--repo", conf.repo, "--draft=false", "--latest"]);
console.log("published", version);
