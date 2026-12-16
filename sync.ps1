# Syncs this folder with github.com/yaseruxui/Sabaraa
# If GitHub has new work, asks before bringing it down to the laptop.
$repo = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $repo
$state = Join-Path $repo '.git\sync-declined'

git fetch origin main -q 2>$null
if ($LASTEXITCODE -ne 0) { exit }   # offline

# Save local work as a commit first, so nothing is lost
if (git status --porcelain) {
    git add -A
    git commit -q -m "Auto sync from $env:COMPUTERNAME $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
}

$remote = (git rev-parse origin/main).Trim()
$behind = [int](git rev-list --count HEAD..origin/main)

if ($behind -gt 0) {
    # Already said no to this exact GitHub version: don't ask again
    if ((Test-Path $state) -and ((Get-Content $state -Raw).Trim() -eq $remote)) { exit }

    $last = (git log -1 --format='%cd' --date=format:'%Y-%m-%d %H:%M' origin/main).Trim()
    Add-Type -AssemblyName System.Windows.Forms
    $top = New-Object System.Windows.Forms.Form -Property @{ TopMost = $true }
    $msg = "كنت شغّال على GitHub (آخر تعديل: $last)`n`nفي $behind تحديث جديد على مشروع صبّارة.`n`nبدك تنزّلهم عاللاب هلأ؟"
    $ans = [System.Windows.Forms.MessageBox]::Show($top, $msg, 'صبّارة - مزامنة', 'YesNo', 'Question',
        'Button1', [System.Windows.Forms.MessageBoxOptions]::RtlReading -bor [System.Windows.Forms.MessageBoxOptions]::RightAlign)
    $top.Dispose()

    if ($ans -ne 'Yes') { Set-Content $state $remote; exit }

    git pull --rebase -q origin main 2>&1 | Out-Null
    if ($LASTEXITCODE -ne 0) {
        git rebase --abort 2>$null
        [System.Windows.Forms.MessageBox]::Show('في تعارض بين اللاب وGitHub بنفس الملف. ما غيّرت شي، لازم نحلّها بالإيد.', 'صبّارة - مزامنة') | Out-Null
        exit
    }
    Remove-Item $state -ErrorAction SilentlyContinue
}

git push -q origin main 2>&1 | Out-Null
