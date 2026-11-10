@echo off
title EduClear AI Web Portal
echo ==========================================================
echo   Menjalankan EduClear AI (React + Tailwind + FastAPI)
echo ==========================================================
echo.

:: Deteksi python interpreter
where python >nul 2>nul
if %errorlevel% equ 0 (
    set "PY_CMD=python"
) else (
    set "PY_CMD=C:\Python314\python.exe"
)

:: Cek apakah server sudah aktif di port 8000
netstat -ano | findstr :8000 | findstr LISTENING >nul
if %errorlevel% equ 0 (
    echo [INFO] Server backend sudah aktif di port 8000.
    echo [INFO] Membuka browser ke http://127.0.0.1:8000 ...
    start "" http://127.0.0.1:8000
    goto end
)

echo [INFO] Membuka browser ke http://127.0.0.1:8000 ...
start "" http://127.0.0.1:8000

echo [INFO] Memulai server FastAPI di port 8000...
%PY_CMD% -m uvicorn web_app.app:app --host 127.0.0.1 --port 8000 --reload

:end
echo.
echo Selesai.
pause
