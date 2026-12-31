# CrackedClient-TheIsle - reads the chat box of The Isle from the pixels of its window, for the translation.
# Observation only: no access to the game process, no hooks, no synthesized input.
# Runs only while the client keeps it alive and looks at the screen only while the game is the focused window.
# Output: one JSON object per line. -TestFiles runs the same code on saved screenshots.
param([int]$ParentPid = 0, [string]$TestFiles = '', [int]$Every = 200)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = New-Object Text.UTF8Encoding $false
Add-Type -AssemblyName System.Drawing
Add-Type -AssemblyName System.Runtime.WindowsRuntime
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System; using System.Drawing; using System.Drawing.Drawing2D; using System.Drawing.Imaging; using System.Runtime.InteropServices; using System.Diagnostics;
public static class CR {
  [StructLayout(LayoutKind.Sequential)] struct RECT { public int L, T, R, B; }
  [StructLayout(LayoutKind.Sequential)] struct POINT { public int X, Y; }
  [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] static extern bool GetClientRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] static extern bool ClientToScreen(IntPtr h, ref POINT p);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint p);
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("kernel32.dll")] static extern bool GetSystemCpuSetInformation(IntPtr b, uint n, out uint got, IntPtr p, uint f);
  // The small cores of the processor, as a mask in hex; empty when all are alike. The translator works there, away from the game.
  public static string SmallCores() {
    try {
      uint n; GetSystemCpuSetInformation(IntPtr.Zero, 0, out n, IntPtr.Zero, 0); if (n == 0) return "";
      IntPtr m = Marshal.AllocHGlobal((int)n); byte[] b = new byte[n];
      try { if (!GetSystemCpuSetInformation(m, n, out n, IntPtr.Zero, 0)) return ""; Marshal.Copy(m, b, 0, (int)n); } finally { Marshal.FreeHGlobal(m); }
      int lo = 99, hi = -1; ulong mask = 0;
      for (int k = 0; k < 2; k++) for (int i = 0; i + 20 <= n; i += Math.Max(8, BitConverter.ToInt32(b, i))) {
        int c = b[i + 18]; if (k == 0) { lo = Math.Min(lo, c); hi = Math.Max(hi, c); } else if (c == lo && hi > lo && BitConverter.ToUInt16(b, i + 12) == 0) mask |= 1UL << b[i + 14];
      }
      return mask == 0 ? "" : mask.ToString("x");
    } catch { return ""; }
  }
  [DllImport("user32.dll")] static extern short GetAsyncKeyState(int k);
  // Was Enter pressed since the last time? It opens the chat.
  public static bool Enter() { return GetAsyncKeyState(13) != 0; }
  static uint lastPid; static bool lastIsGame; static Bitmap file; static int ox, oy; public static int W, H;
  // The box in 1440p units, it stands in the lower left corner: x 69 to 863, y 1013 to 1436; between the two lines are the messages.
  public const int X = 60, Y = 1005, BW = 812, BH = 432, T1 = 1054, T2 = 1396;
  // Where the box really stands: pixels per 1440p unit and the pixel of the unit 0, 0. As a rule the lower left corner; other sizes of the interface are found by Find.
  public static double S = 1, PX, PY; static int forW, forH;
  static void Usual() { if (W == forW && H == forH) return; forW = W; forH = H; S = H / 1440.0; PX = PY = 0; last = null; }
  static byte[] px; static bool[] last;
  public static void UseFile(string f) { if (file != null) file.Dispose(); file = new Bitmap(f); W = file.Width; H = file.Height; last = null; forW = 0; Usual(); }
  public static bool Locate() {
    IntPtr h = GetForegroundWindow(); if (h == IntPtr.Zero) return false;
    uint pid; GetWindowThreadProcessId(h, out pid);
    if (pid != lastPid) { lastPid = pid; try { lastIsGame = Process.GetProcessById((int)pid).ProcessName.StartsWith("TheIsleClient", StringComparison.OrdinalIgnoreCase); } catch { lastIsGame = false; } }
    if (!lastIsGame) return false;
    RECT r; POINT p = new POINT(); if (!GetClientRect(h, out r) || !ClientToScreen(h, ref p)) return false;
    ox = p.X; oy = p.Y; W = r.R; H = r.B; if (W < 640 || H < 480) return false; Usual(); return true;
  }
  // The corner of the window with the chat, resized to 1440p units.
  public static void Grab() {
    int w = (int)Math.Round(BW * S), h = (int)Math.Round(BH * S), x = (int)Math.Round(PX + X * S), y = (int)Math.Round(PY + Y * S);
    using (Bitmap raw = new Bitmap(w, h, PixelFormat.Format32bppRgb)) {
      using (Graphics g = Graphics.FromImage(raw)) { if (file != null) g.DrawImage(file, new Rectangle(0, 0, w, h), new Rectangle(x, y, w, h), GraphicsUnit.Pixel); else g.CopyFromScreen(ox + x, oy + y, 0, 0, raw.Size); }
      Bitmap b = raw; if (w != BW || h != BH) { b = new Bitmap(BW, BH, PixelFormat.Format32bppRgb); using (Graphics g = Graphics.FromImage(b)) { g.InterpolationMode = InterpolationMode.HighQualityBicubic; g.PixelOffsetMode = PixelOffsetMode.HighQuality; g.DrawImage(raw, 0, 0, BW, BH); } }
      BitmapData d = b.LockBits(new Rectangle(0, 0, BW, BH), ImageLockMode.ReadOnly, PixelFormat.Format32bppRgb);
      if (px == null) px = new byte[BW * BH * 4]; Marshal.Copy(d.Scan0, px, 0, px.Length); b.UnlockBits(d); if (b != raw) b.Dispose();
    }
  }
  // Looks for the box anywhere in the window by its bright lines: the one under the tabs and the one above the bar for writing, 794 wide and 342 apart at every size. True when it stands somewhere else than thought.
  public static bool Find() {
    int w = W, h = H; byte[] a = new byte[w * h * 4];
    using (Bitmap b = new Bitmap(w, h, PixelFormat.Format32bppRgb)) {
      using (Graphics g = Graphics.FromImage(b)) { if (file != null) g.DrawImage(file, new Rectangle(0, 0, w, h), new Rectangle(0, 0, w, h), GraphicsUnit.Pixel); else g.CopyFromScreen(ox, oy, 0, 0, b.Size); }
      BitmapData d = b.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadOnly, PixelFormat.Format32bppRgb); Marshal.Copy(d.Scan0, a, 0, a.Length); b.UnlockBits(d);
    }
    int off = Math.Max(3, (int)Math.Round(h / 220.0)), gap = Math.Max(3, h / 240), least = h / 6, row = w * 4; var runs = new System.Collections.Generic.List<int[]>();
    for (int y = off; y < h - off; y++) { int from = -1, to = 0, n = 0, i = y * row;
      for (int x = 0; x <= w; x++, i += 4) {
        bool on = false; if (x < w) { int g = a[i + 1]; on = g > 110 && a[i] > 110 && g - a[i + 2] > 22 && g - Math.Max(a[i + 1 - off * row], a[i + 1 + off * row]) > 18; }
        if (on) { if (from < 0) { from = x; n = 0; } to = x; n++; } else if (from >= 0 && (x - to > gap || x == w)) { if (to - from >= least && n > (to - from) * 0.8) runs.Add(new int[] { y, from, to }); from = -1; }
      } }
    double best = 0, bs = 0, bx = 0, by = 0; int near = Math.Max(3, h / 300);
    foreach (int[] t in runs) foreach (int[] u in runs) {
      if (u[0] <= t[0] || Math.Abs(u[2] - t[2]) > near || u[1] < t[1] - near) continue;
      double len = t[2] - t[1] + 1, off2 = Math.Abs((u[0] - t[0]) / len - 342 / 794.0); if (off2 > 0.012 || u[2] - u[1] < len * 0.4) continue;
      double good = len + (u[2] - u[1]) - off2 * 4000; if (good > best) { best = good; bs = len / 794; bx = t[1] - 69 * bs; by = (t[0] + u[0]) / 2.0 - 1225 * bs; }
    }
    if (best == 0) return false;
    // Only when everything of it is where it belongs; otherwise it stays as it was.
    double s0 = S, x0 = PX, y0 = PY; S = bs; PX = bx; PY = by; if (PX + X * S < -2 || PY + Y * S < 0 || PY + (Y + BH) * S > h + 6 * S) { S = s0; PX = x0; PY = y0; return false; }
    Grab(); if (!Open()) { S = s0; PX = x0; PY = y0; return false; }
    last = null; return true;
  }
  static int At(int x, int y, int c) { return px[(y * BW + x) * 4 + c]; }
  // Row of one of the bright lines across the box: how much of it stands out from what is above and below.
  static double Line(int y0) {
    double best = 0;
    for (int y = y0 - 3; y <= y0 + 3; y++) { int n = 0, k = 0;
      for (int x = 320; x < 790; x += 6) { n++; int g = At(x, y, 1), b = At(x, y, 0), r = At(x, y, 2); if (g > 120 && b > 120 && g - r > 25 && g - Math.Max(At(x, y - 8, 1), At(x, y + 8, 1)) > 25) k++; }
      best = Math.Max(best, k / (double)n); }
    return best;
  }
  public static double[] Lines() { return new double[] { Line(T1 - Y), Line(T2 - Y) }; }
  // While the player writes, the bar under the lower line is white: the line does not stand out from it.
  static double Bar() { int n = 0, k = 0; for (int x = 320; x < 790; x += 6) { n++; if (Math.Min(At(x, 1420 - Y, 0), Math.Min(At(x, 1420 - Y, 1), At(x, 1420 - Y, 2))) > 185) k++; } return k / (double)n; }
  public static bool Writing() { return Bar() > 0.9; }
  public static bool Open() { double[] l = Lines(); return l[0] > 0.7 && (l[1] > 0.7 || Writing()); }
  // 0 black (background) to 255 (text, white or light blue)
  static int Ink(int x, int y) { int v = Math.Min(At(x, y, 1), At(x, y, 0)); v = (v - 105) * 255 / 120; return v < 0 ? 0 : v > 255 ? 255 : v; }
  // Only the white text (messages): light blue has little red.
  static int White(int x, int y) { int i = Ink(x, y), v = (At(x, y, 2) - 165) * 255 / 65; v = v < 0 ? 0 : v; return v < i ? v : i; }
  // Names stand 6 rows lower than their message: put on the same line, or the reader loses some of them.
  const int DROP = 6;
  static bool[] name;
  static void FindNames() {
    if (name == null) name = new bool[BW * BH]; Array.Clear(name, 0, name.Length);
    // A name is one block of light blue that begins at the left edge.
    int from = -1, seen = -9;
    for (int y = T1 - Y + 2; y <= T2 - Y; y++) {
      bool any = false; if (y < T2 - Y) for (int x = 16; x < 44 && !any; x++) any = Sky(x, y);
      if (any) { if (from < 0) from = y; seen = y; if (y - from < 34) continue; }
      if (from < 0 || !any && y - seen <= 3) continue;
      int y0 = from, y1 = seen; from = -1; if (y1 - y0 < 5) continue;
      y1 = Math.Min(T2 - Y - 1, Math.Max(y1 + 7, Math.Min(y1 + 16, y0 + 24))); y0 = Math.Max(T1 - Y + 1, y0 - 4);
      int end = 16; for (int x = 16; x < BW - 10 && x - end <= 14; x++) { int k = 0; for (int j = y0; j <= y1; j++) if (Sky(x, j)) k += Sky(x - 1, j) && Sky(x - 2, j) && Sky(x + 1, j) && Sky(x + 2, j) ? 2 : 1; if (k > 1) end = x; }
      for (int j = y0; j <= y1; j++) for (int i = 8; i <= end + 4; i++) name[j * BW + i] = true;
    }
  }
  // An underscore, one or two rows high, is often lost by the reader: is there one between two words? 1 yes, 2 with a ^ on both sides. Places as in the picture for the reader.
  public static int Under(int x0, int x1, int bottom) {
    x0 = Math.Max(0, x0 - 2); x1 = Math.Min(BW - 25, x1 + 2);
    for (int j = Math.Max(0, bottom - 9); j <= bottom + 7 && j < T2 - T1 - 4; j++) { int run = 0;
      for (int i = x0; i <= x1; i++) { if (Level(16 + i, T1 - Y + 3 + j) > 150) run++; else run = 0; if (run >= 7 && Thin(i - 3, j)) { while (i < BW - 25 && Level(17 + i, T1 - Y + 3 + j) > 150) { i++; run++; } return Empty(i - run - 10, i - run - 1, j) && Empty(i + 2, i + 11, j) ? 2 : 1; } } }
    return 0;
  }
  static bool Empty(int x0, int x1, int j) { for (int y = Math.Max(0, j - 8); y < j - 2; y++) for (int i = Math.Max(0, x0); i <= x1 && i < BW - 24; i++) if (Level(16 + i, T1 - Y + 3 + y) > 110) return false; return true; }
  static bool Thin(int i, int j) { int y = T1 - Y + 3 + j; return Level(16 + i, Math.Max(0, y - 3)) < 90 && Level(16 + i, y + 3) < 90; }
  static bool Sky(int x, int y) { return Ink(x, y) > 170 && White(x, y) < 90; }
  static int Level(int x, int y) { int a = name[y * BW + x] ? 0 : Ink(x, y), b = y + DROP < BH && name[(y + DROP) * BW + x] ? Ink(x, y + DROP) : 0; return a > b ? a : b; }
  // The brighter of the two tabs. 0 Local, 1 Global
  public static int Tab() { double a = 0, b = 0; for (int x = 0; x < 80; x += 2) { a += At(14 + x, 1020 - Y, 1) + At(14 + x, 1046 - Y, 1); b += At(116 + x, 1020 - Y, 1) + At(116 + x, 1046 - Y, 1); } return b > a ? 1 : 0; }
  // Did the text change since the last time? The world behind it does not count.
  public static bool Changed() {
    int w = (BW - 24) / 3, h = (T2 - T1 - 6) / 3; bool[] m = new bool[w * h]; int diff = 0;
    for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) { bool v = Ink(16 + x * 3, T1 - Y + 4 + y * 3) > 170; m[y * w + x] = v; if (last != null && last[y * w + x] != v) diff++; }
    if (last != null && diff < 14) return false; last = m; return true;
  }
  public static void Forget() { last = null; }
  // Black text on white, enlarged, for the reader.
  public static Bitmap Text(int zoom) {
    int w = BW - 24, h = T2 - T1 - 4; FindNames();
    using (Bitmap b = new Bitmap(w, h, PixelFormat.Format32bppRgb)) {
      byte[] o = new byte[w * h * 4]; for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) { byte v = (byte)(255 - Level(16 + x, T1 - Y + 3 + y)); int i = (y * w + x) * 4; o[i] = o[i + 1] = o[i + 2] = v; o[i + 3] = 255; }
      BitmapData d = b.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.WriteOnly, PixelFormat.Format32bppRgb); Marshal.Copy(o, 0, d.Scan0, o.Length); b.UnlockBits(d);
      Bitmap z = new Bitmap(w * zoom + 80, h * zoom + 40, PixelFormat.Format32bppRgb); using (Graphics g = Graphics.FromImage(z)) { g.Clear(Color.White); g.InterpolationMode = InterpolationMode.HighQualityBicubic; g.PixelOffsetMode = PixelOffsetMode.HighQuality; g.DrawImage(b, 40, 20, w * zoom, h * zoom); }
      return z;
    }
  }
  // Share of light blue in the ink of a word: names are light blue, messages white.
  public static double Blue(int x, int y, int w, int h) {
    int n = 0, k = 0; for (int j = Math.Max(0, y); j < y + h && j < T2 - T1 - 4; j++) for (int i = Math.Max(0, x); i < x + w && i < BW - 24; i++) { if (Level(16 + i, T1 - Y + 3 + j) < 170) continue; n++; if (name[Math.Min(BH - 1, T1 - Y + 3 + j + DROP) * BW + 16 + i]) k++; }
    return n == 0 ? 0 : k / (double)n;
  }
}
"@
[void][Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType = WindowsRuntime]
[void][Windows.Graphics.Imaging.SoftwareBitmap, Windows.Foundation, ContentType = WindowsRuntime]
[void][Windows.Graphics.Imaging.BitmapDecoder, Windows.Foundation, ContentType = WindowsRuntime]
[void][Windows.Globalization.Language, Windows.Foundation, ContentType = WindowsRuntime]
$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function Await($op, $type) { $t = $asTask.MakeGenericMethod($type).Invoke($null, @($op)); [void]$t.Wait(4000); $t.Result }
$ocr = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage([Windows.Globalization.Language]::new('en-US'))
if (-not $ocr) { $ocr = [Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages() }
function Emit($o) { [Console]::Out.WriteLine((ConvertTo-Json $o -Compress -Depth 5)); [Console]::Out.Flush() }
# Words with their place in 1440p units: s text, x, y (middle), w, h, b (share of light blue).
function ReadChat {
  $zoom = 2; $bmp = [CR]::Text($zoom); $ms = New-Object IO.MemoryStream
  try {
    $bmp.Save($ms, [Drawing.Imaging.ImageFormat]::Bmp); $ms.Position = 0
    $dec = Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync([System.IO.WindowsRuntimeStreamExtensions]::AsRandomAccessStream($ms))) ([Windows.Graphics.Imaging.BitmapDecoder])
    $sb = Await ($dec.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
    $res = Await ($ocr.RecognizeAsync($sb)) ([Windows.Media.Ocr.OcrResult])
    $sb.Dispose(); $words = New-Object Collections.ArrayList
    foreach ($line in $res.Lines) { $end = -1; $low = 0; foreach ($word in $line.Words) { $low = [Math]::Max($low, [int](($word.BoundingRect.Bottom - 20) / $zoom)) }
     foreach ($word in $line.Words) { $r = $word.BoundingRect
      $x = [int](($r.X - 40) / $zoom); $y = [int](($r.Y - 20) / $zoom); $w = [int]($r.Width / $zoom); $h = [int]($r.Height / $zoom)
      [void]$words.Add(@{ s = $word.Text; x = $x; y = $y + [int]($h / 2); w = $w; h = $h; b = [Math]::Round([CR]::Blue($x, $y, $w, $h), 2); u = [CR]::Under($(if ($end -lt 0) { $x - 16 } else { $end }), $x, $low) }); $end = $x + $w } }
    return , $words.ToArray()
  } finally { $bmp.Dispose(); $ms.Dispose() }
}
if ($TestFiles) {
  foreach ($f in $TestFiles.Split(',')) {
    [CR]::UseFile($f); $sw = [Diagnostics.Stopwatch]::StartNew(); [CR]::Grab(); $o = @{ t = 'chat'; file = (Split-Path $f -Leaf); open = [CR]::Open(); lines = [CR]::Lines(); tab = [CR]::Tab(); look = $sw.ElapsedMilliseconds }
    if (-not $o.open) { $sw.Restart(); if ([CR]::Find()) { $o.open = $true; $o.lines = [CR]::Lines(); $o.tab = [CR]::Tab(); $o.place = @([CR]::PX, [CR]::PY, [CR]::S) }; $o.find = $sw.ElapsedMilliseconds }
    if ($o.open) { [void][CR]::Changed(); $sw.Restart(); $o.w = (ReadChat); $o.ms = $sw.ElapsedMilliseconds }
    Emit $o
  }
  exit
}
[void][CR]::SetProcessDPIAware()
Emit @{ t = 'ready'; ocr = [bool]$ocr; small = [CR]::SmallCores() }
if (-not $ocr) { exit }
$open = $false; $bar = $null; $tab = -1; $again = 0; $nextAlive = 0; $size = ''; $sure = $false; $nextFind = 0; $until = 0; $clock = [Diagnostics.Stopwatch]::StartNew()
while ($true) {
  # Quick to notice that the game is back in front: the English waits for it.
  Start-Sleep -Milliseconds $(if ($null -eq $bar) { 40 } else { $Every })
  $now = $clock.ElapsedMilliseconds
  if ($now -ge $nextAlive) { $nextAlive = $now + 3000; if ($ParentPid -and -not (Get-Process -Id $ParentPid -ErrorAction SilentlyContinue)) {
    # The client is gone without closing its translator: 5 GB of memory would stay in use.
    Get-CimInstance Win32_Process -Filter "Name='llama-server.exe' AND ParentProcessId=$ParentPid" -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
    exit
  } }
  try {
    if (-not [CR]::Locate()) { $bar = $null; continue }
    if ("$([CR]::W)x$([CR]::H)" -ne $size) { $size = "$([CR]::W)x$([CR]::H)"; $sure = $false }
    [CR]::Grab(); $is = [CR]::Open()
    # Not seen where it usually stands: looked for in the whole window after Enter, else only now and then, until it was seen once.
    if (-not $sure) {
      if ([CR]::Enter()) { $until = $now + 6000; $nextFind = [Math]::Min($nextFind, $now + 600) }
      if (-not $is -and $now -ge $nextFind) { $is = [CR]::Find(); $nextFind = $clock.ElapsedMilliseconds + $(if ($now -lt $until) { 700 } else { 20000 }) }
      if ($is) { $sure = $true; Emit @{ t = 'place'; x = [CR]::PX / [CR]::H; y = [CR]::PY / [CR]::H; s = [CR]::S * 1440 / [CR]::H } }
    }
    if ($is -ne $open) { $open = $is; [CR]::Forget(); if (-not $is) { Emit @{ t = 'chat'; open = $false } } }
    $on = $is -and [CR]::Writing(); $which = $(if ($is) { [CR]::Tab() } else { $tab })
    if ($on -ne $bar -or $which -ne $tab) { if ($which -ne $tab) { [CR]::Forget() }; $bar = $on; $tab = $which; Emit @{ t = 'bar'; on = $on; tab = $which } }
    if (-not $is) { continue }
    # Once more after a change: a message may have been caught while it was moving.
    if ([CR]::Changed()) { $again = 2 } elseif ($again -gt 0) { $again-- } else { continue }
    if ($again -eq 1) { continue }
    Emit @{ t = 'chat'; open = $true; tab = [CR]::Tab(); w = (ReadChat) }
  } catch { Emit @{ t = 'error'; message = "$($_.Exception.Message)" }; Start-Sleep -Seconds 2 }
}
