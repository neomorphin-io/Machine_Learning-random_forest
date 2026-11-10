import React, { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2 } from 'lucide-react'
import { useAcademic } from '../../../context/useAcademic'

export default function DepartmentRiskTable() {
  const navigate = useNavigate()
  const { stats, form, setForm, runPrediction } = useAcademic()

  const departmentRiskRows = useMemo(() => {
    return Object.entries(stats?.dept_counts || {}).map(([dept, counts]) => {
      const allClear = counts['All Clear'] || 0
      const fail = counts.Fail || 0
      const dropped = counts.Dropped || 0
      const notReg = counts['Not Registered'] || 0
      const withdraw = counts.Withdraw || 0
      const total = allClear + fail + dropped + notReg + withdraw
      const riskTotal = total - allClear
      const clearRate = total > 0 ? parseFloat(((allClear / total) * 100).toFixed(1)) : 0
      return {
        department: dept,
        total,
        allClear,
        riskTotal,
        clearRate
      }
    })
  }, [stats])

  const handleTestDepartment = (department) => {
    const nextForm = { ...form, Department: department }
    setForm(nextForm)
    runPrediction(nextForm)
    navigate('/analisis')
  }

  return (
    <div className="liquid-panel rounded-[28px] p-6 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-heading text-base font-bold text-white flex items-center space-x-2">
            <Building2 className="w-4 h-4 text-zinc-300" />
            <span>Matriks Risiko Akademik per Departemen</span>
          </h3>
          <p className="text-xs text-zinc-400 mt-1 tabular-nums">
            Tingkat kelulusan dan sebaran risiko studi pada {departmentRiskRows.length} jurusan.
          </p>
        </div>
        <span className="inline-flex items-center whitespace-nowrap shrink-0 text-xs px-3 py-1 rounded-full bg-white/[0.07] text-zinc-200 font-medium tabular-nums">
          {departmentRiskRows.length} Departemen
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl liquid-table-wrap">
        <table className="w-full text-left text-xs">
          <thead className="bg-white/[0.05] text-zinc-300 uppercase tracking-wider text-[10px]">
            <tr>
              <th className="py-3.5 px-5 whitespace-nowrap">Jurusan / Departemen</th>
              <th className="py-3.5 px-5 whitespace-nowrap">Total Mahasiswa</th>
              <th className="py-3.5 px-5 whitespace-nowrap">Lulus (All Clear)</th>
              <th className="py-3.5 px-5 whitespace-nowrap">Berisiko (Pending)</th>
              <th className="py-3.5 px-5 whitespace-nowrap">Clearance Rate</th>
              <th className="py-3.5 px-5 whitespace-nowrap">Tingkat Risiko</th>
              <th className="py-3.5 px-5 text-right whitespace-nowrap">Aksi</th>
            </tr>
          </thead>
          <tbody className="text-zinc-300">
            {departmentRiskRows.map((row) => (
              <tr
                key={row.department}
                className="even:bg-white/[0.02] hover:bg-white/[0.06] transition-colors"
              >
                <td className="py-4 px-5 font-semibold text-white whitespace-nowrap">
                  <div className="inline-flex items-center space-x-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0" />
                    <span>{row.department}</span>
                  </div>
                </td>
                <td className="py-4 px-5 tabular-nums whitespace-nowrap">{row.total} mhs</td>
                <td className="py-4 px-5 text-emerald-300 font-semibold tabular-nums whitespace-nowrap">{row.allClear}</td>
                <td className="py-4 px-5 text-rose-300 font-semibold tabular-nums whitespace-nowrap">{row.riskTotal}</td>
                <td className="py-4 px-5 whitespace-nowrap">
                  <div className="flex items-center space-x-2.5">
                    <span className="font-bold text-white w-11 tabular-nums">{row.clearRate}%</span>
                    <div className="w-24 bg-white/10 h-1.5 rounded-full overflow-hidden shrink-0">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${row.clearRate}%` }} />
                    </div>
                  </div>
                </td>
                <td className="py-4 px-5 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center whitespace-nowrap px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                      row.clearRate >= 65
                        ? 'bg-emerald-500/14 text-emerald-300'
                        : row.clearRate >= 60
                          ? 'bg-amber-500/14 text-amber-300'
                          : 'bg-rose-500/14 text-rose-300'
                    }`}
                  >
                    {row.clearRate >= 65
                      ? 'Risiko Rendah'
                      : row.clearRate >= 60
                        ? 'Risiko Sedang'
                        : 'Risiko Tinggi'}
                  </span>
                </td>
                <td className="py-4 px-5 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => handleTestDepartment(row.department)}
                    className="liquid-pill-glass px-3 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap cursor-pointer"
                  >
                    Uji Jurusan Ini
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
