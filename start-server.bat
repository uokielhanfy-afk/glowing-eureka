@echo off
title ProERP Server Manager

echo ==========================================================
echo                 ProERP Local Server Manager
echo ==========================================================
echo.

REM 1. Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [Error] Node.js is not installed on this machine.
    echo Please download and install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b
)

REM 2. Check if dependencies are installed in backend
if not exist "backend\node_modules\" (
    echo [System] Installing required dependencies for the backend...
    cd backend
    call npm install
    cd ..
    echo [System] Dependencies installed successfully.
    echo.
)

REM 3. Check for admin privileges to configure firewall
net session >nul 2>&1
if %errorlevel% equ 0 (
    echo [Firewall] Configuring firewall rule for port 5000...
    netsh advfirewall firewall show rule name="ProERP Local Server" >nul 2>&1
    if %errorlevel% neq 0 (
        netsh advfirewall firewall add rule name="ProERP Local Server" dir=in action=allow protocol=TCP localport=5000 >nul 2>&1
        echo [Firewall] Rule added successfully.
    ) else (
        echo [Firewall] Rule already exists.
    )
) else (
    echo [Note] To enable network sharing, please run this file as Administrator once.
)
echo.

REM 4. Open browser
echo Opening ProERP in your browser...
start http://localhost:5000

REM 5. Run the server
cd backend
node server.js
pause
