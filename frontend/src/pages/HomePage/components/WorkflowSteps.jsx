import React from 'react'
import { UserCheck, GitFork, FileCheck2 } from 'lucide-react'

const STEPS = [
  {
    step: '01',
    title: 'Input Profil Mahasiswa',
    description:
      'Masukkan 7 variabel kategorikal (universitas, departemen, jenjang, lokasi, semester, kelas) serta jumlah mata kuliah tertunda.',
    Icon: UserCheck
  },
  {
    step: '02',
    title: 'Inferensi Random Forest',
    description:
      'Pipeline melakukan One-Hot Encoding dan memproses prediksi melalui ensemble 100 decision trees dengan bobot kelas seimbang.',
    Icon: GitFork
  },
  {
    step: '03',
    title: 'Clearance & Rekomendasi DPA',
    description:
      'Menghasilkan status kelayakan, distribusi probabilitas untuk 5 kategori studi, serta tindak lanjut bimbingan akademik.',
    Icon: FileCheck2
  }
]

export default function WorkflowSteps() {
  return (
    <section id="workflow" data-choreo className="pt-2 space-y-6">
      <div className="space-y-3">
        <div data-draw-eyebrow className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="text-xs font-medium text-zinc-400 block">Alur Kerja Sistem</span>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-white mt-0.5">
              Tiga Tahap Evaluasi Kelayakan Studi
            </h2>
          </div>
          <span data-draw-tick className="text-xs text-zinc-400">
            Skema Data Multivariat Terstruktur
          </span>
        </div>
        <div data-draw-rule className="h-px w-full bg-white/[0.06]" />
      </div>

      <div data-reveal-group className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {STEPS.map(({ step, title, description, Icon }) => (
          <div
            key={step}
            data-reveal
            className="liquid-card rounded-[28px] p-6 flex items-start gap-4 h-full group"
          >
            <div
              data-draw-tick
              className="w-11 h-11 rounded-2xl bg-white/[0.07] group-hover:bg-white/[0.13] group-hover:scale-110 group-hover:-translate-y-0.5 text-zinc-100 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1.45,0.36,1)] shrink-0"
            >
              <Icon className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-zinc-400 tracking-wide block tabular-nums">
                Tahap {step}
              </span>
              <h3 className="font-heading font-bold text-base text-white">{title}</h3>
              <p className="font-body text-xs text-zinc-300 leading-relaxed">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
