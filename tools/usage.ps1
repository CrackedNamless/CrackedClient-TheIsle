param([int]$Seconds = 10)
$names = 'CrackedClient-TheIsle','TheIsleClient-Win64-Shipping','dwm','powershell'
$n = [Environment]::ProcessorCount
$a = @{}; Get-Process $names -ErrorAction SilentlyContinue | % { $a[$_.Id] = $_.TotalProcessorTime.TotalSeconds }
$g = (Get-Counter '\GPU Engine(*)\Utilization Percentage' -SampleInterval 1 -MaxSamples $Seconds -ErrorAction SilentlyContinue).CounterSamples | ? { $_.CookedValue -gt 0.05 }
$cmd = @{}; Get-CimInstance Win32_Process | % { $cmd[[int]$_.ProcessId] = $_.CommandLine }
Get-Process $names -ErrorAction SilentlyContinue | % {
  $id = $_.Id; if (!$a.ContainsKey($id)) { return }
  $c = "$($cmd[$id])"; $t = if ($c -match '--type=([\w-]+)') { $matches[1] } elseif ($c -match 'screenreader') { 'screenreader' } else { 'main' }
  if ($c -match 'renderer-client-id=(\d+)') { $t += $matches[1] }; if ($c -match 'utility-sub-type=(\S+)') { $t += ' ' + $matches[1] }
  $eng = $g | ? { $_.InstanceName -like "pid_${id}_*" } | group { ($_.InstanceName -split 'engtype_')[1] } | % { "$($_.Name)=" + [math]::Round(($_.Group | measure CookedValue -Sum).Sum / $Seconds, 1) }
  [pscustomobject]@{ Name = $_.Name.Substring(0, [math]::Min(16, $_.Name.Length)); Id = $id; Type = $t; CorePct = [math]::Round(($_.TotalProcessorTime.TotalSeconds - $a[$id]) / $Seconds * 100, 1); MB = [math]::Round($_.WorkingSet64 / 1MB); Prio = $_.PriorityClass; GPU = ($eng -join ' ') }
} | sort CorePct -desc | ft -auto | Out-String -Width 200
"cores $n"
