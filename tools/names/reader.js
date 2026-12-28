/* Reads the picture of the screen and tells where the names of the group members are. Nothing is stored or sent anywhere.
   Slow look (SLOW a second) while no name is on the screen, every picture while there is one. */
const SLOW = 3, FAST = 60, STAY_MS = 1500, LAG_MS = 45, api = window.screenNames;
let job = null, stream = null, rate = 0, turn = 0, seenAt = 0, last = {}, fits = {}, fitsFor = 0, shown = false, templates = [], buf = null, told = new Set();
const note = (key, text) => {
  if (told.has(key)) return;
  told.add(key);
  api.note(text);
};
function clear() {
  last = {};
  if (shown) api.found([]);
  shown = false;
}
function close() {
  turn++;
  stream?.getTracks().forEach((t) => t.stop());
  stream = null;
  rate = 0;
}
async function open(fps) {
  if (!job || rate === fps) return;
  const mine = ++turn;
  rate = fps;
  // First the old one: two at once would share the lower rate.
  stream?.getTracks().forEach((t) => t.stop());
  stream = null;
  let s;
  try {
    s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { mandatory: { chromeMediaSource: "desktop", chromeMediaSourceId: job.source, maxFrameRate: fps, maxWidth: 7680, maxHeight: 4320 } } });
  } catch (e) {
    note("open", "the screen cannot be read: " + e.message);
    if (mine === turn) rate = 0;
    return;
  }
  if (mine !== turn) return s.getTracks().forEach((t) => t.stop());
  stream = s;
  const reader = new MediaStreamTrackProcessor({ track: s.getVideoTracks()[0], maxBufferSize: 1 }).readable.getReader();
  try {
    while (mine === turn) {
      const { value, done } = await reader.read();
      if (done) break;
      try {
        if (mine === turn && job) await look(value);
      } finally {
        value.close();
      }
    }
  } catch (e) {
    note("read", "reading stopped: " + e.message);
  }
  s.getTracks().forEach((t) => t.stop());
  if (mine === turn) {
    stream = null;
    rate = 0;
  }
}
/** Brightness of the part of the picture where the game is. */
async function brightness(frame) {
  const v = frame.visibleRect, kx = v.width / job.screen.width, ky = v.height / job.screen.height, even = (n) => Math.max(0, Math.round(n / 2) * 2);
  const x = even(job.game.x * kx), y = even(job.game.y * ky), rect = { x: v.x + x, y: v.y + y, width: Math.min(even(job.game.width * kx), v.width - x) & ~1, height: Math.min(even(job.game.height * ky), v.height - y) & ~1 };
  const size = frame.allocationSize({ rect });
  if (buf?.length !== size) buf = new Uint8Array(size);
  const layout = await frame.copyTo(buf, { rect }), W = rect.width, H = rect.height;
  if (/^(I4|NV)/.test(frame.format) && layout[0].stride === W) return { Y: buf.subarray(layout[0].offset, layout[0].offset + W * H), W, H };
  if (!/^(RGB|BGR)/.test(frame.format)) throw new Error("picture format " + frame.format);
  const Y = new Uint8Array(W * H);
  for (let r = 0, i = 0; r < H; r++) for (let c = 0, p = layout[0].offset + r * layout[0].stride + 1; c < W; c++, p += 4) Y[i++] = buf[p];
  return { Y, W, H };
}
async function look(frame) {
  const at = frame.timestamp / 1e3, { Y, W, H } = await brightness(frame);
  if (!job) return;
  if (fitsFor !== H) {
    fitsFor = H;
    fits = {};
    last = {};
    templates = [];
  }
  if (templates.job !== job) {
    templates = job.names.map((n) => nameFinder.template(n, H)).filter(Boolean);
    templates.job = job;
  }
  const now = nameFinder.find(Y, W, H, templates, last, fits, Date.now() + 8), names = Object.keys(now), out = [];
  for (const n of names) {
    const f = now[n], l = last[n], dt = l ? at - l.at : 0, b = nameFinder.box(f, H);
    f.at = at;
    f.vx = f.vy = f.sx = f.sy = 0;
    if (dt > 0 && dt < 120) {
      f.vx = f.x - l.x;
      f.vy = f.y - l.y;
      // The picture is a little old when the bars move: aim at where the name is by then.
      f.sx = (f.vx / dt + (l.sx ?? 0)) / 2;
      f.sy = (f.vy / dt + (l.sy ?? 0)) / 2;
    }
    const still = Math.hypot(f.sx, f.sy) < 0.04, lim = H / 12, go = (s) => still ? 0 : Math.max(-lim, Math.min(lim, s * LAG_MS));
    out.push({ name: n, x: (b.x + go(f.sx)) / W, y: (b.y + go(f.sy)) / H, w: b.w / W, h: b.h / H });
    note("found", `first name found: ${W}x${H}, likeness ${f.v.toFixed(2)}`);
  }
  last = now;
  if (names.length) seenAt = Date.now();
  if (rate !== FAST) {
    if (names.length) void open(FAST);
    return;
  }
  if (names.length || shown) api.found(out);
  shown = names.length > 0;
  if (Date.now() - seenAt > STAY_MS) void open(SLOW);
}
let latest = null;
api.onJob(async (j) => {
  latest = j;
  // The letters are drawn with the font of the game: it has to be there first.
  if (j) await document.fonts.load("500 18px Montserrat", j.names.join("")).catch((e) => note("font", "font: " + e.message));
  if (latest !== j) return;
  if (!j) {
    job = null;
    close();
    clear();
    return;
  }
  const moved = job && job.source !== j.source;
  job = j;
  if (moved) close();
  if (j.boost) seenAt = Date.now();
  void open(j.boost || rate === FAST ? FAST : SLOW);
});
