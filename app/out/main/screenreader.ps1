# CrackedClient-TheIsle Client - reads the player's own stats from the pixels of The Isle's window.
# Observation only: no access to the game process, no hooks, no synthesized input.
# Runs only while the client keeps it alive and looks at the screen only while the game is the focused window.
# Output: one JSON object per line. -TestFiles runs the same code on saved screenshots.
param([int]$ParentPid = 0, [string]$TestFiles = '', [int]$Every = 250, [switch]$HudOnly)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = New-Object Text.UTF8Encoding $false
Add-Type -AssemblyName System.Drawing
Add-Type -AssemblyName System.Runtime.WindowsRuntime
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System; using System.Drawing; using System.Drawing.Drawing2D; using System.Runtime.InteropServices; using System.Diagnostics;
public static class SR {
  [StructLayout(LayoutKind.Sequential)] struct RECT { public int L, T, R, B; }
  [StructLayout(LayoutKind.Sequential)] struct POINT { public int X, Y; }
  [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] static extern bool GetClientRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] static extern bool ClientToScreen(IntPtr h, ref POINT p);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint p);
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  static uint lastPid; static bool lastIsGame;
  static Bitmap file; static int ox, oy;
  public static int W, H;
  public static double S { get { return H / 1440.0; } }
  public static void UseFile(string f) { if (file != null) file.Dispose(); file = new Bitmap(f); W = file.Width; H = file.Height; }
  // Locates the game window; false when it is not the focused window.
  public static bool Locate() {
    IntPtr h = GetForegroundWindow(); if (h == IntPtr.Zero) return false;
    uint pid; GetWindowThreadProcessId(h, out pid);
    if (pid != lastPid) { lastPid = pid; try { lastIsGame = Process.GetProcessById((int)pid).ProcessName.StartsWith("TheIsleClient", StringComparison.OrdinalIgnoreCase); } catch { lastIsGame = false; } }
    if (!lastIsGame) return false;
    RECT r; POINT p = new POINT(); if (!GetClientRect(h, out r) || !ClientToScreen(h, ref p)) return false;
    ox = p.X; oy = p.Y; W = r.R; H = r.B; return W >= 640 && H >= 480;
  }
  // Copies a rectangle given in 1440p units (x relative to an anchor in pixels) and resizes it to outW x outH.
  public static Bitmap Grab(double ax, double x, double y, double w, double h, int outW, int outH) {
    double s = S; int px = (int)Math.Round(ax + x * s), py = (int)Math.Round(y * s), pw = Math.Max(1, (int)Math.Round(w * s)), ph = Math.Max(1, (int)Math.Round(h * s));
    Bitmap raw = new Bitmap(pw, ph);
    using (Graphics g = Graphics.FromImage(raw)) {
      if (file != null) g.DrawImage(file, new Rectangle(0, 0, pw, ph), new Rectangle(px, py, pw, ph), GraphicsUnit.Pixel);
      else g.CopyFromScreen(ox + px, oy + py, 0, 0, raw.Size);
    }
    if (pw == outW && ph == outH) return raw;
    Bitmap o = new Bitmap(outW, outH);
    using (Graphics g = Graphics.FromImage(o)) { g.InterpolationMode = InterpolationMode.HighQualityBicubic; g.PixelOffsetMode = PixelOffsetMode.HighQuality; g.DrawImage(raw, 0, 0, outW, outH); }
    raw.Dispose(); return o;
  }
  static bool Near(Bitmap b, int x, int y, int r, int g, int bl, int tol) {
    for (int d = -2; d <= 2; d++) { if (y + d < 0 || y + d >= b.Height) continue; Color c = b.GetPixel(x, y + d);
      if (Math.Abs(c.R - r) <= tol && Math.Abs(c.G - g) <= tol && Math.Abs(c.B - bl) <= tol) return true; }
    return false;
  }
  static double Fill(Bitmap b, int x, int top, int bottom) {
    int last = bottom + 1, gap = 0;
    for (int y = bottom; y >= top; y--) {
      if (b.GetPixel(x, y).R >= 190) { last = y; gap = 0; } else if (++gap > 7) break;
    }
    return Math.Round((bottom + 1 - last) / (double)(bottom + 1 - top), 3);
  }
  // { stamina, hunger, thirst }, -1 when an icon is not recognised (HUD hidden, blurred or covered).
  public static double[] Hud() {
    using (Bitmap b = Grab(W, -340, 1040, 340, 340, 340, 340)) {
      double[] v = { -1, -1, -1 };
      if (Near(b, 96, 172, 127, 217, 227, 30)) v[0] = Fill(b, 96, 178, 292);
      if (Near(b, 188, 165, 150, 244, 248, 30) && Near(b, 188, 92, 112, 203, 211, 40)) v[1] = Fill(b, 188, 97, 163);
      if (Near(b, 227, 183, 150, 234, 240, 30) && Near(b, 227, 267, 150, 230, 236, 30)) v[2] = Fill(b, 227, 187, 264);
      return v;
    }
  }
  // The Status Report tab is selected (highlighted) and the others are not.
  public static bool PanelOpen() {
    using (Bitmap b = Grab(W / 2.0, -1220, 58, 960, 5, 960, 5))
      return Near(b, 5, 2, 153, 224, 236, 14) && Near(b, 450, 2, 153, 224, 236, 14) && !Near(b, 920, 2, 153, 224, 236, 40);
  }
  static bool Line(Color c) { return c.G > 150 && c.B > 150 && c.B - c.R > 40 && c.G - c.R > 35; }
  // 0: no page of the game is open, 1: only the bar with "Back", 2: the frame of the Tab page.
  public static int Page() {
    using (Bitmap b = Grab(W / 2.0, -1200, 1284, 2400, 48, 1200, 48)) {
      int frame = 0, bar = 0, n = 0;
      for (int x = 20; x < 1180; x += 29) {
        n++;
        if (Line(b.GetPixel(x, 2)) || Line(b.GetPixel(x, 26)) || Line(b.GetPixel(x, 46))) continue;
        if (Line(b.GetPixel(x, 13)) || Line(b.GetPixel(x, 14))) frame++;
        if (Line(b.GetPixel(x, 37)) || Line(b.GetPixel(x, 38)) || Line(b.GetPixel(x, 39))) bar++;
      }
      return frame > n * 0.6 ? 2 : bar > n * 0.6 ? 1 : 0;
    }
  }
  public static double Growth() {
    using (Bitmap b = Grab(W / 2.0, -270, 1161, 1470, 5, 1470, 5)) {
      if (!Near(b, 9, 2, 153, 223, 235, 30) || !Near(b, 1461, 2, 153, 223, 235, 60)) return -1;
      int n = 0; for (int x = 6; x < 1457; x++) { Color c = b.GetPixel(x, 2); if (c.R > 95 && c.G > 150) n = x - 5; else break; }
      return Math.Round(n / 1451.0, 3);
    }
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
# OCR of the header of the Status Report; word positions are returned in 1440p units.
function ReadPanel([double]$zoom) {
  $w = 1240; $h = 140
  $bmp = [SR]::Grab([SR]::W / 2.0, -20, 145, $w, $h, [int]($w * $zoom), [int]($h * $zoom))
  $ms = New-Object IO.MemoryStream
  try {
    $bmp.Save($ms, [Drawing.Imaging.ImageFormat]::Bmp); $ms.Position = 0
    $dec = Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync([System.IO.WindowsRuntimeStreamExtensions]::AsRandomAccessStream($ms))) ([Windows.Graphics.Imaging.BitmapDecoder])
    $sb = Await ($dec.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
    $res = Await ($ocr.RecognizeAsync($sb)) ([Windows.Media.Ocr.OcrResult])
    $sb.Dispose()
    $words = New-Object Collections.ArrayList
    foreach ($line in $res.Lines) { foreach ($word in $line.Words) { $r = $word.BoundingRect
      [void]$words.Add(@{ s = $word.Text; x = [int]($r.X / $zoom); y = [int](($r.Y + $r.Height / 2) / $zoom) }) } }
    return , $words.ToArray()
  } finally { $bmp.Dispose(); $ms.Dispose() }
}
function PanelMessage { @{ t = 'panel'; growth = [SR]::Growth(); reads = @(@{ w = (ReadPanel 1) }, @{ w = (ReadPanel 2) }) } }
function HudMessage { $v = [SR]::Hud(); @{ t = 'hud'; stamina = $v[0]; hunger = $v[1]; thirst = $v[2] } }
if ($TestFiles) {
  foreach ($f in $TestFiles.Split(',')) {
    [SR]::UseFile($f); $sw = [Diagnostics.Stopwatch]::StartNew()
    $o = HudMessage; $o.file = Split-Path $f -Leaf; $o.ms = $sw.ElapsedMilliseconds; $o.open = [SR]::PanelOpen(); $o.page = [SR]::Page(); Emit $o
    if ($o.open) { $sw.Restart(); $p = PanelMessage; $p.ms = $sw.ElapsedMilliseconds; Emit $p }
  }
  exit
}
[void][SR]::SetProcessDPIAware()
Emit @{ t = 'ready'; ocr = [bool]$ocr }
$page = 0; $pageAt = 0; $nextHud = 0; $nextPanel = 0; $nextAlive = 0; $clock = [Diagnostics.Stopwatch]::StartNew()
while ($true) {
  Start-Sleep -Milliseconds $(if ($HudOnly) { $Every } else { 120 })
  $now = $clock.ElapsedMilliseconds
  if ($now -ge $nextAlive) { $nextAlive = $now + 3000; if ($ParentPid -and -not (Get-Process -Id $ParentPid -ErrorAction SilentlyContinue)) { exit } }
  try {
    if (-not [SR]::Locate()) { Start-Sleep -Milliseconds 350; continue }
    $p = [SR]::Page()
    if ($p -ne $page -or ($p -and $now - $pageAt -ge 1000)) { $page = $p; $pageAt = $now; Emit @{ t = 'page'; page = $p } }
    if ((-not $HudOnly -or $p -eq 2) -and $now -ge $nextPanel -and $ocr -and [SR]::PanelOpen()) { Emit (PanelMessage); $nextPanel = $clock.ElapsedMilliseconds + 500 }
    elseif ($now -ge $nextHud) { $nextHud = $now + $(if ($HudOnly) { 0 } else { $Every }); Emit (HudMessage) }
  } catch { Emit @{ t = 'error'; message = "$($_.Exception.Message)" }; Start-Sleep -Seconds 2 }
}
