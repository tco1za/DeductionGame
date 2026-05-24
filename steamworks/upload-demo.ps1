param(
  [Parameter(Mandatory = $true)]
  [string]$AppId,

  [Parameter(Mandatory = $true)]
  [string]$DepotId,

  [string]$SteamUser = "",
  [string]$SteamworksSdkPath = "C:\steamworks_sdk_164",
  [string]$ContentRoot = "C:\Users\Teko\Desktop\MARS\Demo Distro",
  [string]$BuildOutput = "",
  [string]$Description = "",
  [string]$SetLiveBranch = "",
  [switch]$Preview,
  [switch]$Run
)

$ErrorActionPreference = "Stop"

function Assert-NumericId {
  param(
    [string]$Name,
    [string]$Value
  )

  if ([string]::IsNullOrWhiteSpace($Value) -or $Value -notmatch '^\d+$') {
    throw "$Name must be a numeric Steamworks ID."
  }
}

function Resolve-ContentBuilderRoot {
  param([string]$Root)

  if ([string]::IsNullOrWhiteSpace($Root)) {
    throw "Steamworks SDK path is empty."
  }

  $resolvedRoot = [System.IO.Path]::GetFullPath($Root)
  $candidates = @(
    (Join-Path $resolvedRoot "sdk\tools\ContentBuilder"),
    (Join-Path $resolvedRoot "tools\ContentBuilder"),
    $resolvedRoot
  )

  foreach ($candidate in $candidates) {
    $steamCmdPath = Join-Path $candidate "builder\steamcmd.exe"
    if (Test-Path -LiteralPath $steamCmdPath -PathType Leaf) {
      return $candidate
    }
  }

  throw "Could not find ContentBuilder under '$Root'. Expected builder\steamcmd.exe below the SDK tools folder."
}

function ConvertTo-VdfString {
  param([string]$Value)
  return '"' + ($Value.Replace('"', '\"')) + '"'
}

function New-VdfPair {
  param(
    [string]$Key,
    [string]$Value,
    [int]$Indent = 1
  )

  return ("`t" * $Indent) + (ConvertTo-VdfString $Key) + " " + (ConvertTo-VdfString $Value)
}

Assert-NumericId -Name "AppId" -Value $AppId
Assert-NumericId -Name "DepotId" -Value $DepotId

$contentRootPath = [System.IO.Path]::GetFullPath($ContentRoot)
if (-not (Test-Path -LiteralPath $contentRootPath -PathType Container)) {
  throw "ContentRoot does not exist: $contentRootPath"
}

$exeCount = @(Get-ChildItem -LiteralPath $contentRootPath -Filter "*.exe" -File).Count
if ($exeCount -lt 1) {
  throw "ContentRoot does not contain a Windows executable: $contentRootPath"
}

if ([string]::IsNullOrWhiteSpace($BuildOutput)) {
  $BuildOutput = Join-Path $PSScriptRoot "output"
}
$buildOutputPath = [System.IO.Path]::GetFullPath($BuildOutput)
$generatedPath = Join-Path $PSScriptRoot "generated"
New-Item -ItemType Directory -Force -Path $buildOutputPath | Out-Null
New-Item -ItemType Directory -Force -Path $generatedPath | Out-Null

if ([string]::IsNullOrWhiteSpace($Description)) {
  $Description = "All Possible Suspects Demo $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
}

if (-not [string]::IsNullOrWhiteSpace($SetLiveBranch)) {
  if ($SetLiveBranch -match '\s') {
    throw "SetLiveBranch must be a Steam beta branch name with no spaces."
  }
  if ($SetLiveBranch -ieq "default") {
    throw "SteamPipe cannot set the default branch live automatically. Upload without -SetLiveBranch, then set default live in Steamworks App Admin."
  }
}

$contentBuilderRoot = Resolve-ContentBuilderRoot -Root $SteamworksSdkPath
$steamCmd = Join-Path $contentBuilderRoot "builder\steamcmd.exe"
$appBuildFileName = "app_build_demo_$AppId.vdf"
$depotBuildFileName = "depot_build_demo_$DepotId.vdf"
$appBuildPath = Join-Path $generatedPath $appBuildFileName
$depotBuildPath = Join-Path $generatedPath $depotBuildFileName
$previewValue = if ($Preview) { "1" } else { "0" }

$appBuildLines = New-Object System.Collections.Generic.List[string]
$appBuildLines.Add('"AppBuild"')
$appBuildLines.Add('{')
$appBuildLines.Add((New-VdfPair "AppID" $AppId))
$appBuildLines.Add((New-VdfPair "Desc" $Description))
$appBuildLines.Add((New-VdfPair "Preview" $previewValue))
if (-not [string]::IsNullOrWhiteSpace($SetLiveBranch)) {
  $appBuildLines.Add((New-VdfPair "SetLive" $SetLiveBranch))
}
$appBuildLines.Add((New-VdfPair "ContentRoot" $contentRootPath))
$appBuildLines.Add((New-VdfPair "BuildOutput" $buildOutputPath))
$appBuildLines.Add((("`t" * 1) + (ConvertTo-VdfString "Depots")))
$appBuildLines.Add("`t{")
$appBuildLines.Add((New-VdfPair $DepotId $depotBuildFileName 2))
$appBuildLines.Add("`t}")
$appBuildLines.Add('}')

$depotBuildLines = @(
  '"DepotBuild"',
  '{',
  (New-VdfPair "DepotID" $DepotId),
  (("`t" * 1) + (ConvertTo-VdfString "FileMapping")),
  "`t{",
  (New-VdfPair "LocalPath" "*" 2),
  (New-VdfPair "DepotPath" "." 2),
  (New-VdfPair "Recursive" "1" 2),
  "`t}",
  '}'
)

Set-Content -LiteralPath $appBuildPath -Value $appBuildLines -Encoding ASCII
Set-Content -LiteralPath $depotBuildPath -Value $depotBuildLines -Encoding ASCII

Write-Host "Generated SteamPipe scripts:"
Write-Host "  $appBuildPath"
Write-Host "  $depotBuildPath"
Write-Host "Content root:"
Write-Host "  $contentRootPath"
Write-Host "SteamCMD:"
Write-Host "  $steamCmd"

if ($Preview) {
  Write-Host "Preview is enabled; SteamPipe will validate the build without uploading."
}

if (-not $Run) {
  Write-Host "Generation complete. Re-run with -Run to start SteamCMD."
  return
}

if ([string]::IsNullOrWhiteSpace($SteamUser)) {
  $SteamUser = Read-Host "Steam username"
}

if ([string]::IsNullOrWhiteSpace($SteamUser)) {
  throw "Steam username is required when using -Run."
}

Write-Host "Starting SteamCMD. Enter your Steam password and Steam Guard code if prompted."
& $steamCmd +login $SteamUser +run_app_build $appBuildPath +quit
if ($LASTEXITCODE -ne 0) {
  throw "SteamCMD failed with exit code $LASTEXITCODE."
}

Write-Host "SteamPipe command completed."
