import os
import sys
import webbrowser
import time

def main():
    print("=" * 60)
    print("  EduClear AI Portal (FastAPI Backend + React Frontend)")
    print("=" * 60)
    print("\nMembuka browser ke: http://127.0.0.1:8000 ...\n")
    
    # Otomatis buka browser setelah 1 detik
    try:
        webbrowser.open("http://127.0.0.1:8000")
    except Exception as e:
        print(f"Browser open note: {e}")

    import uvicorn
    uvicorn.run("web_app.app:app", host="127.0.0.1", port=8000, reload=True)

if __name__ == "__main__":
    main()

