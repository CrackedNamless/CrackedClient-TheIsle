// Automatic prime for the dinosaur being played, and the automatic freeze waits for the fourth mutation and comes back when the freeze is gone. Runs after liveui. Usage: node autoprime.mjs <src>
import fs from "node:fs"; import path from "node:path";
const S = process.argv[2]; let f, t;
const open = (n) => { f = path.join(S, "out", n); t = fs.readFileSync(f, "utf8"); }, save = () => fs.writeFileSync(f, t);
const rep = (a, b) => { const i = t.indexOf(a); if (i < 0 || t.indexOf(a, i + 1) >= 0) throw new Error("autoprime: " + (i < 0 ? "missing " : "twice ") + a.slice(0, 90)); t = t.slice(0, i) + b + t.slice(i + a.length); };

open("main/index.js");
rep("    autoFreeze: false,\n", "    autoPrime: false,\n    autoFreeze: false,\n");
rep("/** One life of one dinosaur: another one after every entomb. */", `/** Own mutation slots (of four) that are still empty; slot 4 opens for prime dinosaurs only. Null when the server does not send the mutations. */
function emptySlots(d) {
  const m = d.mutationData;
  if (!m || typeof m !== "object") return null;
  return [1, 2, 3, 4].filter((i) => {
    const v = m["MutationSlot" + i];
    return !(typeof v === "string" && v.trim() && v !== "None");
  });
}
const primeMet = (d) => d.primeData ? Object.entries(d.primeData).filter(([k, v]) => /^bPrimeCondition\\d+$/.test(k) && v).length : null;
/** One life of one dinosaur: another one after every entomb. */`);
rep("/** Freezes the aging at 100% growth of the last entomb. It costs Clawcoins: once per life, never above the price seen when it was switched on, never again after resuming by hand. */", `/** Freezes the aging at 100% growth of the last entomb as soon as all four own mutations are in (a frozen dinosaur takes no more), and again whenever the freeze is gone. Every freeze costs Clawcoins: never above the price seen when it was switched on, never twice before the server has shown it as frozen, and not after resuming by hand in the client. The file holds "paid:<life>" (waiting to be seen frozen) and "off:<life>" (resumed by hand). */`);
rep("  done = null;\n", "  done = null;\n  remindedKey = null;\n  seen = null;\n  restUntil = 0;\n  gone = false;\n  open = false;\n");
rep(`      const a = agingOf(d), key = this.key = lifeKey(d, a.entombs);
      if (a.frozen) return this.handled(key);
      if (this.list().includes(key)) return;
      if (!(a.entombs >= LAST_ENTOMB)) return;
`, `      const a = agingOf(d), key = this.key = lifeKey(d, a.entombs), empty = emptySlots(d);
      this.open = !!empty?.length;
      if (a.frozen) {
        this.seen = key;
        this.gone = false;
        this.tries = 0;
        this.error = "";
        this.unmark(key, "paid");
        // A slot still open: it is resumed by hand to fill it, so look again soon.
        if (this.open) this.nextAt = Date.now() + 1e4;
        return;
      }
      if (!(a.entombs >= LAST_ENTOMB)) return;
      if (!empty) {
        this.error = "The server does not send the mutations, so it is not frozen by itself";
        return;
      }
      if (empty.length) {
        this.unmark(key, "paid", "off");
        this.error = "";
        this.nextAt = Date.now() + 5e3;
        // Told at 100% growth, and once more when the stats begin to drop.
        const say = key + (a.alpha > 0);
        if (this.remindedKey !== say) {
          this.remindedKey = say;
          this.tell(a.alpha > 0 ? "Stats are dropping" : "Insert the last mutation", \`Mutation slot \${empty.join(" and ")} is still empty\${empty.includes(4) && !d.primeData?.bIsEligiblePrime ? " (slot 4 opens for prime dinosaurs)" : ""}. Aging is not frozen before it is in.\`);
        }
        return;
      }
      if (this.list().includes("off:" + key)) return;
      this.nextAt = Date.now() + 1e4;
      if (this.list().includes("paid:" + key)) {
        this.error = "Frozen and paid, but the server does not show it yet. Switch it off and on to pay again.";
        return;
      }
      // It was frozen a moment ago: pay again only when a second answer says the same.
      if (this.seen === key && !this.gone) {
        this.gone = true;
        return;
      }
      this.nextAt = Date.now() + 2e4;
`);
rep('`100% growth reached${a.entombs ? ` after entomb ${a.entombs}` : ""}. Cost', '`All 4 mutations are in${a.entombs ? `, entomb ${a.entombs}` : ""}, age ${Math.floor(a.minutes)} min, ${a.alpha > 0 ? `stats ${(a.alpha * 100).toFixed(1)}% declined` : "full stats"}. Cost');
rep("  handled(key = this.key) {\n    this.error = \"\";\n    if (key && !this.list().includes(key)) this.write([...this.list(), key]);\n  }\n  state() {\n    return { done: !!this.key && this.list().includes(this.key), error", `  unmark(key, ...marks) {
    const drop = marks.map((m) => m + ":" + key);
    if (this.list().some((k) => drop.includes(k))) this.write(this.list().filter((k) => !drop.includes(k)));
  }
  /** The server accepted freezing or resuming, by itself or by hand. Resumed to fill an open slot does not count as "leave it alone". */
  accepted(freeze) {
    if (!this.key) return;
    this.error = "";
    this.unmark(this.key, "paid", "off");
    if (freeze || !this.open) this.write([...this.list(), (freeze ? "paid:" : "off:") + this.key]);
  }
  state() {
    return { done: !!this.key && this.list().includes("off:" + this.key), error`);
