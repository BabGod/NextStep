param([switch]$Inspect)
$ErrorActionPreference = 'Stop'
$appRoot = [IO.Path]::GetFullPath($PSScriptRoot)
$projectRoot = [IO.Path]::GetFullPath((Join-Path $appRoot '..\..'))
if (-not $projectRoot.StartsWith('G:\AI\', [StringComparison]::OrdinalIgnoreCase)) {
  throw 'This demo is configured for the G: AI drive. Open the launcher from its AI-drive folder.'
}
$runtimeRoot = 'G:\AI\AppData\NextStep-DYS-Demo'
$profilePath = Join-Path $runtimeRoot 'profile'
$cachePath = Join-Path $runtimeRoot 'cache'
$tempPath = Join-Path $runtimeRoot 'temp'
$downloadPath = Join-Path $projectRoot 'outputs\demo-downloads'
$entryPath = Join-Path $appRoot 'index.html'
$browserPath = @(
  'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
  'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
  'C:\Program Files\Google\Chrome\Application\chrome.exe'
) | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
if (-not $browserPath) { throw 'Microsoft Edge or Google Chrome is needed. No app installation is required.' }
if (-not (Test-Path -LiteralPath $entryPath)) { throw 'The demo files are missing beside this launcher.' }
$config = [ordered]@{ project=$projectRoot; entry=$entryPath; browser=$browserPath; profile=$profilePath; cache=$cachePath; temp=$tempPath; downloads=$downloadPath }
if ($Inspect) { $config | ConvertTo-Json; exit 0 }
foreach ($directory in @($profilePath,$cachePath,$tempPath,$downloadPath,(Join-Path $profilePath 'Default'))) { New-Item -ItemType Directory -Path $directory -Force | Out-Null }
$preferencePath = Join-Path $profilePath 'Default\Preferences'
if (-not (Test-Path -LiteralPath $preferencePath)) {
  @{ download=@{ default_directory=$downloadPath; prompt_for_download=$false }; browser=@{ check_default_browser=$false } } | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $preferencePath -Encoding UTF8
}
$env:TEMP=$tempPath
$env:TMP=$tempPath

# Keep the file origin and existing profile. A bounded loopback helper retrieves only public news.
$newsRoot = Join-Path $runtimeRoot 'news'
New-Item -ItemType Directory -Path $newsRoot -Force | Out-Null
$newsNode = 'G:\AI\Cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe'
$newsScript = Join-Path $appRoot 'news-service.cjs'
$newsReady = $false
try {
  $newsHealth = Invoke-RestMethod -Uri 'http://127.0.0.1:18767/health' -TimeoutSec 2
  $newsReady = $newsHealth.service -eq 'nextstep-news' -and $newsHealth.version -eq 1
} catch { }
if (-not $newsReady -and (Test-Path -LiteralPath $newsNode) -and (Test-Path -LiteralPath $newsScript)) {
  try {
    Start-Process -FilePath $newsNode -ArgumentList @('"' + $newsScript + '"') -WorkingDirectory $appRoot -WindowStyle Hidden -RedirectStandardOutput (Join-Path $newsRoot 'service-output.log') -RedirectStandardError (Join-Path $newsRoot 'service-error.log') | Out-Null
  } catch {
    ('Public news helper could not start: ' + $_.Exception.Message) | Set-Content -LiteralPath (Join-Path $newsRoot 'launcher-error.log') -Encoding UTF8
  }
}

$url=([Uri]$entryPath).AbsoluteUri
$launchArgs=@(
  ('--user-data-dir="' + $profilePath + '"'),
  ('--disk-cache-dir="' + $cachePath + '"'),
  '--no-first-run','--no-default-browser-check','--disable-background-networking',
  ('--app="' + $url + '"'), '--window-size=1360,960'
)
$process=Start-Process -FilePath $browserPath -ArgumentList $launchArgs -PassThru
$config.processId=$process.Id
$config.launchedUtc=[DateTime]::UtcNow.ToString('o')
$config | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $runtimeRoot 'last-launch.json') -Encoding UTF8


