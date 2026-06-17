@echo off
echo Starting ShopEZ Backend...
start "ShopEZ Backend" cmd /k "cd /d D:\Internship-1\backend && set PATH=%PATH%;C:\Progra~1\nodejs && node server.js"

timeout /t 3 /nobreak >nul

echo Starting ShopEZ Frontend...
start "ShopEZ Frontend" cmd /k "cd /d D:\Internship-1\frontend && set PATH=%PATH%;C:\Progra~1\nodejs && npm start"

echo.
echo Both servers are starting...
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
pause
