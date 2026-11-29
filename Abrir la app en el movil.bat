@echo off
chcp 65001 >nul
cd /d "%~dp0"
title App de repaso (movil)
echo.
echo   Encendiendo la app para el movil...
echo   En el movil (misma wifi) abre la direccion de la linea "Network" que aparece abajo.
echo   Deja esta ventana abierta mientras estudias.
echo.
call npx vite --host --port 5174 --strictPort
pause >nul
