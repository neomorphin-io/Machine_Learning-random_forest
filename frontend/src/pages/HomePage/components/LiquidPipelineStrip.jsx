import React from 'react'
import { useNavigate } from 'react-router-dom'
import { SlidersHorizontal, Database, GitFork, PieChart, FileCheck2 } from 'lucide-react'

const PIPELINE_STAGES = [
  {
    code: '01',
    tag: '8 Fitur',
    title: 'Variabel Akademik',
    detail: '7 kategorikal + jumlah pending',
    Icon: SlidersHorizontal,
    target: '/analisis'
  },
  {
    code: '02',
    tag: 'One-Hot',
    title: 'Feature Encoding',
    detail: 'Transformasi vektor kategorikal',
    Icon: Database,
    target: '/analisis'
  },
  {
    code: '03',
    tag: '100 Trees',
    title: 'Random Forest',
    detail: 'Ensemble bobot kelas seimbang',
    Icon: GitFork,
    target: '/dashboard'
  },
  {
    code: '04',
    tag: '5 Kelas',
    title: 'Skor Probabilitas',
    detail: 'Clear, Fail, Drop, Withdraw, NR',
    Icon: PieChart,
    target: '/dashboard'
  },
  {
    code: '05',
    tag: 'Clearance',
    title: 'Rekomendasi DPA',
    detail: 'Keputusan yudisium & intervensi',
    Icon: FileCheck2,
    target: '/batch',
    spanWide: true
  }
]

export default function LiquidPipelineStrip() {
  const navigate = useNavigate()

  return (
    <section
      id="pipeline"
      aria-label="Arsitektur Pipeline Model"
      className="pt-1"
    >
      <div
        data-reveal-group
        data-reveal-immediate
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
      >
        {PIPELINE_STAGES.map(({ code, tag, title, detail, Icon, target, spanWide }) => (
          <div
            key={code}
            data-reveal
            className={spanWide ? 'sm:col-span-2 lg:col-span-1' : ''}
          >
            <button
              type="button"
              onClick={() => navigate(target)}
              className="w-full h-full liquid-card rounded-3xl p-4 text-left flex flex-col justify-between gap-3.5 cursor-pointer group focus-visible:outline-2 focus-visible:outline-white/55 focus-visible:outline-offset-2"
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-white/[0.07] group-hover:bg-white/[0.14] group-hover:scale-110 group-hover:-translate-y-0.5 text-zinc-200 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1.45,0.36,1)] shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[11px] font-semibold text-zinc-400 tabular-nums">
                    {code}
                  </span>
                </div>
                <span className="inline-flex items-center whitespace-nowrap shrink-0 px-2 py-0.5 rounded-full bg-white/[0.06] text-[10px] font-medium text-zinc-300 tabular-nums">
                  {tag}
                </span>
              </div>

              <div className="space-y-0.5">
                <h2 className="font-heading font-semibold text-[13px] text-white leading-snug">
                  {title}
                </h2>
                <p className="font-body text-[11px] text-zinc-400 leading-relaxed">
                  {detail}
                </p>
              </div>
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
