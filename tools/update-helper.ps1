# Written and started by CrackedClient-TheIsle: waits until it is closed, swaps its files and starts it again.
param([switch]$Go)
$ErrorActionPreference = "Stop"
if (-not $Go) {
  # Starts itself once more, on its own: what the client starts directly is closed together with it.
  Start-Process -FilePath "$PSHOME\powershell.exe" -WindowStyle Hidden -WorkingDirectory $PSScriptRoot -ArgumentList "-NoProfile -NonInteractive -ExecutionPolicy Bypass -File `"$PSCommandPath`" -Go"
  exit
}
$dir = $PSScriptRoot
$job = Get-Content -Raw -Encoding UTF8 -LiteralPath "$dir\job.json" | ConvertFrom-Json
$log = "$dir\update.log"
$back = "$dir\previous"
function Say($t) { Add-Content -LiteralPath $log -Encoding UTF8 -Value ((Get-Date -Format "yyyy-MM-dd HH:mm:ss") + " " + $t) }
# Asked by name first: looking up the path of every program takes seconds.
function Mine { @(Get-Process -Name ([IO.Path]::GetFileNameWithoutExtension($job.exe)) -ErrorAction SilentlyContinue | Where-Object { $_.Path -eq $job.exe }) }
function CloseAll($seconds) {
  for ($i = 0; $i -lt $seconds * 5 -and (Mine).Count; $i++) { Start-Sleep -Milliseconds 200 }
  Mine | Stop-Process -Force -ErrorAction SilentlyContinue
  for ($i = 0; $i -lt 20 -and (Mine).Count; $i++) { Start-Sleep -Milliseconds 250 }
}
function Put($from) {
  & "$env:SystemRoot\System32\robocopy.exe" $from $job.home /E /IS /IT /R:20 /W:1 /NFL /NDL /NJH /NJS /NP | Out-Null
  return $LASTEXITCODE -lt 8
}
function Open { Start-Process -FilePath $job.exe -WorkingDirectory $job.home -ArgumentList $job.args }
$ok = $false
try {
  if (Test-Path -LiteralPath $back) { Remove-Item -LiteralPath $back -Recurse -Force }
  foreach ($f in Get-ChildItem -LiteralPath $job.stage -Recurse -File) {
    $rel = $f.FullName.Substring($job.stage.Length).TrimStart("\")
    $old = Join-Path $job.home $rel
    if (Test-Path -LiteralPath $old) {
      $to = Join-Path $back $rel
      New-Item -ItemType Directory -Force -Path (Split-Path $to) | Out-Null
      Copy-Item -LiteralPath $old -Destination $to
    }
  }
  # The client closes when it sees this file.
  Set-Content -LiteralPath "$dir\began" -Value "1"
  CloseAll 6
  Say "client closed"
  $ok = Put $job.stage
  Say "version $($job.version): files copied = $ok"
} catch { Set-Content -LiteralPath "$dir\began" -Value "1"; CloseAll 6; Say "version $($job.version): $($_.Exception.Message)" }
if (-not $ok -and (Test-Path -LiteralPath $back)) { [void](Put $back) }
Open
if ($ok) {
  for ($i = 0; $i -lt 90 -and -not (Test-Path -LiteralPath "$dir\works"); $i++) { Start-Sleep -Seconds 1 }
  if (Test-Path -LiteralPath "$dir\works") { Say "version $($job.version) works" }
  else {
    Say "version $($job.version) did not start, putting the previous one back"
    CloseAll 0
    [void](Put $back)
    Set-Content -LiteralPath "$dir\bad.json" -Encoding UTF8 -Value (@{ version = $job.version } | ConvertTo-Json)
    Open
  }
}
Remove-Item -LiteralPath $job.stage, $back -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -Path "$dir\*.zip" -Force -ErrorAction SilentlyContinue
