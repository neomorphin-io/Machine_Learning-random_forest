import React from 'react'
import { SlidersHorizontal, Check, X, AlertTriangle, Shuffle } from 'lucide-react'
import { useAcademic } from '../../../context/useAcademic'
import { createRandomSyncedLocation } from '../../../utils/locationSync'

export default function QuickPresetsBar() {
  const { options, form, setForm, runPrediction } = useAcademic()

  const handleClearPreset = () => {
    const next = { ...form, No_of_Pending_Courses: 0 }
    setForm(next)
    runPrediction(next)
  }

  const handleFailPreset = () => {
    const next = { ...form, Department: 'Software Engineering', Semester: '6th', No_of_Pending_Courses: 2 }
    setForm(next)
    runPrediction(next)
  }

  const handleDroppedPreset = () => {
    const next = { ...form, Department: 'Mathematics', Semester: '3rd', No_of_Pending_Courses: 1 }
    setForm(next)
    runPrediction(next)
  }

  const handleRandomPreset = () => {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
    const syncedLocation = createRandomSyncedLocation(options)
    const next = {
      Department: pick(options.departments),
      ...syncedLocation,
      Degree_Level: pick(options.degree_levels),
      Semester: pick(options.semesters),
      Section: pick(options.sections),
      No_of_Pending_Courses: Math.floor(Math.random() * 4)
    }
    setForm(next)
    runPrediction(next)
  }

  return (
    <div className="liquid-panel rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center space-x-2 text-xs text-zinc-300 font-medium">
        <SlidersHorizontal className="w-4 h-4 text-zinc-300" />
        <span>Preset Uji Coba Cepat:</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleClearPreset}
          className="px-3.5 py-1.5 rounded-full text-emerald-300 bg-emerald-500/12 hover:bg-emerald-500/20 transition-colors text-xs font-semibold inline-flex items-center space-x-1.5 whitespace-nowrap cursor-pointer"
        >
          <Check className="w-3.5 h-3.5 shrink-0" />
          <span>Mahasiswa Lulus (All Clear)</span>
        </button>

        <button
          type="button"
          onClick={handleFailPreset}
          className="px-3.5 py-1.5 rounded-full text-rose-300 bg-rose-500/12 hover:bg-rose-500/20 transition-colors text-xs font-semibold inline-flex items-center space-x-1.5 whitespace-nowrap cursor-pointer"
        >
          <X className="w-3.5 h-3.5 shrink-0" />
          <span>Mahasiswa Gagal (Fail)</span>
        </button>

        <button
          type="button"
          onClick={handleDroppedPreset}
          className="px-3.5 py-1.5 rounded-full text-amber-300 bg-amber-500/12 hover:bg-amber-500/20 transition-colors text-xs font-semibold inline-flex items-center space-x-1.5 whitespace-nowrap cursor-pointer"
        >
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          <span>Mahasiswa Gugur (Dropped)</span>
        </button>

        <button
          type="button"
          onClick={handleRandomPreset}
          className="liquid-pill-glass px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center space-x-1.5 whitespace-nowrap cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5 text-zinc-300 shrink-0" />
          <span>Acak Profil</span>
        </button>
      </div>
    </div>
  )
}
