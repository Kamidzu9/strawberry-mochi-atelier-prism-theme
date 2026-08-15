$ErrorActionPreference = "Stop"
$RepositoryRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$Target = if ($env:PRISM_ROOT) { $env:PRISM_ROOT } else { Join-Path $env:APPDATA "PrismLauncher" }
$BackupRoot = Join-Path $Target ("backups\strawberry-mochi-v2-legacy-" + (Get-Date -Format "yyyyMMdd-HHmmss") + "-$PID")
$ArchivedLegacy = $false

function Archive-LegacyAsset {
    param([string]$SourcePath)
    if (-not (Test-Path -LiteralPath $SourcePath)) { return }

    $script:ArchivedLegacy = $true
    $relativePath = $SourcePath.Substring($Target.Length).TrimStart([char[]]"\/")
    $backupPath = Join-Path $BackupRoot $relativePath
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $backupPath) | Out-Null
    Move-Item -LiteralPath $SourcePath -Destination $backupPath
    Write-Host "Archived legacy asset: $relativePath"
}

Archive-LegacyAsset (Join-Path $Target "themes\Strawberry-Mochi")
Archive-LegacyAsset (Join-Path $Target "iconthemes\Strawberry-Mochi")
Archive-LegacyAsset (Join-Path $Target "catpacks\Strawberry-Mochi")
Archive-LegacyAsset (Join-Path $Target "catpacks\Strawberry-Mochi-Atelier\drafts")

$LegacyAssets = @(
    "catpacks\Strawberry-Mochi-Atelier\mochi_atelier_spring.png",
    "catpacks\Strawberry-Mochi-Atelier\mochi_atelier_spring.png.license",
    "catpacks\Strawberry-Mochi-Atelier\mochi_atelier_summer.png",
    "catpacks\Strawberry-Mochi-Atelier\mochi_atelier_summer.png.license",
    "catpacks\Strawberry-Mochi-Atelier\mochi_atelier_autumn.png",
    "catpacks\Strawberry-Mochi-Atelier\mochi_atelier_autumn.png.license",
    "catpacks\Strawberry-Mochi-Atelier\mochi_atelier_halloween.png",
    "catpacks\Strawberry-Mochi-Atelier\mochi_atelier_halloween.png.license",
    "catpacks\Strawberry-Mochi-Atelier\mochi_atelier_winter.png",
    "catpacks\Strawberry-Mochi-Atelier\mochi_atelier_winter.png.license",
    "catpacks\Strawberry-Mochi-Atelier\preview.png",
    "catpacks\Strawberry-Mochi-Atelier\preview.png.license",
    "themes\Strawberry-Mochi-Atelier\preview.png",
    "themes\Strawberry-Mochi-Atelier\preview.png.license",
    "themes\Strawberry-Mochi-Atelier\resources\atelier-stardust.svg",
    "iconthemes\Strawberry-Mochi-Atelier\preview.png",
    "iconthemes\Strawberry-Mochi-Atelier\preview.png.license",
    "iconthemes\Strawberry-Mochi-Atelier\scalable\customcommadns.svg",
    "iconthemes\Strawberry-Mochi-Atelier\scalable\customcommadns.svg.license"
)

foreach ($LegacyAsset in $LegacyAssets) {
    Archive-LegacyAsset (Join-Path $Target $LegacyAsset)
}

New-Item -ItemType Directory -Force -Path (Join-Path $Target "themes") | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $Target "iconthemes") | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $Target "catpacks") | Out-Null

Copy-Item -Recurse -Force (Join-Path $RepositoryRoot "themes\Strawberry-Mochi-Atelier") (Join-Path $Target "themes")
Copy-Item -Recurse -Force (Join-Path $RepositoryRoot "iconthemes\Strawberry-Mochi-Atelier") (Join-Path $Target "iconthemes")
Copy-Item -Recurse -Force (Join-Path $RepositoryRoot "catpacks\Strawberry-Mochi-Atelier") (Join-Path $Target "catpacks")

Write-Host "Installed Strawberry Mochi Atelier into $Target"
if ($ArchivedLegacy) {
    Write-Host "Archived v1 legacy assets in $BackupRoot"
}
Write-Host "Select the theme, icon theme, and CatPack in Prism Launcher Settings > Appearance."
