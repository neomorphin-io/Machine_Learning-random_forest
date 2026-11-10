import React, { useRef } from 'react'
import { useScrollChoreography } from '../../context/useSmoothScroll'
import BatchResultsTable from './components/BatchResultsTable'

export default function BatchSimulationPage() {
  const pageRef = useRef(null)
  useScrollChoreography(pageRef)

  return (
    <div ref={pageRef} className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-20 space-y-6">
      {/* Page Header */}
      <section id="batch-header" data-choreo className="space-y-5">
        <div data-draw-eyebrow>
          <span
            data-draw-tick
            className="inline-flex items-center whitespace-nowrap px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.07] text-zinc-200"
          >
            Simulasi Kolektif
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white mt-1.5 tracking-tight">
            Simulasi Penilaian Kolektif Mahasiswa
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Uji kelayakan akademik untuk sekelompok profil mahasiswa secara serentak dan terstruktur.
          </p>
        </div>
        <div data-draw-rule className="h-px w-full bg-white/[0.06]" />
      </section>

      <section id="batch-table" data-reveal>
        <BatchResultsTable />
      </section>
    </div>
  )
}