rep("this.key) this.write(this.list().filter((k) => k !== this.key));", "this.key) this.unmark(this.key, \"paid\", \"off\");");
rep("        this.handled(key);\n        this.tell(\"Aging frozen\"", "        this.tell(\"Aging frozen\"");
rep("const autoFreeze = new AutoFreeze();\n", `const autoFreeze = new AutoFreeze();
/** Sets the dinosaur being played to prime right after entering, like the button of the site. "Eligible" in the answer of the server is the result of it, not a condition. Once per life; a refusal is asked again. */
class AutoPrime {
  key = null;
  busy = false;
  nextAt = 0;
  error = "";
  tries = 0;
  sent = 0;
  done = null;
  seen = "";
  was = false;
  file = () => path.join(electron.app.getPath("userData"), "auto-prime.json");
  start() {
    setInterval(() => void this.tick(), 3e3);
    // Another dinosaur or another server: look at once.
    live.on("self", () => {
      const s = live.self, now = s.online && !s.isDead ? s.serverName + "|" + s.dinoClass : "";
      if (now === this.was) return;
      this.was = now;
      this.nextAt = 0;
    });
  }
  list() {
    if (!this.done) {
      try {
        const l = JSON.parse(fs.readFileSync(this.file(), "utf8"));
        this.done = Array.isArray(l) ? l.filter((x) => typeof x === "string") : [];
      } catch {
        this.done = [];
      }
    }
    return this.done;
  }
  handled(key = this.key) {
    this.error = "";
    if (!key || this.list().includes(key)) return;
    this.done = [...this.list(), key].slice(-200);
    try {
      fs.writeFileSync(this.file(), JSON.stringify(this.done));
    } catch (e) {
      console.error("[Auto prime]", e.message);
    }
  }
  take(d) {
    const key = lifeKey(d, agingOf(d).entombs);
    if (key !== this.key) {
      this.key = key;
      this.tries = this.sent = 0;
      this.error = "";
    }
    return key;
  }
  state() {
    return { done: !!this.key && this.list().includes(this.key), error: this.error };
  }
  tell(title, body) {
    console.log(\`[Auto prime] \${title}: \${body}\`);
    sendAll("social:event", { type: "client:notice", title, body });
  }
  async tick() {
    if (!settings.get().general.autoPrime) {
      this.tries = this.sent = this.nextAt = 0;
      this.error = "";
      return;
    }
    if (this.busy || Date.now() < this.nextAt || !live.self.online || live.self.isDead) return;
    this.busy = true;
    this.nextAt = Date.now() + 1e4;
    try {
      const d = await auth.apiFetch("/me/live-dino");
      if (!d?.online || d.isDead) return;
      const key = this.take(d), met = primeMet(d), eligible = !!d.primeData?.bIsEligiblePrime, now = \`\${key} \${met} \${eligible}\`;
      if (now !== this.seen) {
        this.seen = now;
        console.log(\`[Auto prime] \${d.dinoClass} growth \${Math.floor((d.growth ?? 0) * 100)}%: \${met == null ? "no prime data" : met + " of 10 conditions"}, eligible \${eligible}\`);
      }
      if (met === 10 || this.list().includes(key)) {
        this.handled(key);
        this.nextAt = Date.now() + 3e4;
        return;
      }
      if (this.sent >= 3) {
        this.error = "The server accepted it, but the conditions are not marked as met";
        return;
      }
      if (!flag(await features(), "liveDino.setPrime")) {
        this.error = "Setting prime is switched off on the server";
        this.nextAt = Date.now() + 6e4;
        return;
      }
      // Switched off while the server was answering.
      if (!settings.get().general.autoPrime) return;
      const r = await runDinoAction("prime");
      if (r.ok) {
        // Done when the server shows all 10 conditions; asked again after a while if it does not.
        this.error = "";
        this.nextAt = Date.now() + 3e4;
        if (++this.sent === 1) this.tell("Prime set", "All 10 prime conditions are marked as met.");
        return;
      }
      this.nextAt = Date.now() + (++this.tries < 5 ? 15e3 : 3e5);
      if (this.error !== r.message) this.tell("Prime not set", \`\${r.message}. Trying again.\`);
      this.error = r.message;
    } catch {
      this.nextAt = Date.now() + 15e3;
    } finally {
      this.busy = false;
    }
  }
}
const autoPrime = new AutoPrime();
`);
rep(`const age = agingOf(dino), met = Object.entries(dino.primeData || {}).filter(([k, v]) => /^bPrimeCondition\\d+$/.test(k) && v).length;
  if (!dino.isDead) autoFreeze.key = lifeKey(dino, age.entombs);`, `const age = agingOf(dino);
  if (!dino.isDead) {
    autoFreeze.key = lifeKey(dino, age.entombs);
    autoFreeze.open = !!emptySlots(dino)?.length;
    autoPrime.take(dino);
  }`);
