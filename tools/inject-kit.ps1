# Inserta (o actualiza) assets/template-kit.html en todas las plantillas, antes de </body>.
# Uso: powershell -File tools\inject-kit.ps1
$root = Split-Path $PSScriptRoot -Parent
$kit = Get-Content "$root\assets\template-kit.html" -Raw -Encoding utf8
Get-ChildItem "$root\templates\*\index.html" | ForEach-Object {
  $c = Get-Content $_.FullName -Raw -Encoding utf8
  $c = [regex]::Replace($c, '(?s)<!-- kit:start.*?<!-- kit:end -->\r?\n?', '')
  $c = $c.Replace('</body>', $kit.TrimEnd() + "`n</body>")
  [IO.File]::WriteAllText($_.FullName, $c, (New-Object Text.UTF8Encoding $false))
  Write-Output "ok  $($_.Directory.Name)"
}
