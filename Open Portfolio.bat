@echo off
cd /d "%~dp0"
echo Starting AI Portfolio... please wait
echo.
start /b npm run dev -- --port 3456
echo Waiting for server to start...
timeout /t 10 /nobreak >nul
echo Opening in browser...
start http://localhost:3456
echo.
echo Server is running. Keep this window open.
echo Close this window to stop the server.
pause >nul
