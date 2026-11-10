import React from 'react'
import { Users, CheckCheck, AlertOctagon, BookOpen } from 'lucide-react'
import { useAcademic } from '../../../context/useAcademic'

export default function KpiStatsGrid() {
  const { stats, options } = useAcademic()

  const totalStudents = stats?.total_students || 10000
  const clearRate = stats?.clear_rate ?? 65.45
  const clearCount = stats?.status_counts?.['All Clear'] ?? Math.round((clearRate / 100) * totalStudents)
  const riskCount = Math.max(0, totalStudents - clearCount)
  const riskRate = (100 - clearRate).toFixed(2)
  const deptCount = Object.keys(stats?.dept_counts || {}).length || options.departments.length
  const univCount = options?.universities?.length || 44

  return (
    <div data-reveal-group data-reveal-immediate className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div data-reveal>
        <div className="liquid-panel rounded-3xl p-6 h-full">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
              Total Mahasiswa
            </span>
            <div className="w-9 h-9 rounded-xl bg-white/[0.07] flex items-center justify-center text-zinc-200">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="font-heading text-3xl font-bold text-white tabular-nums">
              {totalStudents.toLocaleString()}
            </span>
            <span className="text-xs text-zinc-400 block mt-1">Data mahasiswa global</span>
          </div>
        </div>
      </div>

      <div data-reveal>
        <div className="liquid-panel rounded-3xl p-6 h-full">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
              Tingkat Kelulusan
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/12 flex items-center justify-center text-emerald-300">
              <CheckCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="font-heading text-3xl font-bold text-emerald-300 tabular-nums">{clearRate}%</span>
            <span className="text-xs text-zinc-400 block mt-1 tabular-nums">
              {clearCount.toLocaleString()} mahasiswa All Clear
            </span>
          </div>
        </div>
      </div>

      <div data-reveal>
        <div className="liquid-panel rounded-3xl p-6 h-full">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
              Mahasiswa Berisiko
            </span>
            <div className="w-9 h-9 rounded-xl bg-rose-500/12 flex items-center justify-center text-rose-300">
              <AlertOctagon className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="font-heading text-3xl font-bold text-rose-300 tabular-nums">{riskRate}%</span>
            <span className="text-xs text-zinc-400 block mt-1 tabular-nums">
              {riskCount.toLocaleString()} memiliki pending course
            </span>
          </div>
        </div>
      </div>

      <div data-reveal>
        <div className="liquid-panel rounded-3xl p-6 h-full">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
              Cakupan Jurusan
            </span>
            <div className="w-9 h-9 rounded-xl bg-white/[0.07] flex items-center justify-center text-zinc-200">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="font-heading text-3xl font-bold text-white tabular-nums">{deptCount} Jurusan</span>
            <span className="text-xs text-zinc-400 block mt-1 tabular-nums">
              Di {univCount} universitas dunia
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
