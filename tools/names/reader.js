/* Reads the picture of the screen and tells where the names of the group members are. Nothing is stored or sent anywhere.
   Slow look (SLOW a second) while no name is on the screen, every picture while there is one. */
const SLOW = 3, FAST = 60, STAY_MS = 1500, api = window.screenNames;
let job = null, stream = null, rate = 0, turn = 0, seenAt = 0, last = {}, fits = {}, shown = false, buf = null, canvas = null, told = new Set();
/** px: height of the letters once it is known for this height of the game. */
let size = { H: 0, px: 0, at: 0, next: 0 }, sets = new Map(), clock = Infinity, looks = 0, lineCount = 0;
const time = () => performance.timeOrigin + performance.now();
const note = (key, text) => {
  if (told.has(key)) return;
  told.add(key);
  api.note(text);
};
function clear() {
  last = {};
  if (shown) api.found({ at: time(), list: [] });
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
  clock = Infinity;
  let s;
  try {
    s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { mandatory: { chromeMediaSource: "desktop", chromeMediaSourceId: job.source, maxFrameRate: fps, maxWidth: 7680, maxHeight: 4320 } } });
  } catch (e) {
    note("open", "the screen cannot be read: " + e.message);
    if (mine === turn) again();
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
    note("end", "the picture of the screen ended, asking again");
    clear();
    again();
  }
}
/** The screen can go away for a moment: resolution changed, screen switched off, another desktop. */
function again() {
  close();
  const mine = turn;
  setTimeout(() => mine === turn && job && void open(SLOW), 2e3);
}
/** Brightness of the part of the picture where the game is. */
async function brightness(frame) {
  const v = frame.visibleRect, kx = v.width / job.screen.width, ky = v.height / job.screen.height, even = (n) => Math.max(0, Math.round(n / 2) * 2);
  const x = even(job.game.x * kx), y = even(job.game.y * ky), rect = { x: v.x + x, y: v.y + y, width: Math.min(even(job.game.width * kx), v.width - x) & ~1, height: Math.min(even(job.game.height * ky), v.height - y) & ~1 }, W = rect.width, H = rect.height;
  note("format", `picture ${frame.format} ${v.width}x${v.height}, screen ${job.screen.width}x${job.screen.height}, game ${W}x${H} at ${x},${y}`);
  if (/^(I4\d\dA?|NV12|NV12A)$/.test(frame.format)) {
    const bytes = frame.allocationSize({ rect });
    if (buf?.length !== bytes) buf = new Uint8Array(bytes);
    const [l] = await frame.copyTo(buf, { rect });
    if (l.stride === W) return { Y: buf.subarray(l.offset, l.offset + W * H), W, H };
    const Y = new Uint8Array(W * H);
    for (let r = 0; r < H; r++) Y.set(buf.subarray(l.offset + r * l.stride, l.offset + r * l.stride + W), r * W);
    return { Y, W, H };
  }
  // Any other kind of picture (HDR, only on the graphics card): drawn first.
  canvas ||= new OffscreenCanvas(W, H).getContext("2d", { willReadFrequently: true });
  if (canvas.canvas.width !== W || canvas.canvas.height !== H) Object.assign(canvas.canvas, { width: W, height: H });
  canvas.drawImage(frame, x, y, W, H, 0, 0, W, H);
  const d = canvas.getImageData(0, 0, W, H).data, Y = new Uint8Array(W * H);
  for (let i = 0, p = 1; i < Y.length; i++, p += 4) Y[i] = d[p];
  return { Y, W, H };
}
function templatesOf(px) {
  if (sets.job !== job) {
    sets.clear();
    sets.job = job;
  }
  if (!sets.has(px)) sets.set(px, job.names.map((n) => nameFinder.template(n, px)).filter(Boolean));
  return sets.get(px);
}
async function look(frame) {
  // When the picture was taken: the quickest arrival so far tells how the two clocks differ.
  const stamp = frame.timestamp / 1e3, here = time();
  clock = Math.min(clock + 0.02, here - stamp);
  const at = stamp + clock, { Y, W, H } = await brightness(frame);
  if (!job) return;
  if (size.H !== H) {
    size = { H, px: 0, at: 0, next: 0 };
    fits = {};
    last = {};
  }
  const all = nameFinder.sizes(H), known = size.px && Date.now() - size.at < 2e4, tries = known ? [size.px] : [...new Set([size.px || all[0], all[1], all[2 + size.next++ % (all.length - 2)]])];
  let now = {};
  for (const px of tries) {
    now = nameFinder.find(Y, W, H, templatesOf(px), last, px === size.px ? fits : {}, Date.now() + (rate === FAST ? 8 : 40));
    const best = Object.values(now).sort((a, b) => b.v - a.v)[0];
    if (!best) continue;
    // A new size needs a clear match: a wrong one must not stay.
    if (px !== size.px && best.v < 0.9) {
      now = {};
      continue;
    }
    if (px !== size.px) {
      size.px = px;
      fits = {};
    }
    size.at = Date.now();
    note("found", `first name found: game ${W}x${H}, letters ${px} px, likeness ${best.v.toFixed(2)}`);
    break;
  }
  const names = Object.keys(now);
  if (!told.has("found")) {
    lineCount = Math.max(lineCount, nameFinder.lines(Y, W, H, tries[0]).length);
    if (++looks === 180) note("none", `no name found in ${looks} pictures (${job.names.length} looked for, up to ${lineCount} pieces of text, game ${W}x${H})`);
  }
  for (const n of names) {
    const f = now[n], l = last[n];
    f.at = at;
    f.vx = l && at - l.at < 120 ? f.x - l.x : 0;
    f.vy = l && at - l.at < 120 ? f.y - l.y : 0;
  }
  last = now;
  if (names.length) seenAt = Date.now();
  if (rate !== FAST) {
    if (names.length) void open(FAST);
    return;
  }
  if (names.length || shown) api.found({ at, mark: Y[(H >> 1) * W + 1], list: names.map((n) => {
    const b = nameFinder.box(now[n]);
    return { name: n, x: b.x / W, y: b.y / H, w: b.w / W, h: b.h / H };
  }) });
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
