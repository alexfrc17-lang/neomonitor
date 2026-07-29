@echo off
title NeoMonitor Público 2.0
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
 echo ERROR: Node.js no esta instalado.
 echo Instale Node.js LTS desde nodejs.org
 pause
 exit /b 1
)

echo Verificando componentes...
call npm install
if errorlevel 1 (
 echo.
 echo ERROR: No se pudieron instalar los componentes.
 echo Revise la conexion a internet e intente nuevamente.
 pause
 exit /b 1
)

start "" http://localhost:3000
node server.js
pause
