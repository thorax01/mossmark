# Ritar valda sidor i en PDF som PNG med Windows inbyggda PDF-motor (för att kontrollera Word-dokumentet).
# Exempel: .\scripts\karta\pdfsidor.ps1 -Pdf D:\kontroll.pdf -Mapp D:\sidor -Sidor 1,3,5
param([string]$Pdf, [string]$Mapp, [int[]]$Sidor)
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$metoder = [System.WindowsRuntimeSystemExtensions].GetMethods()
$asTaskOp = ($metoder | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
$asTaskAct = ($metoder | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction' })[0]
function Vanta-Op($op, $typ) { $t = $asTaskOp.MakeGenericMethod($typ).Invoke($null, @($op)); $t.Wait() | Out-Null; $t.Result }
function Vanta-Akt($op) { $t = $asTaskAct.Invoke($null, @($op)); $t.Wait() | Out-Null }
[Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime] | Out-Null
[Windows.Storage.StorageFolder, Windows.Storage, ContentType = WindowsRuntime] | Out-Null
[Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime] | Out-Null
[Windows.Storage.Streams.IRandomAccessStream, Windows.Storage.Streams, ContentType = WindowsRuntime] | Out-Null
$fil = Vanta-Op ([Windows.Storage.StorageFile]::GetFileFromPathAsync($Pdf)) ([Windows.Storage.StorageFile])
$dok = Vanta-Op ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($fil)) ([Windows.Data.Pdf.PdfDocument])
$mappObj = Vanta-Op ([Windows.Storage.StorageFolder]::GetFolderFromPathAsync($Mapp)) ([Windows.Storage.StorageFolder])
foreach ($i in $Sidor) {
  $sida = $dok.GetPage($i - 1)
  $ut = Vanta-Op ($mappObj.CreateFileAsync("sida$i.png", [Windows.Storage.CreationCollisionOption]::ReplaceExisting)) ([Windows.Storage.StorageFile])
  $strom = Vanta-Op ($ut.OpenAsync([Windows.Storage.FileAccessMode]::ReadWrite)) ([Windows.Storage.Streams.IRandomAccessStream])
  Vanta-Akt ($sida.RenderToStreamAsync($strom))
  $strom.Dispose(); $sida.Dispose()
}
"sidor: " + $dok.PageCount
