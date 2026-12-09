@echo off
title LUCY Chicken Broaster - Servidor Local
chcp 65001 > nul
cls

echo ========================================================
echo    🍗 LUCY CHICKEN BROASTER — SERVIDOR LOCAL
echo ========================================================
echo.
echo Iniciando servidor en http://localhost:5000/ ...
echo.

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"

pause