rep("    auto: autoFreeze.state(),\n    primeMet: dino.primeData ? met : null,", "    auto: { ...autoFreeze.state(), empty: emptySlots(dino) },\n    autoPrime: autoPrime.state(),\n    primeMet: primeMet(dino),");
rep("    if (kind === \"freezeAging\") autoFreeze.handled();\n", "    if (kind === \"freezeAging\") autoFreeze.accepted(opts.freeze === true);\n    if (kind === \"prime\") console.log(`[Dino] set prime: ${Object.entries(data || {}).filter(([, v]) => typeof v !== \"object\").map(([k, v]) => k + (typeof v === \"number\" || typeof v === \"boolean\" ? \" \" + v : \"\")).join(\", \")}`);\n");
rep("  autoFreeze.start();\n", "  autoFreeze.start();\n  autoPrime.start();\n");
save();

open("renderer/assets/SocialHub-Bs_qHbVL.js");
rep("    autoFreeze: false,\n", "    autoPrime: false,\n    autoFreeze: false,\n");
save();

open("renderer/assets/overlay-R-SB6i0q.js");
rep(`      if (a.frozen) return ["ok", "Aging is frozen."];
      if (info.value.auto?.done)`, `      const empty = info.value.auto?.empty, slots = empty?.length ? "Mutation slot " + empty.join(" and ") + " is still empty" : "";
      if (a.frozen) return slots ? ["bad", slots + ". Resume the aging to insert it, then it freezes again by itself."] : ["ok", "Aging is frozen."];
      if (a.grown && slots && a.entombs >= from) return [a.alpha > 0 ? "bad" : "", slots + (empty.includes(4) && !info.value.primeEligible ? ", slot 4 opens for prime dinosaurs" : "") + "." + (a.alpha > 0 ? " The stats are dropping: freezes as soon as it is in." : " Does not freeze before it is in.")];
      if (info.value.auto?.done)`);
rep(`return a.grown ? ["ok", "100% reached, freezing now."] : ["ok", "Ready: freezes at 100% growth, now at " + pct(growth.value) + "%."];`, `if (!a.grown) return ["ok", "Ready: needs 100% growth, now at " + pct(growth.value) + "%, and all 4 mutations."];
      return ["ok", "Last entomb, all 4 mutations are in and not frozen: freezing now."];`);
rep("Freezes by itself as soon as the last entomb reaches 100% growth. ", "Freezes the last entomb by itself once all 4 mutations are in, and again if the freeze is gone. ");
rep('"Pays up to " + money(cost) + ", once per life." : "Pays the price of the site, once per life."', '"Pays up to " + money(cost) + " each time." : "Pays the price of the site each time."');
rep("    const autoBox = () => {", `    const primeState = () => {
      const i = info.value, p = i?.autoPrime;
      if (!st.s.general.autoPrime) return null;
      if (!online.value || !i) return ["", "Waits until you are in game."];
      if (dead.value) return ["", "Waits for your next dinosaur."];
      if (i.primeMet === 10 || p?.done) return ["ok", "Prime is set for this dinosaur."];
      if (p?.error) return ["bad", p.error];
      if (i.primeMet == null) return ["", "The server does not send the prime conditions yet."];
      return ["ok", "Setting it now, " + i.primeMet + " of 10 conditions met."];
    };
    const primeBox = () => {
      const g = st.s.general, s = primeState();
      return e("div", { key: "auto-prime", class: "la-auto" + (g.autoPrime ? " on" : "") }, [
        e("div", { key: "a", class: "la-line" }, [
          e("div", null, [e("div", { class: "la-name", id: "la-prime-name" }, "Auto prime"), e("div", { class: "la-text" }, "Sets every dinosaur you enter with to prime right away, like the button on the site.")]),
          e("button", { type: "button", class: "la-switch", id: "la-prime-switch", role: "switch", "aria-checked": !!g.autoPrime, "aria-labelledby": "la-prime-name", onClick: () => {
            if (!st.ready) return;
            g.autoPrime = !g.autoPrime;
            clearTimeout(autoTimer);
            autoTimer = setTimeout(load, 5e3);
          } })
        ]),
        s ? e("div", { key: "c", class: "la-state " + s[0], role: "status" }, [e("i"), e("span", null, s[1])]) : null
      ]);
    };
    const autoBox = () => {`);
rep(`label: "Set prime", working: "Asking the server…" }),
`, `label: "Set prime", working: "Asking the server…" }),
            primeBox(),
`);
rep(`if (!info.value?.primeEligible) return "Not eligible yet";`, `if (info.value?.primeMet === 10) return "Already prime, all 10 conditions are met";`);
save();
console.log("autoprime ok");
