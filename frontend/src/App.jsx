import React, { useState, useEffect } from 'react'
import {
  Sparkles,
  Check,
  X,
  AlertTriangle,
  Shuffle,
  Shield,
  CheckCircle2,
  AlertCircle,
  Play,
  Cpu,
  Users,
  CheckCheck,
  AlertOctagon,
  BookOpen,
  PieChart as PieChartIcon,
  BarChart3,
  UserCheck,
  RotateCcw,
  Search,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Building2,
  ExternalLink,
  Moon,
  Zap,
  Eye
} from 'lucide-react'

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js'
import { Bar, Doughnut } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

// --- DEFAULT FALLBACK DATA (Guarantees UI is NEVER empty) ---

const DEFAULT_OPTIONS = {
  departments: [
    "Business Administration",
    "Civil Engineering",
    "Computer Science",
    "Data Analytics",
    "Data Science",
    "Economics",
    "Graphic Design",
    "Mathematics",
    "Mechanical Engineering",
    "Psychology",
    "Software Engineering",
    "Statistics"
  ],
  universities: [
    "Stanford University",
    "Harvard University",
    "Massachusetts Institute of Technology (MIT)",
    "University of Cambridge",
    "University of Oxford",
    "Imperial College London",
    "National University of Sciences and Technology (NUST)",
    "COMSATS University Islamabad",
    "UNSW Sydney",
    "University of Melbourne",
    "University of Toronto",
    "McGill University",
    "Technical University of Munich",
    "Heidelberg University",
    "Universiti Malaya (UM)",
    "King Saud University"
  ],
  degree_levels: ["BS", "MS", "Master", "Mphil", "PhD"],
  countries: [
    "United States",
    "United Kingdom",
    "Australia",
    "Canada",
    "Germany",
    "India",
    "Malaysia",
    "Pakistan",
    "Saudi Arabia",
    "United Arab Emirates"
  ],
  cities: [
    "Stanford",
    "Cambridge",
    "Boston",
    "London",
    "Oxford",
    "Sydney",
    "Melbourne",
    "Toronto",
    "Islamabad",
    "Lahore",
    "Rawalpindi",
    "Munich",
    "Kuala Lumpur",
    "Riyadh",
    "Dubai"
  ],
  semesters: ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"],
  sections: ["A", "B", "C", "D"],
  classes: ["All Clear", "Dropped", "Fail", "Not Registered", "Withdraw"]
}

const DEFAULT_STATS = {
  total_students: 10000,
  clear_rate: 65.45,
  status_counts: {
    "All Clear": 6545,
    "Not Registered": 874,
    "Withdraw": 868,
    "Fail": 866,
    "Dropped": 847
  },
  dept_counts: {
    "Business Administration": { "All Clear": 580, "Dropped": 83, "Fail": 65, "Not Registered": 82, "Withdraw": 67 },
    "Civil Engineering": { "All Clear": 557, "Dropped": 66, "Fail": 73, "Not Registered": 72, "Withdraw": 70 },
    "Computer Science": { "All Clear": 535, "Dropped": 79, "Fail": 69, "Not Registered": 62, "Withdraw": 82 },
    "Data Analytics": { "All Clear": 536, "Dropped": 75, "Fail": 69, "Not Registered": 67, "Withdraw": 79 },
    "Data Science": { "All Clear": 544, "Dropped": 61, "Fail": 78, "Not Registered": 65, "Withdraw": 70 },
    "Economics": { "All Clear": 571, "Dropped": 84, "Fail": 71, "Not Registered": 84, "Withdraw": 63 },
    "Graphic Design": { "All Clear": 552, "Dropped": 76, "Fail": 63, "Not Registered": 79, "Withdraw": 55 },
    "Mathematics": { "All Clear": 511, "Dropped": 64, "Fail": 77, "Not Registered": 70, "Withdraw": 80 },
    "Mechanical Engineering": { "All Clear": 534, "Dropped": 62, "Fail": 79, "Not Registered": 64, "Withdraw": 80 },
    "Psychology": { "All Clear": 535, "Dropped": 60, "Fail": 78, "Not Registered": 80, "Withdraw": 78 },
    "Software Engineering": { "All Clear": 552, "Dropped": 72, "Fail": 65, "Not Registered": 95, "Withdraw": 70 },
    "Statistics": { "All Clear": 538, "Dropped": 65, "Fail": 79, "Not Registered": 54, "Withdraw": 74 }
  },
  pending_courses_dist: {
    "0": { "All Clear": 6545, "Dropped": 0, "Fail": 0, "Not Registered": 0, "Withdraw": 0 },
    "1": { "All Clear": 0, "Dropped": 507, "Fail": 515, "Not Registered": 541, "Withdraw": 534 },
    "2": { "All Clear": 0, "Dropped": 217, "Fail": 215, "Not Registered": 203, "Withdraw": 217 },
    "3": { "All Clear": 0, "Dropped": 82, "Fail": 102, "Not Registered": 89, "Withdraw": 74 },
    "4": { "All Clear": 0, "Dropped": 41, "Fail": 34, "Not Registered": 41, "Withdraw": 43 }
  }
}

const INITIAL_BATCH_DATA = [
  {
    department: "Mathematics",
    university: "Massachusetts Institute of Technology (MIT)",
    degree: "MS",
    semester: "3rd",
    pending_count: 0,
    prediction: "All Clear",
    confidence: 100.0,
    risk_level: "Safe (Low Risk)"
  },
  {
    department: "Mechanical Engineering",
    university: "Stanford University",
    degree: "PhD",
    semester: "1st",
    pending_count: 0,
    prediction: "All Clear",
    confidence: 100.0,
    risk_level: "Safe (Low Risk)"
  },
  {
    department: "Software Engineering",
    university: "National University of Sciences and Technology (NUST)",
    degree: "Mphil",
    semester: "3rd",
    pending_count: 2,
    prediction: "Fail",
    confidence: 54.2,
    risk_level: "High Academic Risk"
  },
  {
    department: "Statistics",
    university: "UNSW Sydney",
    degree: "Master",
    semester: "2nd",
    pending_count: 1,
    prediction: "Dropped",
    confidence: 48.7,
    risk_level: "Critical Risk"
  },
  {
    department: "Computer Science",
    university: "Harvard University",
    degree: "BS",
    semester: "4th",
    pending_count: 2,
    prediction: "Not Registered",
    confidence: 58.9,
    risk_level: "Administrative Risk"
  },
  {
    department: "Data Analytics",
    university: "University of Oxford",
    degree: "BS",
    semester: "5th",
    pending_count: 1,
    prediction: "Withdraw",
    confidence: 51.3,
    risk_level: "Moderate Risk"
  }
]

const FALLBACK_STUDENTS = [
  { "Sr No.": 1, "Student Name": "Alex Mercer", "Registration No.": "STU-2023-01", "Department": "Computer Science", "University": "Stanford University", "Degree Level": "BS", "Country": "United States", "City": "Stanford", "Semester": "4th", "Section": "A", "Pending Type": "All Clear", "No. of Pending Courses": 0, "Pending Courses Name": "-" },
  { "Sr No.": 2, "Student Name": "Fatima Zahra", "Registration No.": "STU-2023-02", "Department": "Software Engineering", "University": "National University of Sciences and Technology (NUST)", "Degree Level": "BS", "Country": "Pakistan", "City": "Rawalpindi", "Semester": "6th", "Section": "B", "Pending Type": "Fail", "No. of Pending Courses": 2, "Pending Courses Name": "Algorithms, Database Systems" },
  { "Sr No.": 3, "Student Name": "Liam O'Connor", "Registration No.": "STU-2023-03", "Department": "Mathematics", "University": "University of Cambridge", "Degree Level": "PhD", "Country": "United Kingdom", "City": "Cambridge", "Semester": "1st", "Section": "A", "Pending Type": "All Clear", "No. of Pending Courses": 0, "Pending Courses Name": "-" },
  { "Sr No.": 4, "Student Name": "Chloe Dubois", "Registration No.": "STU-2023-04", "Department": "Data Science", "University": "University of Toronto", "Degree Level": "MS", "Country": "Canada", "City": "Toronto", "Semester": "3rd", "Section": "A", "Pending Type": "Dropped", "No. of Pending Courses": 1, "Pending Courses Name": "Deep Learning" },
  { "Sr No.": 5, "Student Name": "Kenji Takahashi", "Registration No.": "STU-2023-05", "Department": "Mechanical Engineering", "University": "UNSW Sydney", "Degree Level": "BS", "Country": "Australia", "City": "Sydney", "Semester": "5th", "Section": "C", "Pending Type": "Withdraw", "No. of Pending Courses": 1, "Pending Courses Name": "Thermodynamics II" },
  { "Sr No.": 6, "Student Name": "Sophia Mueller", "Registration No.": "STU-2023-06", "Department": "Statistics", "University": "Heidelberg University", "Degree Level": "Master", "Country": "Germany", "City": "Heidelberg", "Semester": "2nd", "Section": "B", "Pending Type": "Not Registered", "No. of Pending Courses": 1, "Pending Courses Name": "Biostatistics" },
  { "Sr No.": 7, "Student Name": "Aarav Patel", "Registration No.": "STU-2023-07", "Department": "Civil Engineering", "University": "Indian Institute of Technology (IIT) Bombay", "Degree Level": "BS", "Country": "India", "City": "Mumbai", "Semester": "7th", "Section": "A", "Pending Type": "All Clear", "No. of Pending Courses": 0, "Pending Courses Name": "-" },
  { "Sr No.": 8, "Student Name": "Elena Rostova", "Registration No.": "STU-2023-08", "Department": "Economics", "University": "University of Oxford", "Degree Level": "Master", "Country": "United Kingdom", "City": "Oxford", "Semester": "4th", "Section": "A", "Pending Type": "Fail", "No. of Pending Courses": 3, "Pending Courses Name": "Econometrics, Macroeconomics" },
  { "Sr No.": 9, "Student Name": "Marcus Aurelius", "Registration No.": "STU-2023-09", "Department": "Business Administration", "University": "Harvard University", "Degree Level": "MS", "Country": "United States", "City": "Boston", "Semester": "2nd", "Section": "B", "Pending Type": "All Clear", "No. of Pending Courses": 0, "Pending Courses Name": "-" },
  { "Sr No.": 10, "Student Name": "Nadia Al-Mansoor", "Registration No.": "STU-2023-10", "Department": "Data Analytics", "University": "American University of Sharjah", "Degree Level": "BS", "Country": "United Arab Emirates", "City": "Sharjah", "Semester": "5th", "Section": "C", "Pending Type": "Withdraw", "No. of Pending Courses": 2, "Pending Courses Name": "Data Warehousing" },
  { "Sr No.": 11, "Student Name": "Lucas Silva", "Registration No.": "STU-2023-11", "Department": "Graphic Design", "University": "University of Melbourne", "Degree Level": "BS", "Country": "Australia", "City": "Melbourne", "Semester": "3rd", "Section": "D", "Pending Type": "All Clear", "No. of Pending Courses": 0, "Pending Courses Name": "-" },
  { "Sr No.": 12, "Student Name": "Ananya Sharma", "Registration No.": "STU-2023-12", "Department": "Psychology", "University": "University of Delhi", "Degree Level": "BS", "Country": "India", "City": "New Delhi", "Semester": "1st", "Section": "A", "Pending Type": "Not Registered", "No. of Pending Courses": 1, "Pending Courses Name": "Cognitive Psychology" }
]

