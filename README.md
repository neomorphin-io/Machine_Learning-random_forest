# EduClear AI - University Academic Clearance Portal

Portal evaluasi kelayakan yudisium (*Academic Clearance*) serta sistem deteksi dini risiko akademik (*Early Warning System*) berbasis **Machine Learning (Random Forest Classifier)**.

Model dilatih menggunakan dataset **10.000 profil mahasiswa** dari **44 universitas terkemuka dunia**, mengklasifikasikan status akademik ke dalam 5 kategori:
- 🟢 **All Clear** (65.45%) - Layak yudisium & registrasi tanpa tanggungan.
- 🔴 **Fail** (8.66%) - Mengalami kegagalan mata kuliah wajib / remedial.
- 🟡 **Dropped** (8.47%) - Drop mata kuliah / sanksi kehadiran.
- 🟣 **Withdraw** (8.68%) - Pengunduran diri resmi mata kuliah.
- 🔵 **Not Registered** (8.74%) - Belum menyelesaikan KRS / registrasi.

---

## 🚀 Tech Stack
- **Machine Learning**: Scikit-Learn (Random Forest Classifier 100 Trees, OneHotEncoder Multivariat, 128 fitur).
- **Backend**: FastAPI, Uvicorn, Pandas, Joblib.
- **Frontend**: React, Vite, Tailwind CSS v4, Lucide Icons, Chart.js.
- **Tipografi**: Montserrat (Headings) & Poppins (Body Text).
- **Desain**: Brutalist Cyber AI Style dengan Glassmorphism & Metallic Ambient.

---

## 📁 Struktur Folder Proyek
```text
ml-test/
├── frontend/                               # Antarmuka React + Vite
│   ├── public/                             # Aset gambar & favicon (home-bg.jpg)
│   ├── src/                                # Source code React (App.jsx, index.css)
│   ├── index.html                          # HTML template dengan Google Fonts
│   ├── package.json                        # Dependencies frontend
│   ├── vercel.json                         # Konfigurasi routing Vercel untuk subfolder frontend
│   └── vite.config.js                      # Vite config
├── web_app/                                # Backend Machine Learning & API
│   ├── app.py                              # REST API FastAPI & serving static React
│   ├── meta.json                           # Metadata opsi & statistik 10.000 mahasiswa
│   ├── model_pipeline.joblib               # Model Random Forest terkompresi
│   └── train_model.py                      # Skrip pelatihan ulang model
├── University Academic Clearances & Pending Courses/
│   ├── code.ipynb                          # Notebook eksplorasi data (EDA)
│   └── global_student_academic_status.csv  # Dataset primer 10.000 mahasiswa
├── package.json                            # Root scripts untuk kemudahan deployment
├── vercel.json                             # Konfigurasi deployment Vercel otomatis
├── requirements.txt                        # Python dependencies
├── run.py                                  # Launcher Python sekali klik
├── run_web.bat                             # Script batch Windows untuk server lokal
└── README.md                               # Dokumentasi proyek
```

---

## 💻 Cara Menjalankan Secara Lokal

### Opsi 1: Menggunakan Script Windows (Paling Mudah)
Cukup klik dua kali:
```bash
run_web.bat
```
Browser akan otomatis terbuka ke `http://127.0.0.1:8000`.

### Opsi 2: Menjalankan via Terminal
1. **Install dependensi Python:**
   ```bash
   pip install -r requirements.txt
   ```
2. **Build frontend:**
   ```bash
   cd frontend
   npm install
   npm run build
   cd ..
   ```
3. **Jalankan server backend:**
   ```bash
   python run.py
   ```

---

## 🌐 Cara Deploy ke Vercel

1. Push repository ini ke **GitHub**.
2. Buka [Vercel Dashboard](https://vercel.com/) dan klik **"Add New Project"**.
3. Import repository GitHub Anda.
4. Vercel akan otomatis mendeteksi konfigurasi melalui file `vercel.json` dan `package.json`:
   - **Framework Preset**: Vite
   - **Build Command**: `cd frontend && npm install && npm run build` (atau otomatis `npm run build`)
   - **Output Directory**: `frontend/dist`
5. Klik **Deploy**! Aplikasi langsung aktif dan dapat diakses publik.

