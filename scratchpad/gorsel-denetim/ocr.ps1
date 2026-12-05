# Windows yerleşik Türkçe OCR ile her PNG'nin yazısını çıkarır → ocr/<klasör>/<ad>.txt
param([string]$Kok = "D:\Mevzu\JSPS\uygulama\scratchpad\gorsel-denetim")
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType = WindowsRuntime]
$null = [Windows.Graphics.Imaging.BitmapDecoder, Windows.Foundation, ContentType = WindowsRuntime]
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function Bekle($op, [type]$t) { $task = $asTask.MakeGenericMethod($t).Invoke($null, @($op)); $task.Wait(-1) | Out-Null; $task.Result }
$null = [Windows.Globalization.Language, Windows.Foundation, ContentType = WindowsRuntime]
$dil = [Windows.Globalization.Language]::new("tr")
$motor = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage($dil); if (-not $motor) { $motor = [Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages() }; if (-not $motor) { throw "motor yok" }
$n = 0
Get-ChildItem "$Kok\png" -Directory | ForEach-Object {
  $klasor = $_.Name
  New-Item -ItemType Directory -Force "$Kok\ocr\$klasor" | Out-Null
  Get-ChildItem $_.FullName -Filter *.png | ForEach-Object {
    $hedef = "$Kok\ocr\$klasor\$($_.BaseName).txt"
    if (Test-Path $hedef) { return }
    $dosya = Bekle ([Windows.Storage.StorageFile]::GetFileFromPathAsync($_.FullName)) ([Windows.Storage.StorageFile])
    $akis = Bekle ($dosya.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
    $cozucu = Bekle ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($akis)) ([Windows.Graphics.Imaging.BitmapDecoder])
    $bmp = Bekle ($cozucu.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
    $sonuc = Bekle ($motor.RecognizeAsync($bmp)) ([Windows.Media.Ocr.OcrResult])
    ($sonuc.Lines | ForEach-Object { $_.Text }) -join "`n" | Out-File -Encoding utf8 $hedef
    $akis.Dispose(); $n++
  }
}
"bitti $n"
