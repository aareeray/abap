@echo off
setlocal
title Northstar — SAP ABAP Learning Platform
cd /d "%~dp0"

echo =====================================================================
echo  Northstar — SAP ABAP Learning Platform (Offline Edition)
echo =====================================================================
echo  Starting local multi-threaded static server...
echo.

where python >nul 2>nul
if %ERRORLEVEL% equ 0 (
    start http://localhost:8000
    python server.py --port 8000
    goto end
)

where py >nul 2>nul
if %ERRORLEVEL% equ 0 (
    start http://localhost:8000
    py -3 server.py --port 8000
    goto end
)

echo [ERROR] Python was not found in your system PATH.
echo Please install Python 3.8+ to run the local server.
pause

:end
endlocal
