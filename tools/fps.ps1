param([int]$Seconds = 10, [string]$Out = "tmp\etw")
# Real frames per second of the game: counts the frames Windows sees it present (DXGI events). Needs administrator rights.
$g = (Get-Process TheIsleClient-Win64-Shipping -ErrorAction Stop).Id; $etl = Join-Path (Resolve-Path $Out) "f.etl"; Remove-Item "$etl*" -ErrorAction SilentlyContinue
logman start CrackedFps -p "{CA11C036-0102-4A2D-A6AD-F03CFED5D3C9}" 0x2 5 -o $etl -ets | Out-Null; if ($LASTEXITCODE) { "logman failed $LASTEXITCODE"; exit 1 }
Start-Sleep $Seconds; logman stop CrackedFps -ets | Out-Null
$ev = Get-WinEvent -Path $etl -Oldest -ErrorAction SilentlyContinue
"events: $($ev.Count)"; $ev | group ProcessId, Id | sort Count -desc | select -First 12 Count, Name | ft -auto
$t = $ev | ? { $_.ProcessId -eq $g -and $_.Id -eq 42 } | % { $_.TimeCreated }
if ($t.Count -gt 10) { $d = for ($i = 1; $i -lt $t.Count; $i++) { ($t[$i] - $t[$i-1]).TotalMilliseconds }; $s = $d | sort; "FPS {0:0.0} | median {1:0.00} ms | slowest 1% {2:0.00} ms | worst {3:0.0} ms" -f (($t.Count - 1) / ($t[-1] - $t[0]).TotalSeconds), $s[[int]($s.Count/2)], $s[[int]($s.Count*0.99)], $s[-1] }
