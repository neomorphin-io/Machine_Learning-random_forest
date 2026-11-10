import React from 'react'
import { Link } from 'react-router-dom'
import { GraduationCap, ArrowUpRight } from 'lucide-react'
import { useAcademic } from '../../context/useAcademic'

const MODULE_LINKS = [
  { to: '/', label: 'Beranda' },
  { to: '/analisis', label: 'Analisis Mahasiswa' },
  { to: '/dashboard', label: 'Dashboard & Statistik' },
  { to: '/batch', label: 'Simulasi Batch' }
]

export default function Footer() {
  const { stats, options } = useAcademic()

  const totalStudents = (stats?.total_students || 10000).toLocaleString()
  const univCount = options?.universities?.length || 44
  const clearRate = stats?.clear_rate ?? 65.45

  return (
    <footer className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-[calc(6.25rem+env(safe-area-inset-bottom))] md:pb-8">
      <div className="liquid-panel rounded-[28px] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Identitas & Ringkasan Sistem */}
          <div className="space-y-4 max-w-xl">
            <Link
              to="/"
              className="inline-flex items-center space-x-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-white/55 focus-visible:outline-offset-2"
            >
              <div className="w-8 h-8 rounded-full bg-white text-[#07080a] flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4 text-[#07080a] stroke-[2.2]" />
              </div>
              <div>
                <span className="font-heading font-bold text-sm text-white tracking-tight block leading-tight">
                  ML-RF
                </span>
                <span className="text-[10px] text-zinc-400 block">
                  Academic Clearance Engine
                </span>
              </div>
            </Link>

            <p className="font-body text-xs text-zinc-400 leading-relaxed">
              Sistem pendukung keputusan kelayakan yudisium dan deteksi dini hambatan studi berbasis{' '}
              <span className="text-zinc-200 font-medium">Random Forest Classifier</span> menggunakan dataset riil{' '}
              <span className="text-zinc-200 font-medium tabular-nums">{totalStudents}</span> profil mahasiswa dari{' '}
              <span className="text-zinc-200 font-medium tabular-nums">{univCount}</span> universitas di{' '}
              <span className="text-zinc-200 font-medium tabular-nums">{options?.countries?.length || 10}</span> negara.
            </p>

            <div className="flex flex-wrap gap-2 text-[11px] text-zinc-300 tabular-nums">
              <span className="inline-flex items-center whitespace-nowrap px-2.5 py-1 rounded-full bg-white/[0.06]">100 Decision Trees</span>
              <span className="inline-flex items-center whitespace-nowrap px-2.5 py-1 rounded-full bg-white/[0.06]">8 Variabel Input</span>
              <span className="inline-flex items-center whitespace-nowrap px-2.5 py-1 rounded-full bg-white/[0.06]">Clearance {clearRate}%</span>
            </div>
          </div>

          {/* Navigasi Modul */}
          <div className="space-y-3 shrink-0">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Modul
            </h3>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-xs">
              {MODULE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-1 group rounded-md focus-visible:outline-2 focus-visible:outline-white/55 focus-visible:outline-offset-2"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Subsurface Copyright & Dataset Attribution Bar */}
        <div className="liquid-well rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">
          <span>
            © 2026 ML-RF- Sistem Evaluasi Kelayakan Yudisium &amp; Risiko Akademik Berbasis Random Forest.
          </span>
          <span className="tabular-nums">
            {totalStudents} Catatan Mahasiswa · 5 Kategori Risiko Studi
          </span>
        </div>
      </div>
    </footer>
  )
}
