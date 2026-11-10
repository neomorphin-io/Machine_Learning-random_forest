import React, { useRef } from 'react'
import { RotateCcw } from 'lucide-react'
import { useAcademic } from '../../context/useAcademic'
import { useScrollChoreography } from '../../context/useSmoothScroll'
import QuickPresetsBar from './components/QuickPresetsBar'
import StudentProfileForm from './components/StudentProfileForm'
import PredictionResultCard from './components/PredictionResultCard'

export default function SingleAnalysisPage() {
  const pageRef = useRef(null)
  const { stats, resetForm } = useAcademic()
  const totalStudents = (stats?.total_students || 10000).toLocaleString()

  useScrollChoreography(pageRef)

  return (
    <div ref={pageRef} className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-20 space-y-6">
      {/* Page Header */}
      <section id="analisis-header" data-choreo className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div data-draw-eyebrow>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                data-draw-tick
                className="inline-flex items-center whitespace-nowrap px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.07] text-zinc-200"
              >
                Analisis Individu
              </span>
              <span className="text-xs text-zinc-400 tabular-nums">
                Random Forest Classifier ({totalStudents} Mahasiswa)
              </span>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white mt-1.5 tracking-tight">
              Analisis Status &amp; Risiko Kelulusan Mahasiswa
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Evaluasi profil mahasiswa untuk memprediksi kelulusan (All Clear) maupun risiko gagal, gugur, dan keterlambatan studi.
            </p>
          </div>

          <button
            data-draw-tick
            type="button"
            onClick={resetForm}
            className="liquid-pill-glass px-4 py-2 rounded-full text-xs font-semibold flex items-center space-x-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-zinc-300" />
            <span>Reset Formulir</span>
          </button>
        </div>

        <div data-draw-rule className="h-px w-full bg-white/[0.06]" />
      </section>

      <div data-reveal>
        <QuickPresetsBar />
      </div>

      <section
        id="analisis-form"
        data-reveal-group
        data-reveal-immediate
        className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start"
      >
        <StudentProfileForm />
        <PredictionResultCard />
      </section>
    </div>
  )
}
