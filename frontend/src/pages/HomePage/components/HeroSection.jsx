import React from 'react'
import { Link } from 'react-router-dom'
import { Cpu, BarChart3 } from 'lucide-react'
import { useAcademic } from '../../../context/useAcademic'

export default function HeroSection() {
  const { stats, options } = useAcademic()

  const totalStudents = stats?.total_students || 10000
  const univCount = options?.universities?.length || 44

  return (
    <section
      id="hero"
      data-reveal-group
      data-reveal-immediate
      className="flex flex-col items-center text-center max-w-5xl mx-auto py-4 sm:py-8 space-y-6"
    >
      <h1
        data-reveal
        className="font-heading font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white leading-[0.92] uppercase select-none"
      >
        <span className="block sm:whitespace-nowrap cursor-default tracking-tight hover:tracking-wider hover:scale-[1.02] transition-all duration-300 ease-[cubic-bezier(0.22,1.35,0.36,1)]">
          MACHINE
        </span>
        <span className="block sm:whitespace-nowrap cursor-default tracking-tight hover:tracking-wider hover:scale-[1.02] transition-all duration-300 ease-[cubic-bezier(0.22,1.35,0.36,1)]">
          LEARNING
        </span>
        <span className="block sm:whitespace-nowrap cursor-default text-sky-400 tracking-tight hover:tracking-wider hover:scale-[1.02] transition-all duration-300 ease-[cubic-bezier(0.22,1.35,0.36,1)]">
          DOESN&apos;T
        </span>
        <span className="block sm:whitespace-nowrap cursor-default tracking-tight hover:tracking-wider hover:scale-[1.02] transition-all duration-300 ease-[cubic-bezier(0.22,1.35,0.36,1)]">
          NEED TO
        </span>
        <span className="block sm:whitespace-nowrap cursor-default tracking-tight hover:tracking-wider hover:scale-[1.02] transition-all duration-300 ease-[cubic-bezier(0.22,1.35,0.36,1)]">
          BE SO HARD
        </span>
      </h1>

      <p
        data-reveal
        className="font-body text-xs sm:text-sm text-zinc-300 max-w-2xl mx-auto font-normal leading-relaxed pt-1"
      >
        Portal evaluasi kelayakan yudisium (<span className="text-emerald-300 font-semibold">All Clear</span>) serta
        deteksi dini risiko akademik (<span className="text-rose-300 font-semibold">Fail</span>,{' '}
        <span className="text-amber-300 font-semibold">Dropped</span>,{' '}
        <span className="text-violet-300 font-semibold">Withdraw</span>,{' '}
        <span className="text-blue-300 font-semibold">Not Registered</span>) secara instan berbasis model{' '}
        <strong className="text-white font-semibold">Random Forest Classifier</strong> terlatih pada{' '}
        <span className="text-white font-semibold tabular-nums">{totalStudents.toLocaleString()}</span> mahasiswa di{' '}
        <span className="text-white font-semibold tabular-nums">{univCount}</span> universitas terkemuka dunia.
      </p>

      <div data-reveal className="pt-1 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/analisis"
          className="liquid-pill-primary font-heading font-bold text-xs tracking-wide uppercase px-7 py-4 rounded-full inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
        >
          <Cpu className="w-4 h-4 text-[#07080a]" />
          <span>Mulai Analisis Mahasiswa</span>
        </Link>

        <Link
          to="/dashboard"
          className="liquid-pill-glass font-heading font-semibold text-xs tracking-wide uppercase px-6 py-4 rounded-full inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-white/55 focus-visible:outline-offset-2"
        >
          <BarChart3 className="w-4 h-4 text-sky-400" />
          <span>Lihat Dashboard Data</span>
        </Link>
      </div>
    </section>
  )
}
