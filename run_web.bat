@echo off
echo ==========================================================
echo  Menjalankan EduClear AI (React + Tailwind + FastAPI)
echo ==========================================================
echo.
echo Membuka portal web di: http://127.0.0.1:8000
echo Tekan Ctrl+C untuk mematikan server.
echo.
"C:\Python314\python.exe" -m uvicorn web_app.app:app --host 127.0.0.1 --port 8000
pause
