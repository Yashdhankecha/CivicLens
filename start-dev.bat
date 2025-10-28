@echo off
echo Starting InfraSight Development Environment...

echo Starting server...
cd server
start "Server" cmd /k "npm run dev"

echo Starting client...
cd ../client
start "Client" cmd /k "npm run dev"

echo Development servers started!
echo Client running on http://localhost:3000
echo Server running on http://localhost:5000
echo Close both terminal windows to stop the servers
pause