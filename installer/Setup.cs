// CrackedClient-TheIsle: installer and uninstaller. It carries no program files: it always downloads the newest release from GitHub.
// Built with the C# compiler of Windows (C# 5), see tools/installer.mjs. Options: --quiet --dir="..." --uninstall, and for the tests --feed=http://127.0.0.1:port/latest.json --shots=folder
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Globalization;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Net;
using System.Reflection;
using System.Security.Cryptography;
using System.Text.RegularExpressions;
using System.Threading;
using System.Web.Script.Serialization;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;
using System.Windows.Markup;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using Microsoft.Win32;

[assembly: AssemblyTitle("CrackedClient-TheIsle Setup")]
[assembly: AssemblyProduct("CrackedClient-TheIsle")]
[assembly: AssemblyCompany("CrackedClient-TheIsle")]
[assembly: AssemblyVersion("1.0.0.0")]

class Problem : Exception { public Problem(string m) : base(m) { } }
class Release { public string Version, Name, Sha; public long Size; }

static class Setup {
  public const string App = "CrackedClient-TheIsle", Exe = App + ".exe", List = "installed-files.txt";
  const string UninstallKey = @"Software\Microsoft\Windows\CurrentVersion\Uninstall\" + App, RunKey = @"Software\Microsoft\Windows\CurrentVersion\Run";
  static string feed;
  public static bool Test;
  public static string Shots;
  static readonly bool it = CultureInfo.CurrentUICulture.TwoLetterISOLanguageName == "it";
  public static string L(string italian, string english) { return it ? italian : english; }

