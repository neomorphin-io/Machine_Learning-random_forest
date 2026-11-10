@echo off
title EduClear AI React Dev Server
echo ==========================================================
echo   Menjalankan React + Tailwind Dev Server (Vite)
echo ==========================================================
echo.
echo Pastikan backend FastAPI juga berjalan di port 8000!
echo Membuka browser dev di http://localhost:5173 ...
echo.
cd frontend
call npm run dev -- --open
pause
