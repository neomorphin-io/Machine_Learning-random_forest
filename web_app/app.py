import os
import json
import joblib
import pandas as pd
from typing import List, Dict, Any, Optional
from fastapi import FastAPI, HTTPException, Query
from fastapi.responses import HTMLResponse, FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="EduClear AI - University Academic Clearance Portal")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(BASE_DIR)
MODEL_PATH = os.path.join(BASE_DIR, "model_pipeline.joblib")
META_PATH = os.path.join(BASE_DIR, "meta.json")
CSV_PATH = os.path.join(PROJECT_ROOT, "University Academic Clearances & Pending Courses", "global_student_academic_status.csv")

REACT_DIST_DIR = os.path.join(PROJECT_ROOT, "frontend", "dist")
REACT_INDEX_PATH = os.path.join(REACT_DIST_DIR, "index.html")

if os.path.exists(REACT_DIST_DIR) and os.path.exists(os.path.join(REACT_DIST_DIR, "assets")):
    app.mount("/assets", StaticFiles(directory=os.path.join(REACT_DIST_DIR, "assets")), name="assets")

pipeline = None
metadata = {}
df_students = None

if os.path.exists(MODEL_PATH):
    pipeline = joblib.load(MODEL_PATH)

if os.path.exists(META_PATH):
    with open(META_PATH, "r", encoding="utf-8") as f:
        metadata = json.load(f)

if os.path.exists(CSV_PATH):
    try:
        df_students = pd.read_csv(CSV_PATH)
        df_students['Pending Courses Name'] = df_students['Pending Courses Name'].fillna('-')
    except Exception as e:
        print(f"Error loading students CSV: {e}")

class StudentInput(BaseModel):
    Department: str
    University: str
    Degree_Level: str
    Country: str
    City: str
    Semester: str
    Section: str
    No_of_Pending_Courses: int

def generate_insights(prediction: str, pending_count: int, probas: Dict[str, float]) -> Dict[str, Any]:
    if prediction == "All Clear":
        return {
            "status": "All Clear",
            "risk_level": "Safe (Low Risk)",
            "risk_color": "green",
            "badge_icon": "check-circle",
            "title": "Academic Clearance Approved",
            "summary": "Mahasiswa dalam status akademik prima dan tidak memiliki tanggungan mata kuliah.",
            "recommendation": "Dapat langsung diproses untuk pendaftaran semester baru, pengajuan yudisium, atau penerbitan sertifikat kelulusan."
        }
    elif prediction == "Fail":
        return {
            "status": "Fail",
            "risk_level": "High Academic Risk",
            "risk_color": "red",
            "badge_icon": "alert-circle",
            "title": "Gagal Ujian / Mata Kuliah Mengulang",
            "summary": f"Mahasiswa terdeteksi gagal pada {pending_count} mata kuliah dan harus menempuh remedial/mengulang.",
            "recommendation": "Rekomendasikan sesi bimbingan akademik intensif, evaluasi beban SKS, dan rencana pengulangan mata kuliah."
        }
    elif prediction == "Dropped":
        return {
            "status": "Dropped",
            "risk_level": "Critical Risk",
            "risk_color": "amber",
            "badge_icon": "alert-triangle",
            "title": "Mata Kuliah Gugur / Dikeluarkan",
            "summary": f"Mahasiswa mengalami drop pada {pending_count} mata kuliah akibat tingkat kehadiran rendah atau sanksi akademik.",
            "recommendation": "Segera panggil mahasiswa untuk audiensi bersama Dosen Pembimbing Akademik (DPA) dan pihak dekanat."
        }
    elif prediction == "Withdraw":
        return {
            "status": "Withdraw",
            "risk_level": "Moderate Risk",
            "risk_color": "purple",
            "badge_icon": "help-circle",
            "title": "Pengunduran Diri dari Mata Kuliah",
            "summary": f"Mahasiswa mengajukan pengunduran diri resmi dari {pending_count} mata kuliah selama masa revisi studi.",
            "recommendation": "Verifikasi formulir persetujuan resmi dan hitung ulang dampak terhadap batas masa studi kelulusan."
        }
    else:
        return {
            "status": "Not Registered",
            "risk_level": "Administrative Risk",
            "risk_color": "blue",
            "badge_icon": "clock",
            "title": "Belum Melakukan Registrasi",
            "summary": f"Mahasiswa belum menyelesaikan registrasi/KRS untuk {pending_count} mata kuliah wajib.",
            "recommendation": "Kirimkan peringatan deadline pengisian kartu rencana studi melalui email akademik dan portal mahasiswa."
        }