  public static Stream Resource(string name) { return Assembly.GetExecutingAssembly().GetManifestResourceStream(name); }
  static string Text(string name) { using (var r = new StreamReader(Resource(name))) return r.ReadToEnd(); }
  public static string Data() { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), App); }

  [STAThread]
  static int Main(string[] args) {
    ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
    string repo = Text("repo.txt").Trim(), dir = Option(args, "--dir="), test = Option(args, "--feed=");
    feed = "https://github.com/" + repo + "/releases/latest/download/latest.json";
    // Tests: files from this PC only, no icons, no registry, never touches a client in another folder.
    if (test != null && new Uri(test).IsLoopback) { feed = test; Test = true; Shots = Option(args, "--shots="); }
    bool quiet = args.Contains("--quiet"), remove = args.Contains("--uninstall") || Path.GetFileName(Assembly.GetExecutingAssembly().Location).Equals("Uninstall.exe", StringComparison.OrdinalIgnoreCase);
    if (remove && dir == null) return FromCopy(quiet);
    if (dir == null) dir = Known() ?? Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs", App);
    if (quiet) {
      try {
        if (remove) Remove(dir, false);
        else { dir = Target(dir); Install(Latest(), dir, !Test, delegate { }); if (!Test) Open(dir); }
        return 0;
      } catch (Exception e) { File.WriteAllText(Path.Combine(Path.GetTempPath(), App + "-setup-error.txt"), e.ToString()); return 1; }
    }
    new Application().Run(new Screen(dir, remove).Window);
    return 0;
  }
  static string Option(string[] args, string name) { var a = args.FirstOrDefault(x => x.StartsWith(name)); return a == null ? null : a.Substring(name.Length).Trim('"'); }
  /** The uninstaller cannot delete itself while it runs: a copy in the temporary folder does the work. */
  static int FromCopy(bool quiet) {
    string me = Assembly.GetExecutingAssembly().Location, copy = Path.Combine(Path.GetTempPath(), App + "-uninstall.exe");
    File.Copy(me, copy, true);
    Process.Start(new ProcessStartInfo(copy, "--uninstall " + (quiet ? "--quiet " : "") + "--dir=\"" + Path.GetDirectoryName(me) + "\"") { UseShellExecute = false, WorkingDirectory = Path.GetTempPath() });
    return 0;
  }
  static string Known() {
    using (var k = Registry.CurrentUser.OpenSubKey(UninstallKey)) { var d = k == null ? null : k.GetValue("InstallLocation") as string; return d != null && Directory.Exists(d) ? d : null; }
  }
  /** Never mixes the program with other files: a folder that already holds something else gets a subfolder. */
  public static string Target(string dir) {
    dir = Path.GetFullPath(dir.Trim().Trim('"'));
    if (dir != Path.GetPathRoot(dir)) dir = dir.TrimEnd('\\'); else return Path.Combine(dir, App);
    bool ours = File.Exists(Path.Combine(dir, Exe)), empty = !Directory.Exists(dir) || !Directory.EnumerateFileSystemEntries(dir).Any();
    return ours || empty ? dir : Path.Combine(dir, App);
  }
  public static Release Latest() {
    var q = (HttpWebRequest)WebRequest.Create(feed); q.UserAgent = App + "-Setup"; q.Timeout = 20000; q.CachePolicy = new System.Net.Cache.RequestCachePolicy(System.Net.Cache.RequestCacheLevel.NoCacheNoStore);
    string text; using (var a = q.GetResponse()) using (var r = new StreamReader(a.GetResponseStream())) text = r.ReadToEnd();
    var js = new JavaScriptSerializer(); var outer = js.Deserialize<Dictionary<string, object>>(text); var d = js.Deserialize<Dictionary<string, object>>((string)outer["data"]);
    var f = (Dictionary<string, object>)((Dictionary<string, object>)d["files"])["full"];
    var x = new Release { Version = (string)d["version"], Name = (string)f["name"], Sha = (string)f["sha512"], Size = Convert.ToInt64(f["size"]) };
    if (!Regex.IsMatch(x.Version, @"^\d+\.\d+\.\d+$") || !Regex.IsMatch(x.Name, @"^[\w.-]+\.zip$")) throw new Problem(L("La risposta di GitHub non è valida.", "The answer from GitHub is not valid."));
    return x;
  }
  static string Address(Release r) { return Test ? new Uri(new Uri(feed), r.Name).ToString() : feed.Replace("latest/download/latest.json", "download/v" + r.Version + "/" + r.Name); }

  /** report(step, 0..1, detail) */
  public static void Install(Release r, string dir, bool links, Action<string, double, string> report) {
    string temp = Path.Combine(Path.GetTempPath(), App + "-setup-" + Guid.NewGuid().ToString("N").Substring(0, 8)), zip = Path.Combine(temp, r.Name);
    Directory.CreateDirectory(temp);
    try {
      try { Directory.CreateDirectory(dir); string t = Path.Combine(dir, "write-test.tmp"); File.WriteAllText(t, ""); File.Delete(t); }
      catch (Exception) { throw new Problem(L("Non posso scrivere in questa cartella. Scegline un'altra, per esempio sul desktop.", "This folder cannot be written. Choose another one, for example on the desktop.")); }
      if (new DriveInfo(Path.GetPathRoot(dir)).AvailableFreeSpace < r.Size * 3) throw new Problem(L("Non c'è abbastanza spazio libero su questo disco.", "There is not enough free space on this disk."));
      for (int i = 1; ; i++) {
        try { Download(r, zip, report); break; }
        catch (Exception) { if (i == 3) throw new Problem(L("Il download non è riuscito. Controlla la connessione e riprova.", "The download did not work. Check your connection and try again.")); Thread.Sleep(2000); }
      }
      CloseClient(dir);
      Unpack(zip, dir, report);
      File.Copy(Assembly.GetExecutingAssembly().Location, Path.Combine(dir, "Uninstall.exe"), true);
      if (links) Register(dir);
    } finally { try { Directory.Delete(temp, true); } catch (Exception) { } }
  }
  static void Download(Release r, string zip, Action<string, double, string> report) {
    var q = (HttpWebRequest)WebRequest.Create(Address(r)); q.UserAgent = App + "-Setup"; q.Timeout = 30000; q.ReadWriteTimeout = 30000;
    using (var a = q.GetResponse()) using (var from = a.GetResponseStream()) using (var to = File.Create(zip)) using (var sha = SHA512.Create()) {
      var b = new byte[262144]; long got = 0; int n; var clock = Stopwatch.StartNew(); long shown = -1000;
      while ((n = from.Read(b, 0, b.Length)) > 0) {
        to.Write(b, 0, n); sha.TransformBlock(b, 0, n, null, 0); got += n;
        if (clock.ElapsedMilliseconds - shown < 60) continue;
        shown = clock.ElapsedMilliseconds;
        report(L("Scarico la versione ", "Downloading version ") + r.Version, 0.9 * got / r.Size, string.Format("{0:0} / {1:0} MB   ·   {2:0.0} MB/s", got / 1e6, r.Size / 1e6, got / 1e6 / Math.Max(0.3, clock.Elapsed.TotalSeconds)));
      }
      sha.TransformFinalBlock(b, 0, 0);
      if (Convert.ToBase64String(sha.Hash) != r.Sha) throw new Problem("damaged");
    }
  }
  static void Unpack(string zip, string dir, Action<string, double, string> report) {
    string root = dir.TrimEnd('\\') + "\\"; var top = new SortedSet<string>(StringComparer.OrdinalIgnoreCase) { "Uninstall.exe", List };
    using (var z = ZipFile.OpenRead(zip)) {
      int i = 0;
      foreach (var e in z.Entries) {
        string rel = e.FullName.Replace('/', '\\'); while (rel.StartsWith(".\\")) rel = rel.Substring(2);
        report(L("Installo i file", "Installing the files"), 0.9 + 0.1 * ++i / z.Entries.Count, rel);
        if (rel == "") continue;
        string to = Path.GetFullPath(root + rel);
        if (!to.StartsWith(root, StringComparison.OrdinalIgnoreCase)) throw new Problem("bad path");
        top.Add(rel.Split('\\')[0]);
        if (rel.EndsWith("\\")) { Directory.CreateDirectory(to); continue; }
        Directory.CreateDirectory(Path.GetDirectoryName(to));
        for (int k = 1; ; k++) { try { e.ExtractToFile(to, true); break; } catch (IOException) { if (k == 20) throw; Thread.Sleep(500); } }
      }
    }
    File.WriteAllLines(Path.Combine(dir, List), top);
  }
  /** Two copies cannot run at the same time, so any other one is closed too (in the tests only the one in that folder). */
  static void CloseClient(string dir) {
    string exe = Path.Combine(dir, Exe);
    foreach (var p in Process.GetProcessesByName(App)) {
      try { if (!Test || string.Equals(p.MainModule.FileName, exe, StringComparison.OrdinalIgnoreCase)) { p.Kill(); p.WaitForExit(5000); } } catch (Exception) { }
    }
  }
  static string[] Links() { return new[] { Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), App + ".lnk"), Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), App + ".lnk") }; }
  static bool desktop = true;
  public static void Desktop(bool v) { desktop = v; }
  static void Register(string dir) {
    dynamic shell = Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
    foreach (var f in Links().Skip(desktop ? 0 : 1)) { dynamic s = shell.CreateShortcut(f); s.TargetPath = Path.Combine(dir, Exe); s.WorkingDirectory = dir; s.Description = App; s.Save(); }
    using (var k = Registry.CurrentUser.CreateSubKey(UninstallKey)) {
      k.SetValue("DisplayName", App); k.SetValue("Publisher", App); k.SetValue("DisplayIcon", Path.Combine(dir, Exe)); k.SetValue("InstallLocation", dir);
      k.SetValue("UninstallString", "\"" + Path.Combine(dir, "Uninstall.exe") + "\""); k.SetValue("NoModify", 1); k.SetValue("NoRepair", 1); k.SetValue("EstimatedSize", 290000);
    }
  }
  public static void Open(string dir) { Process.Start(new ProcessStartInfo(Path.Combine(dir, Exe)) { WorkingDirectory = dir, UseShellExecute = true }); }

  /** Deletes only what was installed; anything else in the folder stays. */
  public static void Remove(string dir, bool settings) {
    string list = Path.Combine(dir, List), exe = Path.Combine(dir, Exe);
    if (!File.Exists(list)) throw new Problem(L("In questa cartella il client non c'è.", "The client is not in this folder."));
    CloseClient(dir); Thread.Sleep(500);
    // The list itself goes last, so that a removal that was interrupted can be repeated.
    foreach (var name in File.ReadAllLines(list).Where(n => n.Length > 0 && n.IndexOfAny(Path.GetInvalidFileNameChars()) < 0 && n != "." && n != "..").OrderBy(n => n == List)) {
      string f = Path.Combine(dir, name);
      for (int k = 1; ; k++) { try { if (Directory.Exists(f)) Directory.Delete(f, true); else File.Delete(f); break; } catch (Exception) { if (k == 20) throw; Thread.Sleep(500); } }
    }
    if (!Directory.EnumerateFileSystemEntries(dir).Any()) Directory.Delete(dir);
    if (Test) return;
    if (string.Equals(Known() ?? dir, dir, StringComparison.OrdinalIgnoreCase)) { foreach (var f in Links()) File.Delete(f); Registry.CurrentUser.DeleteSubKeyTree(UninstallKey, false); }
    using (var k = Registry.CurrentUser.OpenSubKey(RunKey, true)) if (k != null) foreach (var n in k.GetValueNames()) if ((k.GetValue(n) + "").IndexOf(exe, StringComparison.OrdinalIgnoreCase) >= 0) k.DeleteValue(n, false);
    if (settings && Directory.Exists(Data())) Directory.Delete(Data(), true);
  }
}

