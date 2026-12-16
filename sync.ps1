# Syncs this folder with github.com/yaseruxui/Sabaraa
# Pulls remote changes first, then commits and pushes local ones.
$repo = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $repo
$log = Join-Path $env:LOCALAPPDATA 'sabaraa-sync.log'
function Write-Log($m) { "$(Get-Date -Format s) $m" | Out-File $log -Append -Encoding utf8 }

git fetch origin main -q 2>$null
if ($LASTEXITCODE -ne 0) { Write-Log 'offline, skipped'; exit }

$changes = git status --porcelain
if ($changes) {
    git add -A
    git commit -q -m "Auto sync from $env:COMPUTERNAME $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
}
git pull --rebase -q origin main 2>&1 | Out-Null
if ($LASTEXITCODE -ne 0) { git rebase --abort 2>$null; Write-Log 'conflict: pull failed, fix by hand'; exit }
git push -q origin main 2>&1 | Out-Null
Write-Log 'synced'
