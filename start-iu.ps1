$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
if (-not $env:DATA_DIR) { $env:DATA_DIR = Join-Path $env:LOCALAPPDATA 'IEEE-CS-IU' }
if (-not (Test-Path (Join-Path $env:DATA_DIR 'chapter.sqlite'))) {
 $env:OWNER_EMAIL = Read-Host 'Owner email'
}
if (-not (Test-Path 'standalone/node_modules/web-push')) {
 npm ci --prefix standalone --ignore-scripts --no-audit --no-fund
 if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed' }
}
node build-hq.mjs
if ($LASTEXITCODE -ne 0) { throw 'Build failed' }
Write-Host "Private first-run activation file: $env:DATA_DIR\owner-link.txt"
node standalone/server.mjs
