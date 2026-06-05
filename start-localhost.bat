@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Opening index.html directly instead.
  start "" "%~dp0index.html"
  exit /b
)
start "" http://localhost:4173/
node server.js
