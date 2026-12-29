/** Rewards of finished quests, added up: "350 CC, 100 xp". */
function rewardSum(rewards) {
  const sums = new Map(), unit = { clawcoins: "CC", ambershards: "AS", pumpkins: "PK", xp: "XP" };
  for (const r of rewards) sums.set(r.type, (sums.get(r.type) || 0) + (Number(r.amount) || 0));
  return [...sums].map(([type, n]) => `${(type === "xp" ? n : n / 100).toLocaleString(void 0, { useGrouping: "always" })} ${unit[type] || type}`).join(", ");
}
/** Claims the rewards of finished quests by itself, one after the other, like the Claim button. A refused quest is tried again later, a server that does not answer stops the round. */
class AutoClaim {
  busy = false;
  nextAt = 0;
  error = "";
  tried = new Map();
  on = () => !!settings.get().general.questAutoClaim;
  start() {
    setInterval(() => void this.tick(), 2e3);
    // The server says when a quest is finished: a moment later it can be claimed.
    siteSocket.on("quest", (ev) => {
      if (ev.kind === "completed") this.nextAt = Math.min(this.nextAt, Date.now() + 1500);
    });
  }
  state = () => ({ error: this.on() ? this.error : "" });
  setError(text) {
    if (text === this.error) return;
    this.error = text;
    if (text) console.warn("[Auto claim]", text);
    sendAll("quests:event", { kind: "auto" });
  }
  async tick() {
    if (!this.on() || !auth.getToken()) {
      this.nextAt = 0;
      this.error = "";
      this.tried.clear();
      return;
    }
    if (this.busy || Date.now() < this.nextAt) return;
    this.busy = true;
    this.nextAt = Date.now() + 6e4;
    const got = [], names = [];
    let error = "";
    try {
      const list = (await listQuests()).quests.filter((q) => q.status === "completed" && !(this.tried.get(q.id)?.until > Date.now()));
      for (const [i, q] of list.entries()) {
        if (i) await new Promise((r) => setTimeout(r, 400));
        // Switched off or signed out in the meantime.
        if (!this.on() || !auth.getToken()) break;
        const r = await claimQuest(q.id), name = q.template?.name || "Quest";
        if (r.ok) {
          this.tried.set(q.id, { n: 0, until: Date.now() + 12e4 });
          names.push(name);
          got.push(...r.rewards);
          continue;
        }
        error = `${name}: ${r.message}`;
        if (!r.status || r.status === 401 || r.status === 429 || r.status >= 500) break;
        const n = (this.tried.get(q.id)?.n || 0) + 1;
        this.tried.set(q.id, { n, until: Date.now() + (n < 3 ? 6e4 : 18e5) });
      }
      // A refused quest that is waiting for its next try keeps its message.
      if (error || list.length || ![...this.tried.values()].some((x) => x.n && x.until > Date.now())) this.setError(error);
    } catch (e) {
      this.setError(e.message);
    } finally {
      this.busy = false;
    }
    if (!names.length) return;
    const sum = rewardSum(got), title = names.length === 1 ? "Quest claimed" : `${names.length} quests claimed`, body = names.length === 1 ? names[0] + (sum ? ": " + sum : "") : sum || names.join(", ");
    console.log(`[Auto claim] ${title}: ${names.join(", ")}${sum ? ` (${sum})` : ""}`);
    sendAll("social:event", { type: "client:notice", title, body });
    sendAll("quests:event", { kind: "auto" });
  }
}
const autoClaim = new AutoClaim();
/** The panel and the automatic claim never ask for the same quest at the same time. */
const claimRuns = new Map();
function claimQuest(id) {
  let run = claimRuns.get(id);
  if (!run) claimRuns.set(id, run = sendClaim(id).finally(() => claimRuns.delete(id)));
  return run;
}