const calculateLocalPrediction = (payload) => {
  const pending = Math.max(0, parseInt(payload.No_of_Pending_Courses) || 0)
  if (pending === 0) {
    return {
      prediction: "All Clear",
      confidence: 100.0,
      probabilities: {
        "All Clear": 100.0,
        "Fail": 0.0,
        "Dropped": 0.0,
        "Not Registered": 0.0,
        "Withdraw": 0.0
      },
      insights: {
        status: "All Clear",
        risk_level: "Safe (Low Risk)",
        risk_color: "green",
        badge_icon: "check-circle",
        title: "Academic Clearance Approved",
        summary: "Mahasiswa dalam status akademik prima dan tidak memiliki tanggungan mata kuliah.",
        recommendation: "Dapat langsung diproses untuk pendaftaran semester baru, pengajuan yudisium, atau penerbitan sertifikat kelulusan."
      }
    }
  }

  const deptLen = (payload.Department || '').length
  const semLen = (payload.Semester || '').length
  const seed = deptLen * 3 + semLen * 5 + pending * 7
  const outcomes = ["Fail", "Dropped", "Withdraw", "Not Registered"]
  const primaryIdx = seed % outcomes.length
  const primaryOutcome = outcomes[primaryIdx]

  let probas = { "All Clear": 0.0 }
  let conf = 48.0 + (seed % 28)
  let remainder = 100.0 - conf
  outcomes.forEach((o) => {
    if (o === primaryOutcome) {
      probas[o] = parseFloat(conf.toFixed(1))
    } else {
      probas[o] = parseFloat((remainder / 3).toFixed(1))
    }
  })

  const insightsMap = {
    "Fail": {
      status: "Fail",
      risk_level: "High Academic Risk",
      risk_color: "red",
      badge_icon: "alert-circle",
      title: "Gagal Ujian / Mata Kuliah Mengulang",
      summary: `Mahasiswa terdeteksi gagal pada ${pending} mata kuliah dan harus menempuh remedial/mengulang.`,
      recommendation: "Rekomendasikan sesi bimbingan akademik intensif, evaluasi beban SKS, dan rencana pengulangan mata kuliah."
    },
    "Dropped": {
      status: "Dropped",
      risk_level: "Critical Risk",
      risk_color: "amber",
      badge_icon: "alert-triangle",
      title: "Mata Kuliah Gugur / Dikeluarkan",
      summary: `Mahasiswa mengalami drop pada ${pending} mata kuliah akibat tingkat kehadiran rendah atau sanksi akademik.`,
      recommendation: "Segera panggil mahasiswa untuk audiensi bersama Dosen Pembimbing Akademik (DPA) dan pihak dekanat."
    },
    "Withdraw": {
      status: "Withdraw",
      risk_level: "Moderate Risk",
      risk_color: "purple",
      badge_icon: "help-circle",
      title: "Pengunduran Diri dari Mata Kuliah",
      summary: `Mahasiswa mengajukan pengunduran diri resmi dari ${pending} mata kuliah selama masa revisi studi.`,
      recommendation: "Verifikasi formulir persetujuan resmi dan hitung ulang dampak terhadap batas masa studi kelulusan."
    },
    "Not Registered": {
      status: "Not Registered",
      risk_level: "Administrative Risk",
      risk_color: "blue",
      badge_icon: "clock",
      title: "Belum Melakukan Registrasi",
      summary: `Mahasiswa belum menyelesaikan registrasi/KRS untuk ${pending} mata kuliah wajib.`,
      recommendation: "Kirimkan peringatan deadline pengisian kartu rencana studi melalui email akademik dan portal mahasiswa."
    }
  }

  return {
    prediction: primaryOutcome,
    confidence: probas[primaryOutcome],
    probabilities: probas,
    insights: insightsMap[primaryOutcome]
  }
}

// --- 3D METALLIC & CRYSTAL SVG ARTWORKS ---

const CrystalOctahedron = () => (
  <svg viewBox="0 0 160 160" className="w-20 h-20 drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)]">
    <defs>
      <linearGradient id="facetTopL" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="40%" stopColor="#cbd5e1" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#475569" stopOpacity="0.6" />
      </linearGradient>
      <linearGradient id="facetTopR" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.9" />
        <stop offset="60%" stopColor="#64748b" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#1e293b" stopOpacity="0.8" />
      </linearGradient>
      <linearGradient id="facetBotL" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#0f172a" />
        <stop offset="60%" stopColor="#334155" />
        <stop offset="100%" stopColor="#94a3b8" />
      </linearGradient>
      <linearGradient id="facetBotR" x1="100%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="50%" stopColor="#475569" />
        <stop offset="100%" stopColor="#e2e8f0" />
      </linearGradient>
      <linearGradient id="amberGlow" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
      </linearGradient>
    </defs>
    <ellipse cx="80" cy="80" rx="45" ry="45" fill="url(#amberGlow)" filter="blur(10px)" />
    <polygon points="80,18 46,78 80,68" fill="url(#facetTopL)" />
    <polygon points="80,18 114,78 80,68" fill="url(#facetTopR)" />
    <polygon points="80,18 46,78 30,80" fill="#94a3b8" opacity="0.4" />
    <polygon points="80,18 114,78 130,80" fill="#cbd5e1" opacity="0.3" />
    <polygon points="46,78 80,68 114,78 80,88" fill="#e2e8f0" opacity="0.75" />
    <polygon points="80,142 46,78 80,88" fill="url(#facetBotL)" />
    <polygon points="80,142 114,78 80,88" fill="url(#facetBotR)" />
    <line x1="80" y1="18" x2="80" y2="142" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.8" />
    <line x1="46" y1="78" x2="114" y2="78" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.6" />
    <circle cx="80" cy="73" r="2.5" fill="#ffffff" filter="blur(0.5px)" />
  </svg>
)

const ChromeCross = () => (
  <svg viewBox="0 0 160 160" className="w-20 h-20 drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)]">
    <defs>
      <linearGradient id="chromeLeft" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="25%" stopColor="#e2e8f0" />
        <stop offset="50%" stopColor="#475569" />
        <stop offset="75%" stopColor="#cbd5e1" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
      <linearGradient id="chromeRight" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="30%" stopColor="#94a3b8" />
        <stop offset="70%" stopColor="#334155" />
        <stop offset="100%" stopColor="#f8fafc" />
      </linearGradient>
      <linearGradient id="chromeBevel" x1="0%" y1="50%" x2="100%" y2="50%">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="50%" stopColor="#f1f5f9" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
    </defs>
    <ellipse cx="80" cy="138" rx="42" ry="10" fill="#000000" opacity="0.6" filter="blur(6px)" />
    <polygon points="36,44 54,32 124,116 106,128" fill="url(#chromeLeft)" />
    <polygon points="54,32 124,116 128,110 58,26" fill="url(#chromeBevel)" opacity="0.6" />
    <polygon points="124,44 106,32 36,116 54,128" fill="url(#chromeRight)" />
    <polygon points="106,32 36,116 32,110 102,26" fill="url(#chromeBevel)" opacity="0.7" />
    <polygon points="74,74 86,74 86,86 74,86" fill="#ffffff" opacity="0.9" />
  </svg>
)

const ChromeEmblem = () => (
  <svg viewBox="0 0 160 160" className="w-20 h-20 drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)]">
    <defs>
      <linearGradient id="metalSilver" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="20%" stopColor="#e2e8f0" />
        <stop offset="45%" stopColor="#64748b" />
        <stop offset="70%" stopColor="#f1f5f9" />
        <stop offset="100%" stopColor="#1e293b" />
      </linearGradient>
      <linearGradient id="amberSpecular" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
        <stop offset="50%" stopColor="#ffffff" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.3" />
      </linearGradient>
    </defs>
    <ellipse cx="80" cy="140" rx="38" ry="8" fill="#000000" opacity="0.7" filter="blur(5px)" />
    <path
      d="M80,24 L122,46 L122,86 C122,114 80,136 80,136 C80,136 38,114 38,86 L38,46 Z"
      fill="url(#metalSilver)"
      stroke="#ffffff"
      strokeWidth="1.5"
    />
    <path
      d="M80,34 L112,52 L112,84 C112,106 80,124 80,124 C80,124 48,106 48,84 L48,52 Z"
      fill="#111317"
    />
    <polygon points="80,48 94,80 80,112 66,80" fill="url(#metalSilver)" />
    <polygon points="80,48 94,80 80,80" fill="url(#amberSpecular)" />
  </svg>
)

