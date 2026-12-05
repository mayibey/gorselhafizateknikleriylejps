# Kanıt için: Windows OCR ile her PNG'de kelime + konum (kutu) çıkarır → ocrkutu/<klasör>/<ad>.json
# Her satır: {t: satır yazısı, w: [[kelime, x, y, gen, yuk], ...]}
param([string]$Kok = "D:\Mevzu\JSPS\uygulama\scratchpad\gorsel-denetim")
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType = WindowsRuntime]
$null = [Windows.Graphics.Imaging.BitmapDecoder, Windows.Foundation, ContentType = WindowsRuntime]
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function Bekle($op, [type]$t) { $task = $asTask.MakeGenericMethod($t).Invoke($null, @($op)); $task.Wait(-1) | Out-Null; $task.Result }
$null = [Windows.Globalization.Language, Windows.Foundation, ContentType = WindowsRuntime]
$motor = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage([Windows.Globalization.Language]::new("tr"))
if (-not $motor) { throw "motor yok" }
$n = 0
Get-ChildItem "$Kok\png" -Directory | ForEach-Object {
  $klasor = $_.Name
  New-Item -ItemType Directory -Force "$Kok\ocrkutu\$klasor" | Out-Null
  Get-ChildItem $_.FullName -Filter *.png | ForEach-Object {
    $hedef = "$Kok\ocrkutu\$klasor\$($_.BaseName).json"
    if (Test-Path $hedef) { return }
    $dosya = Bekle ([Windows.Storage.StorageFile]::GetFileFromPathAsync($_.FullName)) ([Windows.Storage.StorageFile])
    $akis = Bekle ($dosya.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
    $cozucu = Bekle ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($akis)) ([Windows.Graphics.Imaging.BitmapDecoder])
    $bmp = Bekle ($cozucu.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
    $sonuc = Bekle ($motor.RecognizeAsync($bmp)) ([Windows.Media.Ocr.OcrResult])
    $satirlar = @($sonuc.Lines | ForEach-Object {
      @{ t = $_.Text; w = @($_.Words | ForEach-Object { ,@($_.Text, [int]$_.BoundingRect.X, [int]$_.BoundingRect.Y, [int]$_.BoundingRect.Width, [int]$_.BoundingRect.Height) }) }
    })
    ConvertTo-Json -InputObject $satirlar -Depth 5 -Compress | Out-File -Encoding utf8 $hedef
    $akis.Dispose(); $n++
  }
}
"bitti $n"
