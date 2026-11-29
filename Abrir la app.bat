@echo off
chcp 65001 >nul
cd /d "%~dp0"
title App de repaso de oposiciones
rem Si la app ya esta encendida, solo se abre el navegador.
curl -s -o nul http://localhost:5173/ && (start "" http://localhost:5173/ & exit /b 0)
echo.
echo   Encendiendo la app de repaso...
echo   Se abrira sola en el navegador en unos segundos.
echo.
echo   IMPORTANTE: deja esta ventana abierta mientras estudias.
echo   Cuando termines, cierrala para apagar la app.
echo.
start "" /b cmd /c call "%~dp0herramientas\abrir_navegador.cmd" http://localhost:5173/
call npx vite --port 5173 --strictPort
echo.
echo   La app se ha detenido. Pulsa una tecla para cerrar.
pause >nul
