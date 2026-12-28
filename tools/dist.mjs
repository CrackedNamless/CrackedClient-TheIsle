// Makes the files of a release from a packaged folder. Usage: node dist.mjs <stage> <version> <electron version> <out dir> <private key.pem>
import fs from "node:fs"; import path from "node:path"; import crypto from "node:crypto"; import { execFileSync } from "node:child_process";
const [, , STAGE, version, electron, OUT, KEY] = process.argv, tar = "C:/Windows/System32/tar.exe", N = "CrackedClient-TheIsle-" + version;
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const zip = (name, what) => { const f = path.resolve(OUT, name); execFileSync(tar, ["-a", "-cf", f, "-C", path.resolve(STAGE), ...what]); const b = fs.readFileSync(f); return { name, size: b.length, sha512: crypto.createHash("sha512").update(b).digest("base64") }; };
const files = { app: zip(N + "-update.zip", ["resources"]), full: zip(N + "-win-x64.zip", fs.readdirSync(STAGE)) };
const data = JSON.stringify({ version, electron, files }), key = crypto.createPrivateKey(fs.readFileSync(KEY));
const pub = fs.readFileSync(path.join(path.dirname(process.argv[1]), "release-public-key.txt"), "utf8").trim();
const sig = crypto.sign(null, Buffer.from(data), key).toString("base64");
if (!crypto.verify(null, Buffer.from(data), crypto.createPublicKey({ key: Buffer.from(pub, "base64"), format: "der", type: "spki" }), Buffer.from(sig, "base64"))) throw new Error("the private key does not match release-public-key.txt");
fs.writeFileSync(path.join(OUT, "latest.json"), JSON.stringify({ data, sig })); console.log("release files", version, files.app.size, files.full.size);
