import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, AlertTriangle, Play } from 'lucide-react'
import { useAcademic } from '../../../context/useAcademic'

export default function BatchResultsTable() {
  const navigate = useNavigate()
  const { batchData, batchLoading, runBatchDemo, selectStudentForAnalysis } = useAcademic()

  const handleInspectRow = (row) => {
    selectStudentForAnalysis(row)
    navigate('/analisis')
  }

  return (
    <div className="liquid-panel rounded-[28px] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-base font-bold text-white">Sampel Batch Prediksi Mahasiswa</h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            Hasil inferensi model Random Forest untuk kelompok mahasiswa saat ini
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => runBatchDemo('clear')}
            disabled={batchLoading}
            className="px-3.5 py-2 rounded-full text-emerald-300 bg-emerald-500/12 hover:bg-emerald-500/20 transition-colors text-xs font-semibold flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Muat Batch Lulus (All Clear)</span>
          </button>

          <button
            type="button"
            onClick={() => runBatchDemo('risk')}
            disabled={batchLoading}
            className="px-3.5 py-2 rounded-full text-rose-300 bg-rose-500/12 hover:bg-rose-500/20 transition-colors text-xs font-semibold flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Muat Batch Kasus Risiko</span>
          </button>

          <button
            type="button"
            onClick={() => runBatchDemo('random')}
            disabled={batchLoading}
            className="liquid-pill-primary px-5 py-2 rounded-full font-heading font-bold text-xs flex items-center space-x-2 disabled:opacity-50 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-[#07080a] text-[#07080a]" />
            <span>{batchLoading ? 'Memproses Batch...' : 'Jalankan 6 Sampel Acak Baru'}</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl liquid-table-wrap">
        <table className="w-full text-left text-xs">
          <thead className="bg-white/[0.05] text-zinc-300 uppercase tracking-wider text-[10px]">
            <tr>
              <th className="py-3.5 px-5 whitespace-nowrap">Jurusan / Departemen</th>
              <th className="py-3.5 px-5 whitespace-nowrap">Universitas</th>
              <th className="py-3.5 px-5 whitespace-nowrap">Jenjang / Smt</th>
              <th className="py-3.5 px-5 whitespace-nowrap">Pending Matkul</th>
              <th className="py-3.5 px-5 whitespace-nowrap">Hasil Prediksi</th>
              <th className="py-3.5 px-5 whitespace-nowrap">Tingkat Risiko</th>
              <th className="py-3.5 px-5 whitespace-nowrap">Confidence</th>
              <th className="py-3.5 px-5 text-right whitespace-nowrap">Aksi</th>
            </tr>
          </thead>
          <tbody className="text-zinc-300">
            {batchData.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-14 text-center text-zinc-400">
                  Belum ada data batch. Klik tombol <b>&quot;Jalankan 6 Sampel Acak Baru&quot;</b> di atas.
                </td>
              </tr>
            ) : (
              batchData.map((row, idx) => (
                <tr
                  key={`${row.department}-${row.university}-${idx}`}
                  className="even:bg-white/[0.02] hover:bg-white/[0.06] transition-colors"
                >
                  <td className="py-4 px-5 font-semibold text-white whitespace-nowrap">{row.department}</td>
                  <td className="py-4 px-5 text-zinc-400 whitespace-nowrap">{row.university}</td>
                  <td className="py-4 px-5 whitespace-nowrap">
                    {row.degree} ({row.semester})
                  </td>
                  <td className="py-4 px-5 tabular-nums whitespace-nowrap">
                    <span
                      className={`inline-flex items-center whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                        row.pending_count === 0
                          ? 'bg-emerald-500/14 text-emerald-300'
                          : 'bg-rose-500/14 text-rose-300'
                      }`}
                    >
                      {row.pending_count} Matkul
                    </span>
                  </td>
                  <td className="py-4 px-5 font-semibold text-white whitespace-nowrap">{row.prediction}</td>
                  <td className="py-4 px-5 text-zinc-400 whitespace-nowrap">{row.risk_level}</td>
                  <td className="py-4 px-5 font-mono text-white font-semibold tabular-nums whitespace-nowrap">{row.confidence}%</td>
                  <td className="py-4 px-5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleInspectRow(row)}
                      className="liquid-pill-glass px-3 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap cursor-pointer"
                    >
                      Uji Detail
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