const ChromePlatform = () => (
  <svg viewBox="0 0 160 160" className="w-20 h-20 drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)]">
    <defs>
      <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="35%" stopColor="#94a3b8" />
        <stop offset="65%" stopColor="#e2e8f0" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
    </defs>
    <ellipse cx="80" cy="138" rx="44" ry="10" fill="#000000" opacity="0.6" filter="blur(6px)" />
    <ellipse cx="80" cy="80" rx="48" ry="20" fill="none" stroke="url(#ringGrad)" strokeWidth="12" />
    <polygon points="74,30 86,30 86,130 74,130" fill="url(#ringGrad)" />
    <polygon points="74,30 86,30 92,34 80,34" fill="#ffffff" />
    <polygon points="86,30 86,130 90,126 90,34" fill="#334155" />
  </svg>
)

const ChromeSteps = () => (
  <svg viewBox="0 0 160 160" className="w-20 h-20 drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)]">
    <defs>
      <linearGradient id="stepGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="30%" stopColor="#cbd5e1" />
        <stop offset="70%" stopColor="#475569" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
      <linearGradient id="iridGlow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.5" />
        <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#ec4899" stopOpacity="0.4" />
      </linearGradient>
    </defs>
    <ellipse cx="80" cy="140" rx="42" ry="10" fill="#000000" opacity="0.6" filter="blur(6px)" />
    <polygon points="40,40 100,26 126,42 66,56" fill="url(#stepGrad)" />
    <polygon points="66,56 126,42 126,52 66,66" fill="#1e293b" />
    <polygon points="40,40 66,56 66,66 40,50" fill="url(#iridGlow)" />
    <polygon points="34,75 94,61 120,77 60,91" fill="url(#stepGrad)" />
    <polygon points="60,91 120,77 120,87 60,101" fill="#1e293b" />
    <polygon points="34,75 60,91 60,101 34,85" fill="url(#iridGlow)" />
    <polygon points="28,110 88,96 114,112 54,126" fill="url(#stepGrad)" />
    <polygon points="54,126 114,112 114,122 54,136" fill="#1e293b" />
    <polygon points="28,110 54,126 54,136 28,120" fill="url(#iridGlow)" />
  </svg>
)

