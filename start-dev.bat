@echo off
echo Starting PYQ Portal Development Environment...
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm install && npm run dev"

echo Waiting for backend to start...
timeout /t 5 /nobreak >nul

echo Starting Frontend Development Server...
start "Frontend Server" cmd /k "cd frontend && npm install && npm start"

echo.
echo Development servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to close this window...
pause >nul
