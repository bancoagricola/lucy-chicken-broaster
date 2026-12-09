@echo off
title LUCY Chicken Broaster - Menu Movil
chcp 65001 > nul
cls

echo ========================================================
echo    🍗 LUCY CHICKEN BROASTER — MENÚ DIGITAL MÓVIL
echo ========================================================
echo.
echo Iniciando en el navegador Brave...
echo.

set "HTML_PATH=%~dp0index.html"
set "BRAVE_PATH=C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe"

if exist "%BRAVE_PATH%" (
    echo Abriendo en Brave...
    start "" "%BRAVE_PATH%" "%HTML_PATH%"
) else (
    echo Brave no encontrado en la ruta por defecto.
    echo Abriendo en tu navegador predeterminado...
    start "" "%HTML_PATH%"
)

echo.
echo ¡Listo! Ya puedes ver y pedir desde el menú digital.
timeout /t 3 > nul
exit
