param([int]$Seconds = 20)
# How often The Dino Den's live connection delivers something: Windows' own byte counter for the client's connections (no content is read).
Add-Type @'
using System;using System.Runtime.InteropServices;
public class Es{
[StructLayout(LayoutKind.Sequential)]public struct Row{public uint state,la,lp,ra,rp;}
[DllImport("iphlpapi.dll")]public static extern uint SetPerTcpConnectionEStats(ref Row r,int t,byte[] rw,uint v,uint s,uint o);
[DllImport("iphlpapi.dll")]public static extern uint GetPerTcpConnectionEStats(ref Row r,int t,byte[] rw,uint a,uint b,byte[] ros,uint c,uint d,byte[] rod,uint e,uint f);
}
'@
$net = { param($p) [uint32]((($p -band 255) -shl 8) -bor ($p -shr 8)) }
$main = (Get-CimInstance Win32_Process -Filter "name='CrackedClient-TheIsle.exe'" | ? { $_.CommandLine -notmatch '--type=' }).ProcessId
$cs = Get-NetTCPConnection -State Established -OwningProcess $main | ? { $_.RemotePort -eq 443 -and $_.LocalAddress -notmatch ':' } | % { $r = New-Object Es+Row; $r.state = 5; $r.la = [BitConverter]::ToUInt32([Net.IPAddress]::Parse($_.LocalAddress).GetAddressBytes(), 0); $r.ra = [BitConverter]::ToUInt32([Net.IPAddress]::Parse($_.RemoteAddress).GetAddressBytes(), 0); $r.lp = & $net $_.LocalPort; $r.rp = & $net $_.RemotePort; $e = [Es]::SetPerTcpConnectionEStats([ref]$r, 1, [byte[]](,1), 0, 1, 0); [pscustomobject]@{ port = $_.LocalPort; r = $r; set = $e; last = $null; ev = [Collections.ArrayList]@() } }
$sw = [Diagnostics.Stopwatch]::StartNew(); $rod = New-Object byte[] 96
while ($sw.Elapsed.TotalSeconds -lt $Seconds) { foreach ($q in $cs) { $row = $q.r; $q.set = [Es]::GetPerTcpConnectionEStats([ref]$row, 1, $null, 0, 0, $null, 0, 0, $rod, 0, 96); $b = [BitConverter]::ToUInt64($rod, 16); if ($q.last -ne $null -and $b -ne $q.last) { [void]$q.ev.Add(("{0:0}:{1}" -f $sw.Elapsed.TotalMilliseconds, ($b - $q.last))) }; $q.last = $b }; [Threading.Thread]::Sleep(5) }
foreach ($q in $cs) { "port $($q.port) result $($q.set): $($q.ev.Count) arrivals in $Seconds s"; ($q.ev | select -First 80) -join ' ' }