class Screen {
  public readonly Window Window;
  readonly bool remove; Release release; string dir; bool busy;
  T F<T>(string name) where T : class { return (T)Window.FindName(name); }
  static BitmapFrame Picture(string name) { return BitmapFrame.Create(Setup.Resource(name), BitmapCreateOptions.None, BitmapCacheOption.OnLoad); }
  static string L(string a, string b) { return Setup.L(a, b); }
  public Screen(string folder, bool removing) {
    remove = removing; dir = folder; Window = (Window)XamlReader.Load(Setup.Resource("window.xaml"));
    Window.Icon = Picture("icon.png"); F<Image>("Logo").Source = Picture("icon.png"); F<ImageBrush>("Back").ImageSource = Picture("bg.jpg");
    F<Border>("Drag").MouseLeftButtonDown += delegate { Window.DragMove(); };
    F<Button>("Min").Click += delegate { Window.WindowState = WindowState.Minimized; };
    F<Button>("Shut").Click += delegate { Window.Close(); };
    Window.Closing += (s, e) => { if (busy) e.Cancel = true; };
    Window.KeyDown += (s, e) => { if (e.Key == Key.Escape) Window.Close(); };
    F<TextBlock>("Sub").Text = L("Mappa, minimappa e valori vitali per The Isle: Evrima", "Map, minimap and vitals for The Isle: Evrima");
    F<TextBlock>("Ver").Text = remove ? L("Disinstallazione", "Uninstall") : L("Cerco l'ultima versione…", "Looking for the newest version…");
    F<TextBlock>("WhereLabel").Text = remove ? L("Verrà rimosso da", "It will be removed from") : L("Cartella di installazione", "Install folder");
    F<TextBox>("Where").Text = dir; F<TextBox>("Where").IsReadOnly = remove;
    var browse = F<Button>("Browse"); browse.Content = L("Sfoglia", "Browse"); browse.Visibility = remove ? Visibility.Collapsed : Visibility.Visible;
    browse.Click += delegate { using (var d = new System.Windows.Forms.FolderBrowserDialog()) if (d.ShowDialog() == System.Windows.Forms.DialogResult.OK) F<TextBox>("Where").Text = Setup.Target(d.SelectedPath); };
    var tick = F<CheckBox>("Tick"); tick.Content = remove ? L("Elimina anche impostazioni e accessi", "Also delete settings and sign-ins") : L("Icona sul desktop", "Desktop icon"); tick.IsChecked = !remove;
    var go = F<Button>("Go"); go.Content = remove ? L("Disinstalla", "Uninstall") : L("Installa", "Install"); go.IsEnabled = remove; go.Click += delegate { Begin(); };
    if (Setup.Shots != null) Watch();
    if (!remove) Look();
  }
  /** Tests: on the second screen without focus, pictures of each page, presses the buttons by itself. */
  void Watch() {
    Window.WindowStartupLocation = WindowStartupLocation.Manual; Window.Left = -1500; Window.Top = 200; Window.ShowActivated = false;
    int n = 0, mid = 0; var t = new System.Windows.Threading.DispatcherTimer { Interval = TimeSpan.FromMilliseconds(400) };
    Action<string> shot = name => { var r = new RenderTargetBitmap(1200, 750, 144, 144, PixelFormats.Pbgra32); r.Render((Visual)Window.Content); var p = new PngBitmapEncoder(); p.Frames.Add(BitmapFrame.Create(r)); using (var f = File.Create(Path.Combine(Setup.Shots, "setup-" + (remove ? "remove-" : "") + name + ".png"))) p.Save(f); };
    t.Tick += delegate {
      if (n == 0 && F<Button>("Go").IsEnabled && F<Grid>("Choose").IsVisible) { n = 1; shot("1-start"); }
      else if (n == 1) { n = 2; Begin(); }
      else if (n == 2 && F<StackPanel>("Work").IsVisible && F<Border>("Bar").Width > 150 && mid++ == 0) shot("2-work");
      else if (F<Grid>("End").IsVisible) { shot("3-end"); t.Stop(); Window.Close(); }
    };
    t.Start();
  }
  void Do(Action a) { Window.Dispatcher.BeginInvoke(a); }
  void Look() {
    new Thread(() => {
      try { var r = Setup.Latest(); Do(() => { release = r; F<TextBlock>("Ver").Text = L("Ultima versione: ", "Newest version: ") + r.Version + "   ·   " + (r.Size / 1000000) + " MB"; F<Button>("Go").IsEnabled = true; }); }
      catch (Exception e) { Do(() => Failed(e, () => { Page("Choose"); F<TextBlock>("Ver").Text = L("Cerco l'ultima versione…", "Looking for the newest version…"); Look(); }, L("Non riesco a raggiungere GitHub. Controlla la connessione e riprova.", "GitHub cannot be reached. Check your connection and try again."))); }
    }) { IsBackground = true }.Start();
  }
  void Page(string name) { foreach (var p in new[] { "Choose", "Work", "End" }) F<FrameworkElement>(p).Visibility = p == name ? Visibility.Visible : Visibility.Collapsed; }
  void Report(string step, double part, string detail) {
    Do(() => { F<TextBlock>("Step").Text = step; F<TextBlock>("Pct").Text = remove ? "" : (int)(part * 100) + "%"; F<TextBlock>("Detail").Text = detail; F<Border>("Bar").Width = Math.Max(0, Math.Min(1, part)) * F<Border>("Track").ActualWidth; });
  }
  void Begin() {
    bool tick = F<CheckBox>("Tick").IsChecked == true; string where = F<TextBox>("Where").Text;
    try { if (!remove) dir = Setup.Target(where); } catch (Exception) { MessageBox.Show(L("La cartella non è valida.", "The folder is not valid."), Setup.App); return; }
    busy = true; Page("Work"); Report(remove ? L("Rimuovo il client", "Removing the client") : L("Preparo il download", "Preparing the download"), 0, dir);
    new Thread(() => {
      try {
        // The newest one of this moment, even if the window was open for a while.
        if (remove) Setup.Remove(dir, tick); else { release = Setup.Latest(); Setup.Desktop(tick); Setup.Install(release, dir, !Setup.Test, Report); }
        Do(Done);
      } catch (Exception e) { Do(() => Failed(e, () => { Page("Choose"); }, e is WebException ? L("Non riesco a raggiungere GitHub. Controlla la connessione e riprova.", "GitHub cannot be reached. Check your connection and try again.") : null)); }
    }) { IsBackground = true }.Start();
  }
  Action finish, second;
  void EndPage(string title, string text, string first, Action onFirst, string other, Action onOther) {
    busy = false; Page("End"); F<TextBlock>("EndTitle").Text = title; F<TextBlock>("EndText").Text = text;
    var a = F<Button>("Finish"); var b = F<Button>("Second"); a.Content = first; b.Content = other ?? ""; b.Visibility = other == null ? Visibility.Collapsed : Visibility.Visible;
    if (finish == null) { a.Click += delegate { finish(); }; b.Click += delegate { second(); }; }
    finish = onFirst; second = onOther; a.Focus();
  }
  void Done() {
    if (remove) { EndPage(L("Disinstallato", "Uninstalled"), L("CrackedClient-TheIsle è stato rimosso da questo PC.", "CrackedClient-TheIsle was removed from this PC."), L("Chiudi", "Close"), Window.Close, null, null); return; }
    F<TextBlock>("Ver").Text = L("Versione ", "Version ") + release.Version;
    EndPage(L("Tutto pronto", "All set"), L("Da ora il client si aggiorna da solo: controlla all'accensione del PC e ogni 5 minuti. Mentre giochi aspetta che tu esca dal server.", "From now on the client updates itself: it checks when the PC starts and every 5 minutes. While you play it waits until you leave the server."),
      L("Apri il client", "Open the client"), () => { if (!Setup.Test) Setup.Open(dir); Window.Close(); }, L("Chiudi", "Close"), Window.Close);
  }
  void Failed(Exception e, Action again, string text) { EndPage(L("Qualcosa non ha funzionato", "Something went wrong"), text ?? e.Message, L("Riprova", "Try again"), again, L("Chiudi", "Close"), Window.Close); }
}
