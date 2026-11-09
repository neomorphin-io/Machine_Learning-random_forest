import React, { useState, useEffect } from 'react'
import {
  GraduationCap,
  UserCheck,
  BarChart3,
  Layers,
  Sparkles,
  Check,
  X,
  AlertTriangle,
  Shuffle,
  FileText,
  Shield,
  ShieldAlert,
  CheckCircle2,
  Clock,
  HelpCircle,
  AlertCircle,
  Play,
  Cpu,
  Info,
  Users,
  CheckCheck,
  AlertOctagon,
  BookOpen,
  PieChart as PieChartIcon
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

export default function App() {
  const [activeTab, setActiveTab] = useState('single')
  const [meta, setMeta] = useState(null)
  const [loading, setLoading] = useState(false)

  // Form State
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

  // Prediction Result State
  const [prediction, setPrediction] = useState(null)

  // Batch Result State
  const [batchData, setBatchData] = useState([])
  const [batchLoading, setBatchLoading] = useState(false)

  // Fetch Meta on mount
  useEffect(() => {
    fetch('/api/meta')
      .then(res => res.json())
      .then(data => {
        setMeta(data)
        // Set default form values from data if available
        if (data.options) {
          setForm(prev => ({
            ...prev,
            Department: data.options.departments[0] || prev.Department,
            University: data.options.universities[0] || prev.University,
            Country: data.options.countries[0] || prev.Country,
            City: data.options.cities[0] || prev.City
          }))
        }
      })
      .catch(err => console.error("Error fetching meta:", err))
  }, [])

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: name === 'No_of_Pending_Courses' ? parseInt(value) : value
    }))
  }

  // Run Prediction
  const handlePredict = async (customForm = null) => {
    setLoading(true)
    const payload = customForm || form
    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const data = await res.json()
      setPrediction(data)
    } catch (err) {
      console.error("Prediction failed:", err)
    } finally {
      setLoading(false)
    }
  }

  // Presets
  const applyPreset = (type) => {
    let newForm = { ...form }
    if (type === 'clean') {
      newForm = {
        ...form,
        Department: 'Computer Science',
        University: 'Stanford University',
        Degree_Level: 'BS',
        Country: 'United States',
        City: 'Stanford',
        Semester: '4th',
        Section: 'A',
        No_of_Pending_Courses: 0
      }
    } else if (type === 'fail') {
      newForm = {
        ...form,
        Department: 'Software Engineering',
        University: 'National University of Sciences and Technology (NUST)',
        Degree_Level: 'BS',
        Country: 'Pakistan',
        City: 'Rawalpindi',
        Semester: '6th',
        Section: 'B',
        No_of_Pending_Courses: 2
      }
    } else if (type === 'dropped') {
      newForm = {
        ...form,
        Department: 'Mathematics',
        University: 'Massachusetts Institute of Technology (MIT)',
        Degree_Level: 'MS',
        Country: 'United States',
        City: 'Cambridge',
        Semester: '3rd',
        Section: 'C',
        No_of_Pending_Courses: 1
      }
    } else if (type === 'random' && meta) {
      const r = arr => arr[Math.floor(Math.random() * arr.length)]
      newForm = {
        Department: r(meta.options.departments),
        University: r(meta.options.universities),
        Degree_Level: r(meta.options.degree_levels),
        Country: r(meta.options.countries),
        City: r(meta.options.cities),
        Semester: r(meta.options.semesters),
        Section: r(meta.options.sections),
        No_of_Pending_Courses: Math.floor(Math.random() * 4)
      }
    }
    setForm(newForm)
    handlePredict(newForm)
  }

  // Run Batch Demo
  const runBatchDemo = async () => {
    setBatchLoading(true)
    const sampleRecords = [
      { Department: 'Computer Science', University: 'Stanford University', Degree_Level: 'BS', Country: 'United States', City: 'Stanford', Semester: '2nd', Section: 'A', No_of_Pending_Courses: 0 },
      { Department: 'Software Engineering', University: 'National University of Sciences and Technology (NUST)', Degree_Level: 'BS', Country: 'Pakistan', City: 'Rawalpindi', Semester: '5th', Section: 'B', No_of_Pending_Courses: 2 },
      { Department: 'Psychology', University: 'UNSW Sydney', Degree_Level: 'BS', Country: 'Australia', City: 'Canberra', Semester: '1st', Section: 'B', No_of_Pending_Courses: 0 },
      { Department: 'Mathematics', University: 'Massachusetts Institute of Technology (MIT)', Degree_Level: 'MS', Country: 'United States', City: 'Cambridge', Semester: '4th', Section: 'C', No_of_Pending_Courses: 1 },
      { Department: 'Data Analytics', University: 'University of Waterloo', Degree_Level: 'Mphil', Country: 'Canada', City: 'Montreal', Semester: '6th', Section: 'B', No_of_Pending_Courses: 3 }
    ]

    try {
      const res = await fetch('/api/predict-batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sampleRecords)
      })
      const data = await res.json()
      setBatchData(data.data)
    } catch (err) {
      console.error("Batch prediction failed:", err)
    } finally {
      setBatchLoading(false)
    }
  }

  // Get status color styling
  const getColorStyles = (color) => {
    switch (color) {
      case 'green':
        return {
          badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
          dot: 'bg-emerald-400',
          iconBg: 'bg-emerald-500/20 text-emerald-400',
          rec: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200',
          bar: 'bg-emerald-500'
        }
      case 'red':
        return {
          badge: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
          dot: 'bg-rose-400',
          iconBg: 'bg-rose-500/20 text-rose-400',
          rec: 'bg-rose-500/10 border-rose-500/30 text-rose-200',
          bar: 'bg-rose-500'
        }
      case 'amber':
        return {
          badge: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
          dot: 'bg-amber-400',
          iconBg: 'bg-amber-500/20 text-amber-400',
          rec: 'bg-amber-500/10 border-amber-500/30 text-amber-200',
          bar: 'bg-amber-500'
        }
      case 'purple':
        return {
          badge: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
          dot: 'bg-purple-400',
          iconBg: 'bg-purple-500/20 text-purple-400',
          rec: 'bg-purple-500/10 border-purple-500/30 text-purple-200',
          bar: 'bg-purple-500'
        }
      default:
        return {
          badge: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
          dot: 'bg-blue-400',
          iconBg: 'bg-blue-500/20 text-blue-400',
          rec: 'bg-blue-500/10 border-blue-500/30 text-blue-200',
          bar: 'bg-blue-500'
        }
    }
  }

  // Probability Chart Config
  const probChartData = prediction?.probabilities ? {
    labels: Object.keys(prediction.probabilities),
    datasets: [{
      label: 'Probabilitas (%)',
      data: Object.values(prediction.probabilities),
      backgroundColor: [
        'rgba(16, 185, 129, 0.75)',
        'rgba(245, 158, 11, 0.75)',
        'rgba(239, 68, 68, 0.75)',
        'rgba(59, 130, 246, 0.75)',
        'rgba(168, 85, 247, 0.75)'
      ],
      borderColor: ['#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#a855f7'],
      borderWidth: 1.5,
      borderRadius: 6
    }]
  } : null

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      
      {/* NAVBAR */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">EduClear AI</span>
                <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  React + Tailwind
                </span>
              </div>
              <p className="text-xs text-slate-400">University Academic Clearance & Early Warning Intelligence</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-6 text-sm">
            <div className="flex items-center space-x-2 bg-slate-800/60 px-3 py-1.5 rounded-lg border border-slate-700/50">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-xs font-medium text-slate-300">Model Engine: Random Forest</span>
            </div>
            <div className="text-xs text-slate-400">
              Clearance Rate: <span className="font-bold text-emerald-400">{meta?.stats?.clear_rate || '65.5'}%</span>
            </div>
          </div>
        </div>
      </header>

      {/* TAB NAVIGATION */}
      <div className="border-b border-slate-800 bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('single')}
              className={`py-3.5 px-1 text-sm font-semibold flex items-center space-x-2 border-b-2 transition-all ${
                activeTab === 'single'
                  ? 'border-indigo-500 text-indigo-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Analisis Mahasiswa Tunggal</span>
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`py-3.5 px-1 text-sm font-medium flex items-center space-x-2 border-b-2 transition-all ${
                activeTab === 'analytics'
                  ? 'border-indigo-500 text-indigo-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Dashboard & Statistik Data</span>
            </button>
            <button
              onClick={() => setActiveTab('batch')}
              className={`py-3.5 px-1 text-sm font-medium flex items-center space-x-2 border-b-2 transition-all ${
                activeTab === 'batch'
                  ? 'border-indigo-500 text-indigo-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Simulasi Batch / Kolektif</span>
            </button>
          </nav>
        </div>
      </div>

      {/* MAIN BODY */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* TAB 1: SINGLE PREDICTION */}
        {activeTab === 'single' && (
          <div className="space-y-6">
            
            {/* Action Presets */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center space-x-2 text-sm text-slate-300 font-medium">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Preset Uji Coba Cepat:</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => applyPreset('clean')}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all flex items-center space-x-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Mahasiswa Lulus (All Clear)</span>
                </button>
                <button
                  onClick={() => applyPreset('fail')}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20 transition-all flex items-center space-x-1.5"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Mahasiswa Gagal (Fail)</span>
                </button>
                <button
                  onClick={() => applyPreset('dropped')}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-all flex items-center space-x-1.5"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Mahasiswa Gugur (Dropped)</span>
                </button>
                <button
                  onClick={() => applyPreset('random')}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-all flex items-center space-x-1.5"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Acak Profil</span>
                </button>
              </div>
            </div>

            {/* Form + Result Card Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Form Column */}
              <div className="lg:col-span-7">
                <div className="glass-card rounded-2xl p-6 border-slate-800 shadow-xl">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white">Profil Akademik Mahasiswa</h2>
                      <p className="text-xs text-slate-400">Isi data profil untuk menganalisis risiko dan kelayakan akademik</p>
                    </div>
                  </div>

                  <form onSubmit={(e) => { e.preventDefault(); handlePredict(); }} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* University */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Universitas</label>
                        <select
                          name="University"
                          value={form.University}
                          onChange={handleChange}
                          className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                        >
                          {meta?.options?.universities.map(u => (
                            <option key={u} value={u}>{u}</option>
                          ))}
                        </select>
                      </div>

                      {/* Department */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Jurusan / Departemen</label>
                        <select
                          name="Department"
                          value={form.Department}
                          onChange={handleChange}
                          className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                        >
                          {meta?.options?.departments.map(d => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>

                      {/* Degree Level */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Jenjang Studi</label>
                        <select
                          name="Degree_Level"
                          value={form.Degree_Level}
                          onChange={handleChange}
                          className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                        >
                          <option value="BS">BS (Bachelor)</option>
                          <option value="MS">MS (Master of Science)</option>
                          <option value="Master">Master</option>
                          <option value="Mphil">MPhil</option>
                          <option value="PhD">PhD (Doctoral)</option>
                        </select>
                      </div>

                      {/* Country */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Negara Asal</label>
                        <select
                          name="Country"
                          value={form.Country}
                          onChange={handleChange}
                          className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                        >
                          {meta?.options?.countries.map(c => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>

                      {/* City */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Kota</label>
                        <select
                          name="City"
                          value={form.City}
                          onChange={handleChange}
                          className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                        >
                          {meta?.options?.cities.map(c => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>

                      {/* Semester */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Semester</label>
                        <select
                          name="Semester"
                          value={form.Semester}
                          onChange={handleChange}
                          className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                        >
                          {['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'].map(s => (
                            <option key={s} value={s}>Semester {s}</option>
                          ))}
                        </select>
                      </div>

                      {/* Section */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Kelas / Section</label>
                        <select
                          name="Section"
                          value={form.Section}
                          onChange={handleChange}
                          className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                        >
                          {['A', 'B', 'C', 'D'].map(sec => (
                            <option key={sec} value={sec}>Kelas {sec}</option>
                          ))}
                        </select>
                      </div>

                    </div>

                    {/* Pending Courses Slider */}
                    <div className="pt-2">
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
                          <span>Jumlah Mata Kuliah Tertunda (Pending Courses)</span>
                        </label>
                        <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold border ${
                          form.No_of_Pending_Courses === 0
                            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                            : 'bg-rose-500/20 text-rose-400 border-rose-500/30'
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
                        className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                      />
                      <div className="flex justify-between text-[11px] text-slate-500 mt-1">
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
                        className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-purple-600 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                      >
                        <Cpu className="w-4 h-4" />
                        <span>{loading ? 'Menganalisis...' : 'Jalankan Prediksi Status Akademik'}</span>
                      </button>
                    </div>

                  </form>
                </div>
              </div>

              {/* Result Column */}
              <div className="lg:col-span-5">
                <div className="glass-card rounded-2xl p-6 border-slate-800 shadow-xl min-h-[480px] flex flex-col justify-between">
                  
                  {!prediction ? (
                    <div className="flex flex-col items-center justify-center text-center my-auto py-12 space-y-4">
                      <div className="h-16 w-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400">
                        <ShieldAlert className="w-8 h-8 text-indigo-400/60" />
                      </div>
                      <div className="max-w-xs">
                        <h3 className="font-bold text-white text-base">Menunggu Input Analisis</h3>
                        <p className="text-xs text-slate-400 mt-1">
                          Lengkapi form atau pilih tombol preset di atas, lalu klik <b>Jalankan Prediksi</b> untuk melihat hasil analisis AI.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      
                      {/* Status Header Badge */}
                      {(() => {
                        const styles = getColorStyles(prediction.insights.risk_color)
                        return (
                          <div>
                            <div className="flex items-start justify-between">
                              <div>
                                <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold border ${styles.badge}`}>
                                  <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`}></span>
                                  <span>{prediction.insights.risk_level}</span>
                                </span>
                                <h3 className="text-xl font-extrabold text-white mt-2">
                                  {prediction.prediction} - {prediction.insights.title}
                                </h3>
                                <p className="text-xs text-slate-300 mt-1">{prediction.insights.summary}</p>
                              </div>
                              <div className={`h-12 w-12 rounded-xl flex items-center justify-center shadow-lg ${styles.iconBg}`}>
                                {prediction.prediction === 'All Clear' ? (
                                  <CheckCircle2 className="w-6 h-6" />
                                ) : prediction.prediction === 'Fail' ? (
                                  <AlertCircle className="w-6 h-6" />
                                ) : prediction.prediction === 'Dropped' ? (
                                  <AlertTriangle className="w-6 h-6" />
                                ) : (
                                  <Clock className="w-6 h-6" />
                                )}
                              </div>
                            </div>

                            {/* Confidence Metric */}
                            <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800/80 mt-4">
                              <div className="flex justify-between items-center text-xs mb-1.5">
                                <span className="text-slate-400">Confidence Score:</span>
                                <span className="font-bold text-white">{prediction.confidence}%</span>
                              </div>
                              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full transition-all duration-500 ${styles.bar}`}
                                  style={{ width: `${prediction.confidence}%` }}
                                ></div>
                              </div>
                            </div>

                            {/* Probabilities Chart */}
                            {probChartData && (
                              <div className="mt-4">
                                <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                                  Distribusi Probabilitas Kelas
                                </h4>
                                <div className="h-44 w-full bg-slate-900/60 rounded-xl p-3 border border-slate-800/80 flex items-center justify-center">
                                  <Bar
                                    data={probChartData}
                                    options={{
                                      responsive: true,
                                      maintainAspectRatio: false,
                                      plugins: { legend: { display: false } },
                                      scales: {
                                        y: { beginAtZero: true, max: 100, grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { size: 10 } } },
                                        x: { grid: { display: false }, ticks: { color: '#cbd5e1', font: { size: 10 } } }
                                      }
                                    }}
                                  />
                                </div>
                              </div>
                            )}

                            {/* Recommendation */}
                            <div className={`p-3.5 rounded-xl border text-xs space-y-1 mt-4 ${styles.rec}`}>
                              <span className="font-bold uppercase tracking-wider text-[10px] block opacity-80">Rekomendasi Tindakan:</span>
                              <p className="text-slate-200 leading-relaxed">{prediction.insights.recommendation}</p>
                            </div>
                          </div>
                        )
                      })()}

                    </div>
                  )}

                  {/* Footer */}
                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="flex items-center space-x-1">
                      <Shield className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Decision Support Intelligence</span>
                    </span>
                    <span>Ready</span>
                  </div>

                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: ANALYTICS DASHBOARD */}
        {activeTab === 'analytics' && meta?.stats && (
          <div className="space-y-6">
            
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="glass-card rounded-2xl p-5 border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Mahasiswa</span>
                  <div className="h-8 w-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl font-bold text-white">{meta.stats.total_students.toLocaleString()}</span>
                  <span className="text-xs text-slate-400 block mt-0.5">Data sampel universitas global</span>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5 border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Tingkat Kelulusan</span>
                  <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                    <CheckCheck className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl font-bold text-emerald-400">{meta.stats.clear_rate}%</span>
                  <span className="text-xs text-slate-400 block mt-0.5">6,545 mahasiswa All Clear</span>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5 border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Mahasiswa Berisiko</span>
                  <div className="h-8 w-8 rounded-lg bg-rose-500/10 text-rose-400 flex items-center justify-center">
                    <AlertOctagon className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl font-bold text-rose-400">34.5%</span>
                  <span className="text-xs text-slate-400 block mt-0.5">3,455 memiliki pending course</span>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5 border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Cakupan Jurusan</span>
                  <div className="h-8 w-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center">
                    <BookOpen className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl font-bold text-purple-400">{meta.options.departments.length}</span>
                  <span className="text-xs text-slate-400 block mt-0.5">Di 44 universitas terkemuka</span>
                </div>
              </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Donut Chart */}
              <div className="lg:col-span-5 glass-card rounded-2xl p-6 border-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                    <PieChartIcon className="w-4 h-4 text-indigo-400" />
                    <span>Proporsi Status Kelulusan</span>
                  </h3>
                </div>
                <div className="h-64 relative flex items-center justify-center">
                  <Doughnut
                    data={{
                      labels: Object.keys(meta.stats.status_counts),
                      datasets: [{
                        data: Object.values(meta.stats.status_counts),
                        backgroundColor: ['#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#a855f7'],
                        borderColor: '#0f172a',
                        borderWidth: 2
                      }]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'bottom', labels: { color: '#cbd5e1', font: { size: 11 }, boxWidth: 12 } }
                      },
                      cutout: '65%'
                    }}
                  />
                </div>
              </div>

              {/* Bar Chart: Pending Count vs Status */}
              <div className="lg:col-span-7 glass-card rounded-2xl p-6 border-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                    <BarChart3 className="w-4 h-4 text-indigo-400" />
                    <span>Distribusi Status vs Jumlah Pending Course</span>
                  </h3>
                </div>
                <div className="h-64">
                  <Bar
                    data={{
                      labels: ['0 Matkul', '1 Matkul', '2 Matkul', '3 Matkul', '4 Matkul'],
                      datasets: ['All Clear', 'Fail', 'Dropped', 'Not Registered', 'Withdraw'].map((cat, idx) => {
                        const colors = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6', '#a855f7']
                        return {
                          label: cat,
                          data: [0, 1, 2, 3, 4].map(num => (meta.stats.pending_courses_dist[num.toString()] && meta.stats.pending_courses_dist[num.toString()][cat]) || 0),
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

          </div>
        )}

        {/* TAB 3: BATCH SIMULATION */}
        {activeTab === 'batch' && (
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6 border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-base font-bold text-white">Simulasi Clearance Kolektif (Batch Assessment)</h2>
                  <p className="text-xs text-slate-400">Simulasikan penilaian status kelulusan untuk beberapa mahasiswa sekaligus</p>
                </div>
                <button
                  onClick={runBatchDemo}
                  disabled={batchLoading}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all shadow-md flex items-center space-x-2 disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{batchLoading ? 'Memproses...' : 'Jalankan Sampel Batch (5 Mahasiswa)'}</span>
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-900 text-slate-300 uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Departemen</th>
                      <th className="py-3 px-4">Universitas</th>
                      <th className="py-3 px-4">Jenjang / Smt</th>
                      <th className="py-3 px-4">Pending Matkul</th>
                      <th className="py-3 px-4">Hasil Prediksi</th>
                      <th className="py-3 px-4">Risk Level</th>
                      <th className="py-3 px-4">Confidence</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-slate-950/40 text-slate-300">
                    {batchData.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-slate-500">
                          Belum ada data batch. Klik tombol "Jalankan Sampel Batch" di atas.
                        </td>
                      </tr>
                    ) : (
                      batchData.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                          <td className="py-3 px-4 font-medium text-white">{row.department}</td>
                          <td className="py-3 px-4 text-slate-400">{row.university}</td>
                          <td className="py-3 px-4">{row.degree} ({row.semester})</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                              row.pending_count === 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                            }`}>
                              {row.pending_count} Matkul
                            </span>
                          </td>
                          <td className={`py-3 px-4 font-bold ${
                            row.prediction === 'All Clear' ? 'text-emerald-400' : 'text-amber-400'
                          }`}>
                            {row.prediction}
                          </td>
                          <td className="py-3 px-4 text-slate-300">{row.risk_level}</td>
                          <td className="py-3 px-4 font-semibold text-slate-200">{row.confidence}%</td>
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

    </div>
  )
}
