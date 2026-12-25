@echo off
title CONG THONG TIN - CONG AN XA DARKONG
cd /d "%~dp0"

if not exist "node_modules" (
  echo [1/3] Dang cai dat thu vien...
  call npm install
  if errorlevel 1 (
    echo Loi cai dat thu vien. Vui long kiem tra Node.js va mang Internet.
    pause
    exit /b 1
  )
)

if not exist ".next" (
  echo [2/3] Dang dong goi website...
  call npm run build
  if errorlevel 1 (
    echo Loi dong goi website.
    pause
    exit /b 1
  )
)

echo [3/3] Dang khoi dong server tai http://localhost:3000 ...
echo Giu nguyen cua so nay khi su dung website. Nhan Ctrl+C de dung.
start "" cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:3000"
call npm run start -- -p 3000
pause
