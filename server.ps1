# Servidor HTTP local ligero en PowerShell sin dependencias externas
param([int]$Port = 5000)

$Root = $PSScriptRoot
$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add("http://localhost:$Port/")
$Listener.Prefixes.Add("http://127.0.0.1:$Port/")

try {
    $Listener.Start()
} catch {
    Write-Host "No se pudo iniciar el listener en el puerto $Port. Abriendo index.html directamente..." -ForegroundColor Yellow
    Start-Process "$Root\index.html"
    exit
}

Write-Host "========================================================" -ForegroundColor Yellow
Write-Host "  🍗 SERVIDOR LOCAL LUCY CHICKEN BROASTER INICIADO" -ForegroundColor Green
Write-Host "========================================================" -ForegroundColor Yellow
Write-Host "URL: http://localhost:$Port/" -ForegroundColor Cyan
Write-Host "Presiona Ctrl+C en esta ventana para detener el servidor." -ForegroundColor Gray
Write-Host ""

# Abrir automáticamente en Brave o el navegador por defecto
$brave = "C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe"
if (Test-Path $brave) {
    Start-Process $brave "http://localhost:$Port/"
} else {
    Start-Process "http://localhost:$Port/"
}

$MimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".svg"  = "image/svg+xml"
    ".webp" = "image/webp"
    ".ico"  = "image/x-icon"
}

while ($Listener.IsListening) {
    try {
        $Context = $Listener.GetContext()
        $Request = $Context.Request
        $Response = $Context.Response

        $Path = $Request.Url.LocalPath
        if ($Path -eq "/" -or $Path -eq "") { $Path = "/index.html" }
        
        $FilePath = Join-Path $Root ($Path.TrimStart("/").Replace("/", "\"))

        if (Test-Path $FilePath -PathType Leaf) {
            $Ext = [System.IO.Path]::GetExtension($FilePath).ToLower()
            $ContentType = $MimeTypes[$Ext]
            if (-not $ContentType) { $ContentType = "application/octet-stream" }

            $Bytes = [System.IO.File]::ReadAllBytes($FilePath)
            $Response.ContentType = $ContentType
            $Response.ContentLength64 = $Bytes.Length
            $Response.AddHeader("Cache-Control", "no-cache")
            $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
        } else {
            $Response.StatusCode = 404
            $ErrorMsg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            $Response.OutputStream.Write($ErrorMsg, 0, $ErrorMsg.Length)
        }
        $Response.OutputStream.Close()
    } catch {
        # Conexión cerrada o cancelada
    }
}
