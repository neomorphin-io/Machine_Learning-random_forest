import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import {
  ChromePlatform,
  ChromeEmblem,
  ChromeCross,
  CrystalOctahedron,
  ChromeSteps
} from '../../../components/artworks/MetallicArtworks'
import { useAcademic } from '../../../context/useAcademic'

const PRESET_CARDS = [
  {
    status: 'All Clear',
    title: 'All Clear',
    subtitle: '0 Matkul Tertunda',
    badge: 'Lulus Aman',
    badgeClass: 'bg-emerald-500/14 text-emerald-300',
    valueClass: 'text-emerald-300',
    countSuffix: 'Mahasiswa Lulus',
    Artwork: ChromePlatform
  },
  {
    status: 'Dropped',
    title: 'Dropped',
    subtitle: 'Gugur Presensi',
    badge: 'Risiko Kritis',
    badgeClass: 'bg-amber-500/14 text-amber-300',
    valueClass: 'text-amber-300',
    countSuffix: 'Kasus Drop Matkul',
    Artwork: ChromeEmblem
  },
  {
    status: 'Fail',
    title: 'Fail',
    subtitle: 'Gagal Ujian / Remedial',
    badge: 'Risiko Tinggi',
    badgeClass: 'bg-rose-500/14 text-rose-300',
    valueClass: 'text-rose-300',
    countSuffix: 'Kasus Mengulang',
    Artwork: ChromeCross
  },
  {
    status: 'Withdraw',
    title: 'Withdraw',
    subtitle: 'Mundur dari Matkul',
    badge: 'Revisi Studi',
    badgeClass: 'bg-violet-500/14 text-violet-300',
    valueClass: 'text-violet-300',
    countSuffix: 'Kasus Pengunduran',
    Artwork: CrystalOctahedron
  },
  {
    status: 'Not Registered',
    title: 'Not Registered',
    subtitle: 'Tunggakan KRS',
    badge: 'Administratif',
    badgeClass: 'bg-blue-500/14 text-blue-300',
    valueClass: 'text-blue-300',
    countSuffix: 'Belum Registrasi',
    Artwork: ChromeSteps
  }
]

export default function PresetStatusCards() {
  const navigate = useNavigate()
  const { stats, applyPresetStatus } = useAcademic()

  const totalStudents = stats?.total_students || 10000
  const statusCounts = stats?.status_counts || {}

  const handleSelectCard = (statusType) => {
    applyPresetStatus(statusType)
    navigate('/analisis')
  }

  return (
    <section id="presets" data-choreo className="pt-2 space-y-5">
      <div className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div data-draw-eyebrow>
            <span className="text-xs font-medium text-zinc-400 block">Klasifikasi Dataset</span>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-white mt-0.5">
              5 Kategori Status Akademik Mahasiswa
            </h2>
            <p className="font-body text-xs sm:text-sm text-zinc-400 mt-1">
              Pilih kartu status untuk membuka formulir simulasi profil dengan parameter preset terkait.
            </p>
          </div>
          <span data-draw-tick className="text-xs text-zinc-400">
            Klik kartu untuk uji prediksi
          </span>
        </div>
        <div data-draw-rule className="h-px w-full bg-white/[0.06]" />
      </div>

      <div data-reveal-group className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {PRESET_CARDS.map((card) => {
          const count = statusCounts[card.status] || 0
          const percentage = totalStudents > 0 ? ((count / totalStudents) * 100).toFixed(2) : '0.00'
          const { Artwork } = card

          return (
            <div key={card.status} data-reveal className="w-full">
              <button
                type="button"
                onClick={() => handleSelectCard(card.status)}
                className="w-full min-h-[252px] liquid-card rounded-3xl p-4 sm:p-5 cursor-pointer flex flex-col justify-between text-left group focus-visible:outline-2 focus-visible:outline-white/55 focus-visible:outline-offset-2"
              >
                <div className="flex justify-between items-start gap-2 w-full">
                  <div>
                    <h3 className="font-heading font-bold text-sm text-white leading-snug">
                      {card.title}
                    </h3>
                    <span className="text-[11px] text-zinc-400 block mt-0.5 font-body">
                      {card.subtitle}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0" />
                </div>

                <div className="flex items-center justify-center my-auto py-3 w-full group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1.45,0.36,1)]">
                  <Artwork />
                </div>

                <div className="w-full space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-1.5 gap-y-1.5">
                    <span className={`font-heading font-bold text-lg sm:text-xl tabular-nums ${card.valueClass}`}>
                      {percentage}%
                    </span>
                    <span className={`inline-flex items-center whitespace-nowrap shrink-0 text-[10px] font-medium rounded-full px-2 py-0.5 ${card.badgeClass}`}>
                      {card.badge}
                    </span>
                  </div>
                  <span className="text-[11px] text-zinc-400 font-body block tabular-nums">
                    {count.toLocaleString()} {card.countSuffix}
                  </span>
                </div>
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
