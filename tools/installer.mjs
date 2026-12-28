// Builds the installer with the C# compiler that is part of Windows. Usage: node installer.mjs <out.exe>
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
const OUT = path.resolve(process.argv[2]), root = path.join(path.dirname(path.resolve(process.argv[1])), ".."), D = path.join(root, "installer"), N = "C:/Windows/Microsoft.NET/Framework64/v4.0.30319";
const repo = path.join(path.dirname(OUT), "repo.txt"); fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(repo, JSON.parse(fs.readFileSync(path.join(root, "tools/release.json"), "utf8")).repo);
const win = (f) => path.resolve(f).replaceAll("/", "\\");
const refs = ["System.dll", "System.Core.dll", "System.Drawing.dll", "System.Windows.Forms.dll", "System.Web.Extensions.dll", "System.IO.Compression.dll", "System.IO.Compression.FileSystem.dll", "Microsoft.CSharp.dll", "System.Xaml.dll", "WPF/WindowsBase.dll", "WPF/PresentationCore.dll", "WPF/PresentationFramework.dll"];
execFileSync(N + "/csc.exe", ["/nologo", "/target:winexe", "/platform:anycpu", "/optimize+", "/codepage:65001", "/out:" + win(OUT), "/win32icon:" + win(root + "/art/icon.ico"), "/win32manifest:" + win(D + "/app.manifest"), ...refs.map((r) => "/r:" + win(N + "/" + r)),
  `/resource:${win(D + "/window.xaml")},window.xaml`, `/resource:${win(D + "/bg.jpg")},bg.jpg`, `/resource:${win(root + "/art/icon.png")},icon.png`, `/resource:${win(repo)},repo.txt`, win(D + "/Setup.cs")], { stdio: "inherit" });
fs.rmSync(repo); console.log("installer", fs.statSync(OUT).size);