@app.get("/", response_class=HTMLResponse)
async def serve_home():
    if os.path.exists(REACT_INDEX_PATH):
        return FileResponse(REACT_INDEX_PATH)
    return HTMLResponse("<h1>EduClear AI Backend Ready. Please build frontend.</h1>")

@app.get("/api/meta")
async def get_meta():
    return metadata

@app.get("/api/students")
async def get_students(
    search: str = Query("", description="Search term in student name, reg no, or university"),
    department: str = Query("", description="Department filter"),
    pending_type: str = Query("", description="Pending type filter"),
    limit: int = Query(15, ge=1, le=100),
    offset: int = Query(0, ge=0)
):
    if df_students is None:
        return {"total": 0, "offset": offset, "limit": limit, "students": []}
    
    sub = df_students
    if search:
        s = search.strip().lower()
        sub = sub[
            sub['Student Name'].astype(str).str.lower().str.contains(s) |
            sub['Registration No.'].astype(str).str.lower().str.contains(s) |
            sub['University'].astype(str).str.lower().str.contains(s)
        ]
    if department and department != "All":
        sub = sub[sub['Department'] == department]
    if pending_type and pending_type != "All":
        sub = sub[sub['Pending Type'] == pending_type]
        
    total = len(sub)
    records = sub.iloc[offset:offset+limit].to_dict(orient="records")
    return {
        "total": total,
        "offset": offset,
        "limit": limit,
        "students": records
    }

@app.post("/api/predict")
async def predict_clearance(data: StudentInput):
    if pipeline is None:
        raise HTTPException(status_code=500, detail="Model pipeline not loaded.")

    pending_count = max(0, data.No_of_Pending_Courses)

    if pending_count == 0:
        probas = {cls_name: 0.0 for cls_name in pipeline.classes_}
        probas["All Clear"] = 100.0
        prediction = "All Clear"
        confidence = 100.0
    else:
        df_row = pd.DataFrame([{
            'Department': data.Department,
            'University': data.University,
            'Degree Level': data.Degree_Level,
            'Country': data.Country,
            'City': data.City,
            'Semester': data.Semester,
            'Section': data.Section,
            'No. of Pending Courses': pending_count
        }])

        raw_probas = pipeline.predict_proba(df_row)[0]
        classes = pipeline.classes_
        
        proba_dict = {}
        for c, p in zip(classes, raw_probas):
            if c == "All Clear":
                proba_dict[c] = 0.0
            else:
                proba_dict[c] = float(p)
                
        total_p = sum(proba_dict.values())
        if total_p > 0:
            probas = {k: round((v / total_p) * 100, 1) for k, v in proba_dict.items()}
        else:
            probas = {k: 25.0 if k != "All Clear" else 0.0 for k in proba_dict}

        prediction = max(probas.items(), key=lambda x: x[1])[0]
        confidence = probas[prediction]

    insights = generate_insights(prediction, pending_count, probas)
    
    return {
        "prediction": prediction,
        "confidence": confidence,
        "probabilities": probas,
        "insights": insights
    }

@app.post("/api/predict-batch")
async def predict_batch(records: List[StudentInput]):
    if pipeline is None:
        raise HTTPException(status_code=500, detail="Model pipeline not loaded.")
    
    results = []
    for item in records:
        pred_res = await predict_clearance(item)
        results.append({
            "department": item.Department,
            "university": item.University,
            "degree": item.Degree_Level,
            "semester": item.Semester,
            "pending_count": item.No_of_Pending_Courses,
            "prediction": pred_res["prediction"],
            "confidence": pred_res["confidence"],
            "risk_level": pred_res["insights"]["risk_level"]
        })
    return {"total": len(results), "data": results}

@app.get("/{file_path:path}")
async def serve_static(file_path: str):
    full_path = os.path.join(REACT_DIST_DIR, file_path)
    if os.path.isfile(full_path):
        return FileResponse(full_path)
    if os.path.exists(REACT_INDEX_PATH):
        return FileResponse(REACT_INDEX_PATH)
    raise HTTPException(status_code=404, detail="File not found")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="127.0.0.1", port=8000, reload=True)
