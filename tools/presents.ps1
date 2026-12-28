param([int]$Seconds = 10, [string]$Match = 'ldtest|prof16', [string]$Out = "tmp\etw")
# Window updates per second of the test overlay's graphics process (DXGI events).
$ids = @((Get-CimInstance Win32_Process | ? { $_.CommandLine -match 'gpu-process' -and $_.CommandLine -match $Match }).ProcessId); $f = Join-Path (Resolve-Path $Out) "p.etl"; Remove-Item $f -ErrorAction SilentlyContinue
logman start CrackedP -p "{CA11C036-0102-4A2D-A6AD-F03CFED5D3C9}" 0x2 5 -o $f -ets | Out-Null; Start-Sleep $Seconds; logman stop CrackedP -ets | Out-Null
$n = @(Get-WinEvent -Path $f -Oldest -ErrorAction SilentlyContinue | ? { $_.Id -eq 42 -and $ids -contains $_.ProcessId }).Count; "updates/s: {0:0.0}" -f ($n / $Seconds)
