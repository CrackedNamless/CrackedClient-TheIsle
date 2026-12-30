// While the page of F1 is open the keyboard belongs to it: letters, digits and all other keys do nothing in the client (M does not open the map). Function keys (F1 to F24) still work, they type nothing. Usage: node f1keys.mjs <src> (after hotkeys.mjs)
import fs from "node:fs"; import path from "node:path";
const f = path.join(process.argv[2], "out/main/index.js"); let t = fs.readFileSync(f, "utf8");
const rep = (a, b) => { const c = t.split(a).length - 1; if (c !== 1) throw new Error(`f1keys: expected 1, found ${c}: ${a.slice(0, 90)}`); t = t.replace(a, () => b); };
rep(`    this.track(e, now);
    const suppressed = e.type === "key" && isTypingKey(e.code) && (wasTyping || this.chatOpen || this.typingFocus);
`, `    // The page of F1 has the keyboard. What is typed there is not the chat of the game either.
    const onSite = overlayMode === "crates" && e.type === "key";
    if (onSite) this.resetChat();
    else this.track(e, now);
    const suppressed = onSite && !/^F\\d+$/.test(keyLabel("key", e.code)) && !this.matches(s.hotkeys.crates, e) || e.type === "key" && isTypingKey(e.code) && (wasTyping || this.chatOpen || this.typingFocus);
`);
fs.writeFileSync(f, t); console.log("f1 keys ok");
