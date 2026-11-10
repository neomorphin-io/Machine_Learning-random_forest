import React, { useRef } from 'react'
import { useAcademic } from '../../context/useAcademic'
import { useScrollChoreography } from '../../context/useSmoothScroll'
import KpiStatsGrid from './components/KpiStatsGrid'
import AnalyticsChartsRow from './components/AnalyticsChartsRow'
import DepartmentRiskTable from './components/DepartmentRiskTable'

export default function AnalyticsPage() {
  const pageRef = useRef(null)
  const { stats, options } = useAcademic()
  const totalStudents = (stats?.total_students || 10000).toLocaleString()
  const univCount = options?.universities?.length || 44

  useScrollChoreography(pageRef)

  return (
    <div ref={pageRef} className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-20 space-y-8">
      {/* Page Header */}
      <div data-choreo className="space-y-5">
        <div data-draw-eyebrow>
          <span
            data-draw-tick
            className="inline-flex items-center whitespace-nowrap px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.07] text-zinc-200"
          >
            Statistik Repositori
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white mt-1.5 tracking-tight">
            Dashboard &amp; Statistik Data Akademik
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 tabular-nums">
            Ikhtisar komprehensif dari {totalStudents} profil mahasiswa di {univCount} universitas global.
          </p>
        </div>
        <div data-draw-rule className="h-px w-full bg-white/[0.06]" />
      </div>

      <section id="dash-kpi">
        <KpiStatsGrid />
      </section>

      <section id="dash-charts">
        <AnalyticsChartsRow />
      </section>

      <section id="dash-dept" data-reveal>
        <DepartmentRiskTable />
      </section>
    </div>
  )
}
