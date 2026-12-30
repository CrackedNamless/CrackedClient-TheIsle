// The sign-in windows (Steam, Discord) stay in front of the game. Closing the panel gives the focus back to the game half a second later, which covered them. Usage: node signfront.mjs <src> (after shield, denhub and ytping steps)
import fs from "node:fs"; import path from "node:path";
const f = path.join(process.argv[2], "out/main/index.js"); let t = fs.readFileSync(f, "utf8");
const rep = (a, b, n = 1) => { const c = t.split(a).length - 1; if (c !== n) throw new Error(`signfront: expected ${n}, found ${c}: ${a.slice(0, 90)}`); t = t.replaceAll(a, () => b); };
rep(`/** Between the panels and the game. */
const shield = {`, `/** Brings an open sign-in window in front of the game. False when there is none. */
function signInFront() {
  const win = [denSite, denHub, yellowtonesLive].find((x) => x.signingIn && x.win && !x.win.isDestroyed() && x.win.isVisible())?.win;
  if (!win) return false;
  // Same level as the overlay: below it the game could cover the window.
  win.setAlwaysOnTop(true, "screen-saver");
  win.moveTop();
  win.focus();
  const h = win.getNativeWindowHandle();
  gameWindow.forceForeground(h.length >= 8 ? h.readBigUInt64LE(0) : BigInt(h.readUInt32LE(0)));
  return true;
}
/** Between the panels and the game. */
const shield = {`);
rep(`    overlayWin.setFocusable(false);
    gameWindow.focusGame();
    this.settle();`, `    overlayWin.setFocusable(false);
    if (signInFront()) return;
    gameWindow.focusGame();
    this.settle();`);
rep("if (good >= 3 || ++ticks > 12 || overlayMode !== \"none\" ||", "if (good >= 3 || ++ticks > 12 || overlayMode !== \"none\" || denSite.signingIn || denHub.signingIn ||");
rep(`    this.win.show();
    this.win.focus();
`, `    this.win.show();
    this.win.focus();
    signInFront();
`, 2);
rep("if (this.win === win && this.signingIn && !win.isDestroyed()) win.show();", "if (this.win === win && this.signingIn && !win.isDestroyed()) {\n        win.show();\n        signInFront();\n      }");
fs.writeFileSync(f, t); console.log("sign-in in front ok");
