@echo off
set NODEPATH=C:\Progra~1\nodejs
set PATH=%PATH%;%NODEPATH%

echo ================================================
echo          ShopEZ - Starting Application
echo ================================================
echo.

echo [Step 1] Starting Backend on port 5000...
start "ShopEZ-Backend" cmd /k "set PATH=%PATH%;C:\Progra~1\nodejs && cd /d D:\Internship-1\backend && node server.js"

echo Waiting for backend to start...
timeout /t 5 /nobreak >nul

echo [Step 2] Starting Frontend on port 3000...
start "ShopEZ-Frontend" cmd /k "set PATH=%PATH%;C:\Progra~1\nodejs && cd /d D:\Internship-1\frontend && npm start"

echo.
echo ================================================
echo  Backend  : http://localhost:5000/api
echo  Frontend : http://localhost:3000
echo ------------------------------------------------
echo  ADMIN    : admin@shopez.com / admin123
echo  USER     : john@shopez.com  / user123
echo ================================================
echo.
echo Two windows opened. Wait ~30 seconds for React to compile.
pause
