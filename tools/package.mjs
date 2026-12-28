// Builds the app folder. Usage: node package.mjs <src> <electron.zip> <dest>
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { createRequire } from "node:module";
const [, , SRC, ZIP, DEST] = process.argv, NAME = "CrackedClient-TheIsle";
const root = path.join(path.dirname(process.argv[1]), ".."), req = createRequire(path.join(root, "dl/npm/x.js"));
const { pathToFileURL } = await import("node:url");
const asar = await import(pathToFileURL(req.resolve("@electron/asar")).href), rc = await import(pathToFileURL(req.resolve("rcedit")).href);
const rcedit = rc.rcedit || rc.default?.rcedit || rc.default;
fs.rmSync(DEST, { recursive: true, force: true }); fs.mkdirSync(DEST, { recursive: true });
execFileSync("C:/Windows/System32/tar.exe", ["-xf", path.resolve(ZIP), "-C", path.resolve(DEST)]);
const R = path.join(DEST, "resources"); fs.rmSync(path.join(R, "default_app.asar"), { force: true });
const exe = path.join(DEST, NAME + ".exe"); fs.renameSync(path.join(DEST, "electron.exe"), exe);
for (const f of ["icon.png", "icon.ico"]) fs.copyFileSync(path.join(root, "art", f), path.join(R, f));
fs.renameSync(path.join(DEST, "LICENSE"), path.join(DEST, "LICENSE.electron.txt"));
const ver = JSON.parse(fs.readFileSync(path.join(SRC, "package.json"), "utf8")).version;
await rcedit(exe, { icon: path.join(root, "art/icon.ico"), "file-version": ver, "product-version": ver, "version-string": { ProductName: NAME, FileDescription: NAME, InternalName: NAME, OriginalFilename: NAME + ".exe", CompanyName: NAME, LegalCopyright: "" } });
await asar.createPackageWithOptions(SRC, path.join(R, "app.asar"), { unpackDir: "{node_modules/koffi,node_modules/@koromix,node_modules/uiohook-napi}" });
console.log("packed", fs.statSync(path.join(R, "app.asar")).size);
