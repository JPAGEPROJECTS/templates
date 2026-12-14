# Build step for the showcase.
#  1. Injects assets/template-kit.html into every template (before </body>).
#  2. Builds an inline SVG sprite with only the icons each page uses (<use href="#i-name">),
#     taken from assets/icons/<name>.svg (Lucide, ISC license).
# Usage: powershell -ExecutionPolicy Bypass -File tools\build.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$utf8 = New-Object Text.UTF8Encoding $false
$kit = [IO.File]::ReadAllText("$root\assets\template-kit.html", $utf8).TrimEnd()

function Get-Sprite([string]$text) {
  $names = [regex]::Matches($text, '#i-([a-z0-9-]+)') | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique
  $symbols = foreach ($n in $names) {
    $file = "$root\assets\icons\$n.svg"
    if (-not (Test-Path $file)) { throw "Icon not found: $n" }
    $svg = [IO.File]::ReadAllText($file, $utf8)
    $inner = [regex]::Match($svg, '(?s)<svg[^>]*>(.*)</svg>').Groups[1].Value
    $inner = ($inner -replace '\s*\r?\n\s*', '').Trim()
    "<symbol id=`"i-$n`" viewBox=`"0 0 24 24`">$inner</symbol>"
  }
  "<!-- icons:start --><svg width=`"0`" height=`"0`" style=`"position:absolute`" aria-hidden=`"true`">" + ($symbols -join '') + "</svg><!-- icons:end -->"
}

function Set-Sprite([string]$html, [string]$extra = '') {
  $html = [regex]::Replace($html, '(?s)<!-- icons:start -->.*?<!-- icons:end -->\r?\n?', '')
  $sprite = Get-Sprite ($html + $extra)
  $i = $html.IndexOf('<body')
  $j = $html.IndexOf('>', $i) + 1
  return $html.Substring(0, $j) + "`n" + $sprite + $html.Substring($j)
}

Get-ChildItem "$root\templates\*\index.html" | ForEach-Object {
  $c = [IO.File]::ReadAllText($_.FullName, $utf8)
  $c = [regex]::Replace($c, '(?s)<!-- kit:start.*?<!-- kit:end -->\r?\n?', '')
  $c = $c.Replace('</body>', $kit + "`n</body>")
  $c = Set-Sprite $c
  [IO.File]::WriteAllText($_.FullName, $c, $utf8)
  Write-Output "ok  templates/$($_.Directory.Name)"
}

$index = "$root\index.html"
$js = [IO.File]::ReadAllText("$root\assets\js\gallery.js", $utf8)
[IO.File]::WriteAllText($index, (Set-Sprite ([IO.File]::ReadAllText($index, $utf8)) $js), $utf8)
Write-Output "ok  index.html"
