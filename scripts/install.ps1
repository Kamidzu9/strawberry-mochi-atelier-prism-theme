$ErrorActionPreference = "Stop"
$RepositoryRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$Target = if ($env:PRISM_ROOT) { $env:PRISM_ROOT } else { Join-Path $env:APPDATA "PrismLauncher" }

New-Item -ItemType Directory -Force -Path (Join-Path $Target "themes") | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $Target "iconthemes") | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $Target "catpacks") | Out-Null

Copy-Item -Recurse -Force (Join-Path $RepositoryRoot "themes\Strawberry-Mochi-Atelier") (Join-Path $Target "themes")
Copy-Item -Recurse -Force (Join-Path $RepositoryRoot "iconthemes\Strawberry-Mochi-Atelier") (Join-Path $Target "iconthemes")
Copy-Item -Recurse -Force (Join-Path $RepositoryRoot "catpacks\Strawberry-Mochi-Atelier") (Join-Path $Target "catpacks")

Write-Host "Installed Strawberry Mochi Atelier into $Target"
Write-Host "Select the theme, icon theme, and CatPack in Prism Launcher Settings > Appearance."