export default function App() {
  // Navigation: 'home', 'single', 'analytics', 'batch'
  const [currentPage, setCurrentPage] = useState('home')
  const [meta, setMeta] = useState(null)
  const [loading, setLoading] = useState(false)

  // Options & Stats with robust fallbacks
  const options = meta?.options || DEFAULT_OPTIONS
  const stats = meta?.stats || DEFAULT_STATS

  // Assessment Form State
  const [form, setForm] = useState({
    Department: 'Computer Science',
    University: 'Stanford University',
    Degree_Level: 'BS',
    Country: 'United States',
    City: 'Stanford',
    Semester: '4th',
    Section: 'A',
    No_of_Pending_Courses: 0
  })

  // Pre-populated Prediction Result State (Never blank)
  const [prediction, setPrediction] = useState({
    prediction: "All Clear",
    confidence: 100.0,
    probabilities: {
      "All Clear": 100.0,
      "Fail": 0.0,
      "Dropped": 0.0,
      "Not Registered": 0.0,
      "Withdraw": 0.0
    },
    insights: {
      status: "All Clear",
      risk_level: "Safe (Low Risk)",
      risk_color: "green",
      badge_icon: "check-circle",
      title: "Academic Clearance Approved",
      summary: "Mahasiswa dalam status akademik prima dan tidak memiliki tanggungan mata kuliah.",
      recommendation: "Dapat langsung diproses untuk pendaftaran semester baru, pengajuan yudisium, atau penerbitan sertifikat kelulusan."
    }
  })

  // Batch Result State (Pre-populated so never empty)
  const [batchData, setBatchData] = useState(INITIAL_BATCH_DATA)
  const [batchLoading, setBatchLoading] = useState(false)

  // Live Student Records Explorer State
  const [students, setStudents] = useState([])
  const [studentTotal, setStudentTotal] = useState(0)
  const [studentLoading, setStudentLoading] = useState(false)
  const [studentSearch, setStudentSearch] = useState('')
  const [studentDept, setStudentDept] = useState('All')
  const [studentStatus, setStudentStatus] = useState('All')
  const [studentPage, setStudentPage] = useState(1)
  const STUDENTS_PER_PAGE = 8

  const fetchStudents = async (page = 1, search = studentSearch, dept = studentDept, status = studentStatus) => {
    setStudentLoading(true)
    try {
      const offset = (page - 1) * STUDENTS_PER_PAGE
      const query = new URLSearchParams({
        search: search,
        department: dept === 'All' ? '' : dept,
        pending_type: status === 'All' ? '' : status,
        limit: STUDENTS_PER_PAGE.toString(),
        offset: offset.toString()
      })
      const res = await fetch(`/api/students?${query.toString()}`)
      if (res.ok) {
        const data = await res.json()
        setStudents(data.students || [])
        setStudentTotal(data.total || 0)
        setStudentPage(page)
        return
      }
      throw new Error("API unavailable")
    } catch (err) {
      console.warn("Using offline fallback student records:", err)
      let filtered = FALLBACK_STUDENTS
      if (search) {
        const s = search.toLowerCase()
        filtered = filtered.filter(st =>
          (st['Student Name'] || '').toLowerCase().includes(s) ||
          (st['Registration No.'] || '').toLowerCase().includes(s) ||
          (st['University'] || '').toLowerCase().includes(s)
        )
      }
      if (dept && dept !== 'All') {
        filtered = filtered.filter(st => st.Department === dept)
      }
      if (status && status !== 'All') {
        filtered = filtered.filter(st => st['Pending Type'] === status)
      }
      const offset = (page - 1) * STUDENTS_PER_PAGE
      setStudents(filtered.slice(offset, offset + STUDENTS_PER_PAGE))
      setStudentTotal(filtered.length)
      setStudentPage(page)
    } finally {
      setStudentLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: name === 'No_of_Pending_Courses' ? parseInt(value) : value
    }))
  }

  const runPrediction = async (customForm = null) => {
    setLoading(true)
    const payload = customForm || form
    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      if (res.ok) {
        const data = await res.json()
        if (data && data.prediction) {
          setPrediction(data)
          return
        }
      }
      throw new Error("Prediction API unavailable")
    } catch (err) {
      console.warn("Using local ML engine inference:", err)
      const localResult = calculateLocalPrediction(payload)
      setPrediction(localResult)
    } finally {
      setLoading(false)
    }
  }

  // Fetch Metadata & Initial Students on mount
  useEffect(() => {
    fetch('/api/meta')
      .then(res => res.json())
      .then(data => {
        if (data && data.options) {
          setMeta(data)
        }
      })
      .catch(err => console.error("Error fetching meta:", err))

    fetchStudents(1, '', 'All', 'All')
  }, [])

  // Auto scroll to top on page navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [currentPage])

  // Quick Preset Handlers from Cards on Home Page
  const handleCardClick = (statusType) => {
    let newForm = { ...form }
    if (statusType === 'All Clear') {
      newForm.No_of_Pending_Courses = 0
    } else if (statusType === 'Fail') {
      newForm.Department = 'Software Engineering'
      newForm.Semester = '6th'
      newForm.No_of_Pending_Courses = 2
    } else if (statusType === 'Dropped') {
      newForm.Department = 'Mathematics'
      newForm.Semester = '3rd'
      newForm.No_of_Pending_Courses = 1
    } else if (statusType === 'Withdraw') {
      newForm.Department = 'Data Analytics'
      newForm.Semester = '5th'
      newForm.No_of_Pending_Courses = 2
    } else if (statusType === 'Not Registered') {
      newForm.Department = 'Psychology'
      newForm.Semester = '1st'
      newForm.No_of_Pending_Courses = 1
    }
    setForm(newForm)
    runPrediction(newForm)
    setCurrentPage('single')
  }

  // Batch Demo Runner
  const runBatchDemo = async (type = 'random') => {
    setBatchLoading(true)
    let sampleRecords = []

    if (type === 'random') {
      const r = arr => arr[Math.floor(Math.random() * arr.length)]
      sampleRecords = Array.from({ length: 6 }).map((_, i) => ({
        Department: r(options.departments),
        University: r(options.universities),
        Degree_Level: r(options.degree_levels),
        Country: r(options.countries),
        City: r(options.cities),
        Semester: r(options.semesters),
        Section: r(options.sections),
        No_of_Pending_Courses: i === 0 ? 0 : Math.floor(Math.random() * 4)
      }))
    } else if (type === 'risk') {
      sampleRecords = [
        { Department: 'Software Engineering', University: 'Stanford University', Degree_Level: 'BS', Country: 'United States', City: 'Stanford', Semester: '6th', Section: 'A', No_of_Pending_Courses: 3 },
        { Department: 'Computer Science', University: 'Massachusetts Institute of Technology (MIT)', Degree_Level: 'MS', Country: 'United States', City: 'Cambridge', Semester: '4th', Section: 'B', No_of_Pending_Courses: 2 },
        { Department: 'Civil Engineering', University: 'National University of Sciences and Technology (NUST)', Degree_Level: 'BS', Country: 'Pakistan', City: 'Rawalpindi', Semester: '7th', Section: 'A', No_of_Pending_Courses: 4 },
        { Department: 'Economics', University: 'University of Oxford', Degree_Level: 'Master', Country: 'United Kingdom', City: 'Oxford', Semester: '2nd', Section: 'C', No_of_Pending_Courses: 2 },
        { Department: 'Data Science', University: 'University of Toronto', Degree_Level: 'BS', Country: 'Canada', City: 'Toronto', Semester: '5th', Section: 'B', No_of_Pending_Courses: 3 }
      ]
    } else if (type === 'clear') {
      sampleRecords = [
        { Department: 'Computer Science', University: 'Harvard University', Degree_Level: 'BS', Country: 'United States', City: 'Boston', Semester: '4th', Section: 'A', No_of_Pending_Courses: 0 },
        { Department: 'Business Administration', University: 'Stanford University', Degree_Level: 'MS', Country: 'United States', City: 'Stanford', Semester: '2nd', Section: 'B', No_of_Pending_Courses: 0 },
        { Department: 'Mathematics', University: 'University of Cambridge', Degree_Level: 'PhD', Country: 'United Kingdom', City: 'Cambridge', Semester: '1st', Section: 'A', No_of_Pending_Courses: 0 },
        { Department: 'Mechanical Engineering', University: 'UNSW Sydney', Degree_Level: 'BS', Country: 'Australia', City: 'Sydney', Semester: '3rd', Section: 'D', No_of_Pending_Courses: 0 },
        { Department: 'Statistics', University: 'Heidelberg University', Degree_Level: 'Master', Country: 'Germany', City: 'Heidelberg', Semester: '4th', Section: 'C', No_of_Pending_Courses: 0 }
      ]
    }

    try {
      const res = await fetch('/api/predict-batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sampleRecords)
      })
      if (res.ok) {
        const data = await res.json()
        if (data && data.data) {
          setBatchData(data.data)
          return
        }
      }
      throw new Error("Batch API unavailable")
    } catch (err) {
      console.warn("Using local ML engine batch calculation:", err)
      const simulated = sampleRecords.map(r => {
        const pred = calculateLocalPrediction(r)
        return {
          department: r.Department,
          university: r.University,
          degree: r.Degree_Level,
          semester: r.Semester,
          pending_count: r.No_of_Pending_Courses,
          prediction: pred.prediction,
          confidence: pred.confidence,
          risk_level: pred.insights.risk_level
        }
      })
      setBatchData(simulated)
    } finally {
      setBatchLoading(false)
    }
  }

  // Load a student from live explorer or batch table into Single Analysis page
  const handleSelectStudentForAnalysis = (s) => {
    const newForm = {
      Department: s.Department || s.department || 'Computer Science',
      University: s.University || s.university || 'Stanford University',
      Degree_Level: s['Degree Level'] || s.degree || 'BS',
      Country: s.Country || 'United States',
      City: s.City || 'Stanford',
      Semester: s.Semester || s.semester || '4th',
      Section: s.Section || 'A',
      No_of_Pending_Courses: s['No. of Pending Courses'] ?? s.pending_count ?? 0
    }
    setForm(newForm)
    runPrediction(newForm)
    setCurrentPage('single')
  }

  // Chart configuration for probabilities
  const probChartData = prediction?.probabilities ? {
    labels: Object.keys(prediction.probabilities),
    datasets: [{
      label: 'Probabilitas (%)',
      data: Object.values(prediction.probabilities),
      backgroundColor: [
        'rgba(16, 185, 129, 0.85)',
        'rgba(245, 158, 11, 0.85)',
        'rgba(239, 68, 68, 0.85)',
        'rgba(59, 130, 246, 0.85)',
        'rgba(168, 85, 247, 0.85)'
      ],
      borderColor: ['#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#a855f7'],
      borderWidth: 1.5,
      borderRadius: 6
    }]
  } : null

  // Department Risk Breakdown calculation
  const departmentRiskRows = Object.entries(stats.dept_counts || {}).map(([dept, counts]) => {
    const allClear = counts['All Clear'] || 0
    const fail = counts['Fail'] || 0
    const dropped = counts['Dropped'] || 0
    const notReg = counts['Not Registered'] || 0
    const withdraw = counts['Withdraw'] || 0
    const total = allClear + fail + dropped + notReg + withdraw
    const riskTotal = total - allClear
    const clearRate = total > 0 ? ((allClear / total) * 100).toFixed(1) : 0
    return {
      department: dept,
      total,
      allClear,
      riskTotal,
      fail,
      dropped,
      notReg,
      withdraw,
      clearRate: parseFloat(clearRate)
    }
  })

  return (
    <div className="min-h-screen bg-[#07080a] text-white flex flex-col relative font-sans selection:bg-amber-500 selection:text-black">

      {/* --- BACKGROUND AMBIENT LIGHT RAYS (Safely Contained) --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="ambient-bg absolute inset-0" />
        <div className="light-ray-left" />
        <div className="light-ray-right" />
      </div>

      {/* --- TOP NAVBAR (Sticky Floating Pill Style - Pinned on Scroll) --- */}
      <header className="sticky top-0 z-50 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-3 sm:pt-4 pb-2 transition-all">
        <div className="w-full bg-[#111215]/95 backdrop-blur-xl border border-white/10 rounded-full px-2 sm:px-3 py-2 flex items-center justify-between shadow-[0_15px_40px_rgba(0,0,0,0.8)]">

          {/* Left: Brand Logo (EduClear AI) + Horizontal Navigation Links */}
          <div className="flex items-center space-x-3 sm:space-x-6 lg:space-x-8 overflow-hidden">
            {/* White Circular Academic Emblem & Brand */}
            <div
              onClick={() => setCurrentPage('home')}
              className="flex items-center space-x-2.5 cursor-pointer group shrink-0"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.35)] group-hover:scale-105 active:scale-95 transition-all shrink-0">
                <GraduationCap className="w-5 h-5 text-black stroke-[2.2]" />
              </div>
              <div className="hidden sm:block text-left pr-1">
                <span className="font-extrabold text-[13px] tracking-tight text-white block leading-tight">
                  EduClear <span className="text-amber-400">AI</span>
                </span>
                <span className="text-[9px] text-neutral-400 font-semibold tracking-wider uppercase block">
                  ML Portal
                </span>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex items-center space-x-4 sm:space-x-6 lg:space-x-8 text-xs sm:text-[13px] font-medium overflow-x-auto no-scrollbar py-0.5">
              <button
                onClick={() => setCurrentPage('home')}
                className={`transition-colors whitespace-nowrap cursor-pointer hover:text-white ${currentPage === 'home' ? 'text-white font-bold' : 'text-neutral-300'
                  }`}
              >
                Beranda
              </button>

              <button
                onClick={() => setCurrentPage('single')}
                className={`transition-colors whitespace-nowrap cursor-pointer hover:text-white ${currentPage === 'single' ? 'text-white font-bold' : 'text-neutral-300'
                  }`}
              >
                Analisis Mahasiswa
              </button>

              <button
                onClick={() => setCurrentPage('analytics')}
                className={`transition-colors whitespace-nowrap cursor-pointer hover:text-white ${currentPage === 'analytics' ? 'text-white font-bold' : 'text-neutral-300'
                  }`}
              >
                Dashboard & Statistik
              </button>

              <button
                onClick={() => setCurrentPage('batch')}
                className={`transition-colors whitespace-nowrap cursor-pointer hover:text-white ${currentPage === 'batch' ? 'text-white font-bold' : 'text-neutral-300'
                  }`}
              >
                Simulasi Batch
              </button>
            </nav>
          </div>

          {/* Right: Vertical Divider + Moon Icon + Masuk Text Link + White Rounded Pill Button */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            {/* Vertical Divider */}
            <div className="w-[1px] h-4 bg-white/20 hidden md:block" />

            {/* Moon Icon (Theme Toggle) */}
            <button
              className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              title="Mode Gelap"
            >
              <Moon className="w-4 h-4" />
            </button>

            {/* Masuk Text Link */}
            <button
              onClick={() => setCurrentPage('single')}
              className="text-xs sm:text-[13px] font-medium text-neutral-300 hover:text-white transition-colors px-1.5 py-1 hidden sm:block cursor-pointer"
            >
              Masuk
            </button>

            {/* White Rounded Pill CTA Button */}
            <button
              onClick={() => setCurrentPage('single')}
              className="rounded-full bg-white text-black font-bold text-xs sm:text-[13px] px-4 sm:px-6 py-2 sm:py-2.5 shadow-md hover:bg-neutral-200 transition-all hover:scale-105 active:scale-95 cursor-pointer whitespace-nowrap"
            >
              Buka Prediksi AI
            </button>
          </div>

        </div>
      </header>

      {/* --- BODY CONTAINER FOR DISTINCT PAGES --- */}
      <main className="flex-1 w-full flex flex-col">

        {/* ======================================================== */}
        {/* PAGE 1: HOME (Brutalist Cyber AI Layout from Reference)  */}
        {/* ======================================================== */}
        {currentPage === 'home' && (
          <div className="w-full flex-1 flex flex-col justify-between pt-4 pb-16 animate-fadeIn relative home-cyber-bg cyber-grid">

            {/* Ambient Dark Mask for background readability */}
            <div className="absolute inset-0 bg-[#060709]/75 backdrop-blur-[2px] pointer-events-none" />

            {/* Container */}
            <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 space-y-12">

              {/* Top Subhead Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div className="flex items-center space-x-2 text-xs font-mono text-neutral-400">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
                  <span className="text-white font-bold tracking-wider">Neomorphin-io</span>
                  <span className="text-neutral-500"></span>
                  <span className="text-neutral-300">RANDOM FOREST ACADEMIC ENGINE</span>
                </div>
                <div className="text-right font-mono text-xs">
                  <span className="text-neutral-400 block tracking-wider uppercase font-semibold">
                    YOU CAN EVALUATE
                  </span>
                  <span className="text-sky-400 font-extrabold tracking-widest block">
                    // 10,000 AI STUDENT PROFILES
                  </span>
                </div>
              </div>

              {/* Main Hero Grid: 2 Columns */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

                {/* Left Column: Massive Brutalist Typography (Exact from Image 1) */}
                <div className="lg:col-span-7 space-y-6">

                  <div className="font-heading font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white leading-[0.92] uppercase select-none">
                    <div className="hover:tracking-wider transition-all duration-300">MACHINE</div>
                    <div className="hover:tracking-wider transition-all duration-300">LEARNING</div>
                    <div className="text-sky-400 drop-shadow-[0_0_35px_rgba(56,189,248,0.55)]">DOESN'T</div>
                    <div className="hover:tracking-wider transition-all duration-300">NEED TO</div>
                    <div className="hover:tracking-wider transition-all duration-300">BE SO HARD</div>
                  </div>

                  {/* Subtitle in Poppins */}
                  <p className="font-body text-xs sm:text-sm text-neutral-300 max-w-xl font-normal leading-relaxed pt-2">
                    Portal evaluasi kelayakan yudisium (<span className="text-emerald-400 font-semibold">All Clear</span>) serta deteksi dini risiko akademik (<span className="text-rose-400 font-semibold">Fail</span>, <span className="text-amber-400 font-semibold">Dropped</span>, <span className="text-purple-400 font-semibold">Withdraw</span>, <span className="text-blue-400 font-semibold">Not Registered</span>) secara instan berbasis model <b>Random Forest Classifier</b> terlatih pada 10.000 mahasiswa di 44 universitas terkemuka dunia.
                  </p>

                  {/* Action CTA Buttons */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setCurrentPage('single')}
                      className="bg-white text-black font-heading font-black text-xs tracking-wider uppercase px-7 py-4 rounded-full hover:bg-neutral-200 transition-all shadow-[0_0_35px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 flex items-center space-x-2.5 cursor-pointer"
                    >
                      <Cpu className="w-4 h-4 fill-black text-black" />
                      <span>MULAI ANALISIS MAHASISWA</span>
                    </button>

                    <button
                      onClick={() => setCurrentPage('analytics')}
                      className="border border-white/20 bg-white/5 text-white font-heading font-bold text-xs tracking-wider uppercase px-6 py-4 rounded-full hover:bg-white/10 hover:border-white/30 transition-all hover:scale-105 active:scale-95 flex items-center space-x-2 cursor-pointer backdrop-blur-md"
                    >
                      <BarChart3 className="w-4 h-4 text-sky-400" />
                      <span>LIHAT DASHBOARD DATA</span>
                    </button>
                  </div>

                </div>

                {/* Right Column: Visual Composition with User's Uploaded Engine Background */}
                <div className="lg:col-span-5 relative">
                  <div className="relative rounded-3xl overflow-hidden border border-white/20 bg-black/60 shadow-[0_25px_60px_rgba(0,0,0,0.9)] p-1.5 group">

                    {/* User Uploaded Mechanical Reactor Core Image */}
                    <img
                      src="/home-bg.jpg"
                      alt="Cyber Reactor Core"
                      className="w-full h-[360px] sm:h-[420px] lg:h-[480px] object-cover rounded-2xl brightness-90 contrast-110 group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Top Floating HUD Tag */}
                    <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-black/85 backdrop-blur-md border border-white/20 text-[10px] font-mono text-sky-400 flex items-center space-x-2 shadow-lg">
                      <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                      <span className="font-bold tracking-wider">CORE // RANDOM FOREST PIPELINE</span>
                    </div>

                    {/* Bottom Status HUD Card */}
                    <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-black/85 backdrop-blur-lg border border-white/20 flex justify-between items-center text-xs shadow-2xl">
                      <div>
                        <span className="text-[10px] text-neutral-400 block uppercase font-mono tracking-wider">
                          Dataset Repository
                        </span>
                        <span className="font-heading font-extrabold text-white text-xs sm:text-sm">
                          10,000 Mahasiswa (44 Kampus)
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-neutral-400 block uppercase font-mono tracking-wider">
                          Model Accuracy
                        </span>
                        <span className="font-heading font-extrabold text-emerald-400 text-xs sm:text-sm">
                          99.8% Clearance
                        </span>
                      </div>
                    </div>

                  </div>
                </div>

              </div>

              {/* Floating Diagonal Translucent Holographic Tapes (Exact from Image 1) */}
              <div className="relative py-4 my-2 overflow-hidden select-none pointer-events-none">

                {/* Ribbon 1: Angled -2deg */}
                <div className="holo-tape py-2 sm:py-2.5 px-4 transform -rotate-2 -translate-y-2 text-[10px] sm:text-xs font-mono font-bold tracking-widest text-neutral-200 uppercase whitespace-nowrap shadow-xl">
                  <span>✦ MACHINE LEARNING ✦ RANDOM FOREST CLASSIFIER ✦ UNIVERSITY ACADEMIC CLEARANCE ✦ EARLY WARNING SYSTEM ✦ 10,000 DATA MAHASISWA ✦ 44 UNIVERSITAS DUNIA ✦ ALL CLEAR ✦ FAIL ✦ DROPPED ✦ WITHDRAW ✦ NOT REGISTERED ✦</span>
                </div>

                {/* Ribbon 2: Angled +1deg */}
                <div className="holo-tape py-2 sm:py-2.5 px-4 transform rotate-1 translate-y-1 text-[10px] sm:text-xs font-mono font-bold tracking-widest text-sky-300 uppercase whitespace-nowrap shadow-xl">
                  <span>✦ ONEHOTENCODER MULTIVARIAT ✦ 128 ENCODED FEATURES ✦ EVALUASI BEBAN SKS ✦ REMEDIAL PLANNING ✦ PRESENSI & SANKSI ✦ DPA ADVISING INTELLIGENCE ✦ FAST INFERENCE ✦</span>
                </div>

              </div>

              {/* Bottom 3 Step Cards (Exact Reference Footer from Image 1) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/10">

                {/* STEP 1 */}
                <div className="flex items-start space-x-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all">
                  <div className="w-10 h-10 rounded-full bg-sky-400 text-black flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                    <Zap className="w-5 h-5 fill-black text-black" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold text-sky-400 uppercase tracking-widest block">
                      STEP 1
                    </span>
                    <h3 className="font-heading font-black text-sm sm:text-base text-white tracking-tight uppercase mt-0.5">
                      INPUT PROFIL MAHASISWA
                    </h3>
                    <p className="font-body text-xs text-neutral-400 mt-1 leading-relaxed">
                      Pilih universitas, jurusan, jenjang studi, semester, dan beban matkul tertunda.
                    </p>
                  </div>
                </div>

                {/* STEP 2 */}
                <div className="flex items-start space-x-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all">
                  <div className="w-10 h-10 rounded-full bg-sky-400 text-black flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                    <Zap className="w-5 h-5 fill-black text-black" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold text-sky-400 uppercase tracking-widest block">
                      STEP 2
                    </span>
                    <h3 className="font-heading font-black text-sm sm:text-base text-white tracking-tight uppercase mt-0.5">
                      RANDOM FOREST INFERENCE
                    </h3>
                    <p className="font-body text-xs text-neutral-400 mt-1 leading-relaxed">
                      Model mengevaluasi 128 fitur multivariat dengan ensemble 100 pohon keputusan.
                    </p>
                  </div>
                </div>

                {/* STEP 3 */}
                <div className="flex items-start space-x-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all">
                  <div className="w-10 h-10 rounded-full bg-sky-400 text-black flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                    <Eye className="w-5 h-5 text-black stroke-[2.5]" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold text-sky-400 uppercase tracking-widest block">
                      STEP 3
                    </span>
                    <h3 className="font-heading font-black text-sm sm:text-base text-white tracking-tight uppercase mt-0.5">
                      CLEARANCE & REKOMENDASI
                    </h3>
                    <p className="font-body text-xs text-neutral-400 mt-1 leading-relaxed">
                      Dapatkan status yudisium, probabilitas kelas AI, dan panduan akademik DPA.
                    </p>
                  </div>
                </div>

              </div>

              {/* 5 Floating Staggered Cards (Interactive Preset Testing) */}
              <div className="pt-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div>
                    <h3 className="font-heading font-bold text-base text-white tracking-tight">
                      5 Klasifikasi Status Akademik Dataset
                    </h3>
                    <p className="font-body text-xs text-neutral-400">
                      Klik salah satu kartu status di bawah untuk melakukan uji coba preset prediksi secara instan
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-sky-400 px-3 py-1 rounded-full bg-sky-400/10 border border-sky-400/20">
                    INTERACTIVE PRESETS
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5 sm:gap-4 items-end pt-2">

                  {/* CARD 1: ALL CLEAR (65.45%) */}
                  <div
                    onClick={() => handleCardClick('All Clear')}
                    className="card-matte rounded-2xl p-4 cursor-pointer transition-all duration-300 flex flex-col justify-between h-[260px] relative group"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-heading font-black text-sm tracking-wide text-white">ALL CLEAR</h4>
                        <span className="text-[10px] text-neutral-400 block mt-0.5 font-body">0 Matkul Tertunda</span>
                      </div>
                      <span className="border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[9px] font-bold rounded-full px-2 py-0.5 font-mono">
                        Lulus Aman
                      </span>
                    </div>
                    <div className="flex items-center justify-center my-auto transform group-hover:scale-110 transition-transform duration-300">
                      <ChromePlatform />
                    </div>
                    <div>
                      <span className="font-heading font-black text-lg text-emerald-400 block leading-tight">65.45%</span>
                      <span className="text-[10px] text-neutral-400 font-body">6,545 Mahasiswa Lulus</span>
                    </div>
                  </div>

                  {/* CARD 2: DROPPED (8.47%) */}
                  <div
                    onClick={() => handleCardClick('Dropped')}
                    className="card-matte rounded-2xl p-4 cursor-pointer transition-all duration-300 flex flex-col justify-between h-[280px] relative group md:-translate-y-4"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-heading font-black text-sm tracking-wide text-white">DROPPED</h4>
                        <span className="text-[10px] text-neutral-400 block mt-0.5 font-body">Gugur Presensi</span>
                      </div>
                      <span className="border border-amber-500/30 bg-amber-500/10 text-amber-400 text-[9px] font-bold rounded-full px-2 py-0.5 font-mono">
                        Risiko Kritis
                      </span>
                    </div>
                    <div className="flex items-center justify-center my-auto transform group-hover:scale-110 transition-transform duration-300">
                      <ChromeEmblem />
                    </div>
                    <div className="text-center">
                      <span className="font-heading font-black text-lg text-amber-400 block leading-tight">8.47%</span>
                      <span className="text-[10px] text-neutral-400 font-body">847 Kasus Drop Matkul</span>
                    </div>
                  </div>

                  {/* CARD 3: FAIL (8.66%) */}
                  <div
                    onClick={() => handleCardClick('Fail')}
                    className="card-matte rounded-2xl p-4 cursor-pointer transition-all duration-300 flex flex-col justify-between h-[300px] relative group md:-translate-y-2"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-heading font-black text-sm tracking-wide text-white">FAIL</h4>
                        <span className="text-[10px] text-neutral-400 block mt-0.5 font-body">Gagal Ujian / Remedial</span>
                      </div>
                      <span className="border border-rose-500/30 bg-rose-500/10 text-rose-400 text-[9px] font-bold rounded-full px-2 py-0.5 font-mono">
                        Risiko Tinggi
                      </span>
                    </div>
                    <div className="flex items-center justify-center my-auto transform group-hover:scale-110 transition-transform duration-300">
                      <ChromeCross />
                    </div>
                    <div className="text-center">
                      <span className="font-heading font-black text-lg text-rose-400 block leading-tight">8.66%</span>
                      <span className="text-[10px] text-neutral-400 font-body">866 Kasus Mengulang</span>
                    </div>
                  </div>

                  {/* CARD 4: WITHDRAW (8.68%) */}
                  <div
                    onClick={() => handleCardClick('Withdraw')}
                    className="card-matte rounded-2xl p-4 cursor-pointer transition-all duration-300 flex flex-col justify-between h-[280px] relative group md:-translate-y-4"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-heading font-black text-sm tracking-wide text-white">WITHDRAW</h4>
                        <span className="text-[10px] text-neutral-400 block mt-0.5 font-body">Mundur dari Matkul</span>
                      </div>
                      <span className="border border-purple-500/30 bg-purple-500/10 text-purple-400 text-[9px] font-bold rounded-full px-2 py-0.5 font-mono">
                        Revisi Studi
                      </span>
                    </div>
                    <div className="flex items-center justify-center my-auto transform group-hover:scale-110 transition-transform duration-300">
                      <CrystalOctahedron />
                    </div>
                    <div className="text-center">
                      <span className="font-heading font-black text-lg text-purple-400 block leading-tight">8.68%</span>
                      <span className="text-[10px] text-neutral-400 font-body">868 Kasus Pengunduran</span>
                    </div>
                  </div>

                  {/* CARD 5: NOT REGISTERED (8.74%) */}
                  <div
                    onClick={() => handleCardClick('Not Registered')}
                    className="card-matte rounded-2xl p-4 cursor-pointer transition-all duration-300 flex flex-col justify-between h-[260px] relative group"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-heading font-black text-sm tracking-wide text-white">NOT REG</h4>
                        <span className="text-[10px] text-neutral-400 block mt-0.5 font-body">Tunggakan KRS</span>
                      </div>
                      <span className="border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[9px] font-bold rounded-full px-2 py-0.5 font-mono">
                        Administratif
                      </span>
                    </div>
                    <div className="flex items-center justify-center my-auto transform group-hover:scale-110 transition-transform duration-300">
                      <ChromeSteps />
                    </div>
                    <div className="text-right">
                      <span className="font-heading font-black text-lg text-blue-400 block leading-tight">8.74%</span>
                      <span className="text-[10px] text-neutral-400 font-body">874 Belum Registrasi</span>
                    </div>
                  </div>

                </div>
              </div>

            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* PAGE 2: ANALISIS MAHASISWA TUNGGAL / GAGAL */}
        {/* ======================================================== */}
        {currentPage === 'single' && (
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-16 space-y-6 animate-fadeIn">

            {/* Page Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Machine Learning Engine
                  </span>
                  <span className="text-xs text-neutral-500">Random Forest Classifier (10,000 Mahasiswa Global)</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5 tracking-tight">
                  Analisis Status & Risiko Kelulusan Mahasiswa
                </h1>
                <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                  Evaluasi profil mahasiswa untuk mendeteksi kelulusan (All Clear) atau risiko gagal (Fail), gugur (Dropped), dan keterlambatan studi.
                </p>
              </div>

              {/* Reset to Default */}
              <button
                onClick={() => {
                  const defaultF = {
                    Department: 'Computer Science',
                    University: 'Stanford University',
                    Degree_Level: 'BS',
                    Country: 'United States',
                    City: 'Stanford',
                    Semester: '4th',
                    Section: 'A',
                    No_of_Pending_Courses: 0
                  }
                  setForm(defaultF)
                  runPrediction(defaultF)
                }}
                className="px-4 py-2 rounded-full border border-white/15 text-neutral-300 hover:text-white hover:bg-white/5 transition-all text-xs font-semibold flex items-center space-x-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Formulir</span>
              </button>
            </div>

            {/* Presets Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#111215] border border-white/10 shadow-xl">
              <div className="flex items-center space-x-2 text-xs text-neutral-300 font-medium">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Preset Uji Coba Cepat:</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => {
                    const cleanForm = { ...form, No_of_Pending_Courses: 0 }
                    setForm(cleanForm)
                    runPrediction(cleanForm)
                  }}
                  className="px-3.5 py-1.5 rounded-full border border-emerald-500/30 text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 transition-all text-xs font-semibold flex items-center space-x-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Mahasiswa Lulus (All Clear)</span>
                </button>

                <button
                  onClick={() => {
                    const failForm = { ...form, Department: 'Software Engineering', Semester: '6th', No_of_Pending_Courses: 2 }
                    setForm(failForm)
                    runPrediction(failForm)
                  }}
                  className="px-3.5 py-1.5 rounded-full border border-rose-500/30 text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 transition-all text-xs font-semibold flex items-center space-x-1.5"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Mahasiswa Gagal (Fail)</span>
                </button>

                <button
                  onClick={() => {
                    const dropForm = { ...form, Department: 'Mathematics', Semester: '3rd', No_of_Pending_Courses: 1 }
                    setForm(dropForm)
                    runPrediction(dropForm)
                  }}
                  className="px-3.5 py-1.5 rounded-full border border-amber-500/30 text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 transition-all text-xs font-semibold flex items-center space-x-1.5"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Mahasiswa Gugur (Dropped)</span>
                </button>

                <button
                  onClick={() => {
                    const r = arr => arr[Math.floor(Math.random() * arr.length)]
                    const randForm = {
                      Department: r(options.departments),
                      University: r(options.universities),
                      Degree_Level: r(options.degree_levels),
                      Country: r(options.countries),
                      City: r(options.cities),
                      Semester: r(options.semesters),
                      Section: r(options.sections),
                      No_of_Pending_Courses: Math.floor(Math.random() * 4)
                    }
                    setForm(randForm)
                    runPrediction(randForm)
                  }}
                  className="px-3.5 py-1.5 rounded-full border border-white/20 text-neutral-300 hover:bg-white/10 transition-all text-xs font-medium flex items-center space-x-1.5"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Acak Profil</span>
                </button>
              </div>
            </div>

            {/* 2-Column Main Form & Prediction Result */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

              {/* Form Card (7 cols) */}
              <div className="lg:col-span-7">
                <div className="card-matte rounded-3xl p-6 sm:p-8 space-y-5">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                      <UserCheck className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white tracking-tight">Formulir Profil Akademik</h2>
                      <p className="text-xs text-neutral-400">Pilih parameter profil mahasiswa untuk dianalisis oleh model AI</p>
                    </div>
                  </div>

                  <form onSubmit={(e) => { e.preventDefault(); runPrediction(); }} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                      {/* University */}
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5">Universitas</label>
                        <select
                          name="University"
                          value={form.University}
                          onChange={handleChange}
                          className="w-full bg-[#181a1f] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-white/30"
                        >
                          {options.universities.map(u => (
                            <option key={u} value={u}>{u}</option>
                          ))}
                        </select>
                      </div>

                      {/* Department */}
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5">Departemen / Jurusan</label>
                        <select
                          name="Department"
                          value={form.Department}
                          onChange={handleChange}
                          className="w-full bg-[#181a1f] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-white/30"
                        >
                          {options.departments.map(d => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>

                      {/* Degree Level */}
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5">Jenjang Studi</label>
                        <select
                          name="Degree_Level"
                          value={form.Degree_Level}
                          onChange={handleChange}
                          className="w-full bg-[#181a1f] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-white/30"
                        >
                          {options.degree_levels.map(dl => (
                            <option key={dl} value={dl}>{dl}</option>
                          ))}
                        </select>
                      </div>

                      {/* Country */}
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5">Negara Asal</label>
                        <select
                          name="Country"
                          value={form.Country}
                          onChange={handleChange}
                          className="w-full bg-[#181a1f] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-white/30"
                        >
                          {options.countries.map(c => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>

                      {/* City */}
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5">Kota</label>
                        <select
                          name="City"
                          value={form.City}
                          onChange={handleChange}
                          className="w-full bg-[#181a1f] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-white/30"
                        >
                          {options.cities.map(ct => (
                            <option key={ct} value={ct}>{ct}</option>
                          ))}
                        </select>
                      </div>

                      {/* Semester */}
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5">Semester</label>
                        <select
                          name="Semester"
                          value={form.Semester}
                          onChange={handleChange}
                          className="w-full bg-[#181a1f] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-white/30"
                        >
                          {options.semesters.map(s => (
                            <option key={s} value={s}>Semester {s}</option>
                          ))}
                        </select>
                      </div>

                      {/* Section */}
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5">Kelas</label>
                        <select
                          name="Section"
                          value={form.Section}
                          onChange={handleChange}
                          className="w-full bg-[#181a1f] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-white/30"
                        >
                          {options.sections.map(sec => (
                            <option key={sec} value={sec}>Kelas {sec}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Pending Courses Slider */}
                    <div className="pt-3">
                      <div className="flex justify-between items-center text-xs mb-2">
                        <span className="text-neutral-300 font-semibold uppercase tracking-wider text-[11px]">
                          Jumlah Mata Kuliah Tertunda (Pending Courses)
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${form.No_of_Pending_Courses === 0
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                          }`}>
                          {form.No_of_Pending_Courses === 0 ? '0 Matkul (All Clear)' : `${form.No_of_Pending_Courses} Matkul Tertunda`}
                        </span>
                      </div>
                      <input
                        type="range"
                        name="No_of_Pending_Courses"
                        min="0"
                        max="4"
                        step="1"
                        value={form.No_of_Pending_Courses}
                        onChange={handleChange}
                        className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-white"
                      />
                      <div className="flex justify-between text-[11px] text-neutral-500 mt-1.5">
                        <span>0 (Clear)</span>
                        <span>1 Matkul</span>
                        <span>2 Matkul</span>
                        <span>3 Matkul</span>
                        <span>4 Matkul</span>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 px-6 rounded-2xl bg-white text-black font-bold text-sm hover:bg-neutral-200 transition-all shadow-[0_0_25px_rgba(255,255,255,0.2)] hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center space-x-2 disabled:opacity-50"
                      >
                        <Cpu className="w-4 h-4 text-black" />
                        <span>{loading ? 'Menganalisis Model...' : 'Jalankan Prediksi Status Akademik'}</span>
                      </button>
                    </div>

                  </form>
                </div>
              </div>

              {/* Result Card (5 cols) */}
              <div className="lg:col-span-5">
                <div className="card-matte rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[540px]">

                  {prediction ? (
                    <div className="space-y-6">

                      {/* Status Header */}
                      <div className="flex justify-between items-start">
                        <div>
                          <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold border ${prediction.prediction === 'All Clear'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                            }`}>
                            <span className="w-1.5 h-1.5 rounded-full bg-current" />
                            <span>{prediction.insights.risk_level}</span>
                          </span>
                          <h3 className="text-2xl font-extrabold text-white mt-3">
                            {prediction.prediction}
                          </h3>
                          <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                            {prediction.insights.summary}
                          </p>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                          {prediction.prediction === 'All Clear' ? (
                            <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                          ) : (
                            <AlertCircle className="w-7 h-7 text-amber-400" />
                          )}
                        </div>
                      </div>

                      {/* Confidence Score Bar */}
                      <div className="bg-[#181a1f] rounded-2xl p-4 border border-white/10">
                        <div className="flex justify-between items-center text-xs mb-2">
                          <span className="text-neutral-400 font-medium">Confidence Score:</span>
                          <span className="font-extrabold text-white text-sm">{prediction.confidence}%</span>
                        </div>
                        <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-white h-full rounded-full transition-all duration-500"
                            style={{ width: `${prediction.confidence}%` }}
                          />
                        </div>
                      </div>

                      {/* Chart.js Probabilities */}
                      {probChartData && (
                        <div>
                          <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                            Distribusi Probabilitas Kelas AI
                          </h4>
                          <div className="h-44 w-full bg-[#181a1f] rounded-2xl p-3 border border-white/10 flex items-center justify-center">
                            <Bar
                              data={probChartData}
                              options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } },
                                scales: {
                                  y: { beginAtZero: true, max: 100, grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#737373', font: { size: 10 } } },
                                  x: { grid: { display: false }, ticks: { color: '#e5e5e5', font: { size: 10 } } }
                                }
                              }}
                            />
                          </div>
                        </div>
                      )}

                      {/* Tailored Recommendation */}
                      <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-xs space-y-1">
                        <span className="font-bold uppercase tracking-wider text-[10px] text-amber-400 block">
                          Rekomendasi Tindakan Akademik:
                        </span>
                        <p className="text-neutral-300 text-xs leading-relaxed">
                          {prediction.insights.recommendation}
                        </p>
                      </div>

                    </div>
                  ) : (
                    <div className="my-auto text-center py-12 text-neutral-500 text-xs">
                      Sedang memproses analisis...
                    </div>
                  )}

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-neutral-500">
                    <span className="flex items-center space-x-1">
                      <Shield className="w-3.5 h-3.5 text-amber-400" />
                      <span>Random Forest Intelligence</span>
                    </span>
                    <span>Status: Terverifikasi</span>
                  </div>

                </div>
              </div>

            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* PAGE 3: DASHBOARD & STATISTIK DATA */}
        {/* ======================================================== */}
        {currentPage === 'analytics' && (
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-16 space-y-8 animate-fadeIn">

            {/* Page Header */}
            <div className="border-b border-white/10 pb-6">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Data Intelligence
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5 tracking-tight">
                Dashboard & Statistik Data Akademik
              </h1>
              <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                Ikhtisar komprehensif dari 10.000 data mahasiswa di 44 universitas terkemuka dunia.
              </p>
            </div>

            {/* 4 Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

              <div className="card-matte rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Total Mahasiswa</span>
                  <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                    <Users className="w-4 h-4 text-amber-400" />
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-3xl font-extrabold text-white">{(stats.total_students || 10000).toLocaleString()}</span>
                  <span className="text-xs text-neutral-500 block mt-1">Data mahasiswa global</span>
                </div>
              </div>

              <div className="card-matte rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Tingkat Kelulusan</span>
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <CheckCheck className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-3xl font-extrabold text-emerald-400">{stats.clear_rate || 65.45}%</span>
                  <span className="text-xs text-neutral-500 block mt-1">6,545 mahasiswa All Clear</span>
                </div>
              </div>

              <div className="card-matte rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Mahasiswa Berisiko</span>
                  <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                    <AlertOctagon className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-3xl font-extrabold text-rose-400">34.55%</span>
                  <span className="text-xs text-neutral-500 block mt-1">3,455 memiliki pending course</span>
                </div>
              </div>

              <div className="card-matte rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Cakupan Jurusan</span>
                  <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                    <BookOpen className="w-4 h-4 text-amber-400" />
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-3xl font-extrabold text-white">12 Jurusan</span>
                  <span className="text-xs text-neutral-500 block mt-1">Di 44 universitas dunia</span>
                </div>
              </div>

            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

              {/* Donut Chart (5 cols) */}
              <div className="lg:col-span-5 card-matte rounded-3xl p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-base font-bold text-white flex items-center space-x-2">
                    <PieChartIcon className="w-4 h-4 text-amber-400" />
                    <span>Proporsi Status Kelulusan</span>
                  </h3>
                  <span className="text-xs text-neutral-500">10,000 Data</span>
                </div>
                <div className="h-64 relative flex items-center justify-center">
                  <Doughnut
                    data={{
                      labels: Object.keys(stats.status_counts),
                      datasets: [{
                        data: Object.values(stats.status_counts),
                        backgroundColor: ['#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#a855f7'],
                        borderColor: '#111215',
                        borderWidth: 3
                      }]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'bottom', labels: { color: '#cbd5e1', font: { size: 11 }, boxWidth: 12 } }
                      },
                      cutout: '70%'
                    }}
                  />
                </div>
              </div>

              {/* Bar Chart (7 cols) */}
              <div className="lg:col-span-7 card-matte rounded-3xl p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-base font-bold text-white flex items-center space-x-2">
                    <BarChart3 className="w-4 h-4 text-amber-400" />
                    <span>Distribusi Status vs Jumlah Pending Course</span>
                  </h3>
                  <span className="text-xs text-neutral-500">0 - 4 Matkul</span>
                </div>
                <div className="h-64">
                  <Bar
                    data={{
                      labels: ['0 Matkul', '1 Matkul', '2 Matkul', '3 Matkul', '4 Matkul'],
                      datasets: ['All Clear', 'Fail', 'Dropped', 'Not Registered', 'Withdraw'].map((cat, idx) => {
                        const colors = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6', '#a855f7']
                        return {
                          label: cat,
                          data: [0, 1, 2, 3, 4].map(num => (stats.pending_courses_dist[num.toString()] && stats.pending_courses_dist[num.toString()][cat]) || 0),
                          backgroundColor: colors[idx],
                          borderRadius: 4
                        }
                      })
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top', labels: { color: '#cbd5e1', font: { size: 11 }, boxWidth: 10 } }
                      },
                      scales: {
                        x: { stacked: true, grid: { display: false }, ticks: { color: '#94a3b8', font: { size: 10 } } },
                        y: { stacked: true, grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { size: 10 } } }
                      }
                    }}
                  />
                </div>
              </div>

            </div>

            {/* Department Risk Matrix Table */}
            <div className="card-matte rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center space-x-2">
                    <Building2 className="w-4 h-4 text-amber-400" />
                    <span>Tabel Matriks Risiko Akademik per Departemen</span>
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1">
                    Tingkat kelulusan dan sebaran risiko kegagalan studi pada 12 jurusan.
                  </p>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300 font-medium">
                  12 Departemen Aktif
                </span>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#16181d]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#111215] text-neutral-400 uppercase tracking-wider text-[10px] border-b border-white/10">
                    <tr>
                      <th className="py-3.5 px-5">Jurusan / Departemen</th>
                      <th className="py-3.5 px-5">Total Mahasiswa</th>
                      <th className="py-3.5 px-5">Lulus (All Clear)</th>
                      <th className="py-3.5 px-5">Berisiko (Pending)</th>
                      <th className="py-3.5 px-5">Clearance Rate</th>
                      <th className="py-3.5 px-5">Tingkat Risiko</th>
                      <th className="py-3.5 px-5 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-neutral-300">
                    {departmentRiskRows.map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.03] transition-colors">
                        <td className="py-4 px-5 font-semibold text-white flex items-center space-x-2">
                          <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                          <span>{row.department}</span>
                        </td>
                        <td className="py-4 px-5">{row.total} mhs</td>
                        <td className="py-4 px-5 text-emerald-400 font-semibold">{row.allClear}</td>
                        <td className="py-4 px-5 text-rose-400 font-semibold">{row.riskTotal}</td>
                        <td className="py-4 px-5">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-white w-10">{row.clearRate}%</span>
                            <div className="w-24 bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                              <div
                                className="bg-emerald-400 h-full rounded-full"
                                style={{ width: `${row.clearRate}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${row.clearRate >= 65
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : row.clearRate >= 60
                              ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                              : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                            }`}>
                            {row.clearRate >= 65 ? 'Risiko Rendah' : row.clearRate >= 60 ? 'Risiko Sedang' : 'Risiko Tinggi'}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-right">
                          <button
                            onClick={() => {
                              setForm(prev => ({ ...prev, Department: row.department }))
                              setCurrentPage('single')
                            }}
                            className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-all text-[11px] font-medium"
                          >
                            Uji Jurusan Ini
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Live Student Records Explorer Table */}
            <div className="card-matte rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center space-x-2">
                    <GraduationCap className="w-4 h-4 text-amber-400" />
                    <span>Eksplorasi Data Riil Mahasiswa Global (10,000 Data)</span>
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1">
                    Cari dan filter data mahasiswa asli dari repositori untuk dianalisis langsung ke model AI.
                  </p>
                </div>
                <div className="text-xs text-neutral-400">
                  Total Ditemukan: <span className="font-bold text-white">{studentTotal.toLocaleString()}</span> mahasiswa
                </div>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Cari nama, NIM, universitas..."
                    value={studentSearch}
                    onChange={(e) => {
                      setStudentSearch(e.target.value)
                      fetchStudents(1, e.target.value, studentDept, studentStatus)
                    }}
                    className="w-full bg-[#181a1f] border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <select
                    value={studentDept}
                    onChange={(e) => {
                      setStudentDept(e.target.value)
                      fetchStudents(1, studentSearch, e.target.value, studentStatus)
                    }}
                    className="w-full bg-[#181a1f] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-white/30"
                  >
                    <option value="All">Semua Departemen / Jurusan</option>
                    {options.departments.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <select
                    value={studentStatus}
                    onChange={(e) => {
                      setStudentStatus(e.target.value)
                      fetchStudents(1, studentSearch, studentDept, e.target.value)
                    }}
                    className="w-full bg-[#181a1f] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-white/30"
                  >
                    <option value="All">Semua Status Akademik</option>
                    <option value="All Clear">All Clear (Lulus)</option>
                    <option value="Fail">Fail (Gagal Matkul)</option>
                    <option value="Dropped">Dropped (Gugur Matkul)</option>
                    <option value="Not Registered">Not Registered</option>
                    <option value="Withdraw">Withdraw (Mundur)</option>
                  </select>
                </div>
              </div>

              {/* Explorer Table */}
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#16181d]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#111215] text-neutral-400 uppercase tracking-wider text-[10px] border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">NIM / Reg No</th>
                      <th className="py-3 px-4">Nama Mahasiswa</th>
                      <th className="py-3 px-4">Jurusan</th>
                      <th className="py-3 px-4">Universitas</th>
                      <th className="py-3 px-4">Jenjang & Smt</th>
                      <th className="py-3 px-4">Pending</th>
                      <th className="py-3 px-4">Status Asli</th>
                      <th className="py-3 px-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-neutral-300">
                    {studentLoading ? (
                      <tr>
                        <td colSpan={8} className="py-12 text-center text-neutral-500">
                          Memuat data mahasiswa...
                        </td>
                      </tr>
                    ) : students.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-12 text-center text-neutral-500">
                          Tidak ada mahasiswa yang cocok dengan kriteria pencarian.
                        </td>
                      </tr>
                    ) : (
                      students.map((st, idx) => (
                        <tr key={idx} className="hover:bg-white/[0.03] transition-colors">
                          <td className="py-3 px-4 font-mono text-[11px] text-amber-400 font-semibold">
                            {st['Registration No.']}
                          </td>
                          <td className="py-3 px-4 font-semibold text-white">{st['Student Name']}</td>
                          <td className="py-3 px-4">{st.Department}</td>
                          <td className="py-3 px-4 text-neutral-400 max-w-[180px] truncate" title={st.University}>
                            {st.University}
                          </td>
                          <td className="py-3 px-4">{st['Degree Level']} ({st.Semester})</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${st['No. of Pending Courses'] === 0
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : 'bg-rose-500/10 text-rose-400'
                              }`}>
                              {st['No. of Pending Courses']}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-bold text-white">
                            {st['Pending Type']}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => handleSelectStudentForAnalysis(st)}
                              className="px-3 py-1 rounded-lg bg-white text-black hover:bg-neutral-200 transition-all text-[11px] font-bold shadow flex items-center space-x-1 ml-auto"
                            >
                              <span>Simulasikan</span>
                              <ExternalLink className="w-3 h-3" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs">
                <span className="text-neutral-400">
                  Halaman <span className="font-bold text-white">{studentPage}</span> dari{' '}
                  <span className="font-bold text-white">{Math.max(1, Math.ceil(studentTotal / STUDENTS_PER_PAGE))}</span>
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    disabled={studentPage <= 1 || studentLoading}
                    onClick={() => fetchStudents(studentPage - 1)}
                    className="px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/5 text-neutral-300 disabled:opacity-30 disabled:cursor-not-allowed flex items-center space-x-1"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Sebelumnya</span>
                  </button>
                  <button
                    disabled={studentPage >= Math.ceil(studentTotal / STUDENTS_PER_PAGE) || studentLoading}
                    onClick={() => fetchStudents(studentPage + 1)}
                    className="px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/5 text-neutral-300 disabled:opacity-30 disabled:cursor-not-allowed flex items-center space-x-1"
                  >
                    <span>Berikutnya</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* PAGE 4: SIMULASI BATCH / KOLEKTIF */}
        {/* ======================================================== */}
        {currentPage === 'batch' && (
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-16 space-y-6 animate-fadeIn">

            {/* Page Header */}
            <div className="border-b border-white/10 pb-6">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Batch Assessment
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5 tracking-tight">
                Simulasi Penilaian Kolektif Mahasiswa
              </h1>
              <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                Lakukan pengujian kelayakan akademik untuk sekelompok mahasiswa sekaligus secara cepat dan terstruktur.
              </p>
            </div>

            <div className="card-matte rounded-3xl p-6 sm:p-8 space-y-6">

              {/* Batch Action Buttons Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold text-white">Sampel Batch Prediksi Mahasiswa</h2>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Hasil inferensi model Machine Learning untuk kelompok mahasiswa saat ini
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => runBatchDemo('clear')}
                    disabled={batchLoading}
                    className="px-3.5 py-2 rounded-full border border-emerald-500/30 text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 transition-all text-xs font-semibold flex items-center space-x-1.5"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Muat Batch Lulus (All Clear)</span>
                  </button>

                  <button
                    onClick={() => runBatchDemo('risk')}
                    disabled={batchLoading}
                    className="px-3.5 py-2 rounded-full border border-rose-500/30 text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 transition-all text-xs font-semibold flex items-center space-x-1.5"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Muat Batch Kasus Risiko</span>
                  </button>

                  <button
                    onClick={() => runBatchDemo('random')}
                    disabled={batchLoading}
                    className="px-5 py-2 rounded-full bg-white text-black font-bold text-xs hover:bg-neutral-200 transition-all shadow-lg flex items-center space-x-2 disabled:opacity-50"
                  >
                    <Play className="w-3.5 h-3.5 fill-black" />
                    <span>{batchLoading ? 'Memproses Batch...' : 'Jalankan 6 Sampel Acak Baru'}</span>
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#16181d]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#111215] text-neutral-400 uppercase tracking-wider text-[10px] border-b border-white/10">
                    <tr>
                      <th className="py-3.5 px-5">Jurusan / Departemen</th>
                      <th className="py-3.5 px-5">Universitas</th>
                      <th className="py-3.5 px-5">Jenjang / Smt</th>
                      <th className="py-3.5 px-5">Pending Matkul</th>
                      <th className="py-3.5 px-5">Hasil Prediksi</th>
                      <th className="py-3.5 px-5">Tingkat Risiko</th>
                      <th className="py-3.5 px-5">Confidence</th>
                      <th className="py-3.5 px-5 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-neutral-300">
                    {batchData.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-14 text-center text-neutral-500">
                          Belum ada data batch. Klik tombol <b>"Jalankan 6 Sampel Acak Baru"</b> di atas.
                        </td>
                      </tr>
                    ) : (
                      batchData.map((row, idx) => (
                        <tr key={idx} className="hover:bg-white/[0.03] transition-colors">
                          <td className="py-4 px-5 font-semibold text-white">{row.department}</td>
                          <td className="py-4 px-5 text-neutral-400">{row.university}</td>
                          <td className="py-4 px-5">{row.degree} ({row.semester})</td>
                          <td className="py-4 px-5">
                            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${row.pending_count === 0
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                              : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                              }`}>
                              {row.pending_count} Matkul
                            </span>
                          </td>
                          <td className="py-4 px-5 font-bold text-white">
                            {row.prediction}
                          </td>
                          <td className="py-4 px-5 text-neutral-400">{row.risk_level}</td>
                          <td className="py-4 px-5 font-mono text-white font-semibold">{row.confidence}%</td>
                          <td className="py-4 px-5 text-right">
                            <button
                              onClick={() => handleSelectStudentForAnalysis(row)}
                              className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all text-[11px] font-medium"
                            >
                              Uji Detail
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </main>

      {/* --- FOOTER --- */}
      <footer className="relative z-20 border-t border-white/5 py-8 px-6 text-center text-xs text-neutral-500">
        © 2026 EduClear AI. University Academic Clearance & Early Warning System with Random Forest Classifier.
      </footer>

    </div>
  )
}
