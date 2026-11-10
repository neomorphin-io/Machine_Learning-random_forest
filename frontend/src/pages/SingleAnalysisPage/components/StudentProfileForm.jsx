import React, { useMemo } from 'react'
import { UserCheck, Cpu } from 'lucide-react'
import { useAcademic } from '../../../context/useAcademic'
import { getCitiesForCountry, syncFormSelection } from '../../../utils/locationSync'

export default function StudentProfileForm() {
  const { options, form, setForm, predictionLoading, runPrediction } = useAcademic()

  const cityOptions = useMemo(() => {
    const mappedCities = getCitiesForCountry(form.Country, options)
    if (form.City && !mappedCities.includes(form.City)) {
      return [form.City, ...mappedCities]
    }
    return mappedCities
  }, [form.Country, form.City, options])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => {
      if (name === 'No_of_Pending_Courses') {
        return { ...prev, No_of_Pending_Courses: parseInt(value, 10) }
      }
      return syncFormSelection(prev, name, value, options)
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    runPrediction()
  }

  return (
    <div className="lg:col-span-7">
      <div data-reveal>
        <div className="liquid-panel rounded-[28px] p-6 sm:p-8 space-y-5">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-white/[0.07] flex items-center justify-center text-zinc-100">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading text-lg font-bold text-white tracking-tight">
                Formulir Profil Akademik
              </h2>
              <p className="text-xs text-zinc-400">
                Pilih parameter profil mahasiswa untuk dianalisis oleh model Random Forest
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label
                  htmlFor="field-university"
                  className="block text-[11px] font-semibold text-zinc-300 uppercase tracking-wider mb-1.5"
                >
                  Universitas
                </label>
                <select
                  id="field-university"
                  name="University"
                  value={form.University}
                  onChange={handleChange}
                  className="w-full liquid-field rounded-xl px-4 py-3 text-xs sm:text-sm"
                >
                  {options.universities.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="field-department"
                  className="block text-[11px] font-semibold text-zinc-300 uppercase tracking-wider mb-1.5"
                >
                  Departemen / Jurusan
                </label>
                <select
                  id="field-department"
                  name="Department"
                  value={form.Department}
                  onChange={handleChange}
                  className="w-full liquid-field rounded-xl px-4 py-3 text-xs sm:text-sm"
                >
                  {options.departments.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="field-degree"
                  className="block text-[11px] font-semibold text-zinc-300 uppercase tracking-wider mb-1.5"
                >
                  Jenjang Studi
                </label>
                <select
                  id="field-degree"
                  name="Degree_Level"
                  value={form.Degree_Level}
                  onChange={handleChange}
                  className="w-full liquid-field rounded-xl px-4 py-3 text-xs sm:text-sm"
                >
                  {options.degree_levels.map((dl) => (
                    <option key={dl} value={dl}>
                      {dl}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="field-country"
                  className="block text-[11px] font-semibold text-zinc-300 uppercase tracking-wider mb-1.5"
                >
                  Negara Asal
                </label>
                <select
                  id="field-country"
                  name="Country"
                  value={form.Country}
                  onChange={handleChange}
                  className="w-full liquid-field rounded-xl px-4 py-3 text-xs sm:text-sm"
                >
                  {options.countries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="field-city"
                  className="block text-[11px] font-semibold text-zinc-300 uppercase tracking-wider mb-1.5"
                >
                  Kota
                </label>
                <select
                  id="field-city"
                  name="City"
                  value={form.City}
                  onChange={handleChange}
                  className="w-full liquid-field rounded-xl px-4 py-3 text-xs sm:text-sm"
                >
                  {cityOptions.map((ct) => (
                    <option key={ct} value={ct}>
                      {ct}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="field-semester"
                  className="block text-[11px] font-semibold text-zinc-300 uppercase tracking-wider mb-1.5"
                >
                  Semester
                </label>
                <select
                  id="field-semester"
                  name="Semester"
                  value={form.Semester}
                  onChange={handleChange}
                  className="w-full liquid-field rounded-xl px-4 py-3 text-xs sm:text-sm"
                >
                  {options.semesters.map((s) => (
                    <option key={s} value={s}>
                      Semester {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="field-section"
                  className="block text-[11px] font-semibold text-zinc-300 uppercase tracking-wider mb-1.5"
                >
                  Kelas
                </label>
                <select
                  id="field-section"
                  name="Section"
                  value={form.Section}
                  onChange={handleChange}
                  className="w-full liquid-field rounded-xl px-4 py-3 text-xs sm:text-sm"
                >
                  {options.sections.map((sec) => (
                    <option key={sec} value={sec}>
                      Kelas {sec}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-3">
              <div className="flex flex-wrap justify-between items-center gap-2 text-xs mb-2">
                <label
                  htmlFor="field-pending-courses"
                  className="text-zinc-300 font-semibold uppercase tracking-wider text-[11px]"
                >
                  Jumlah Mata Kuliah Tertunda
                </label>
                <span
                  className={`inline-flex items-center whitespace-nowrap shrink-0 px-3 py-1 rounded-full text-xs font-semibold tabular-nums ${
                    form.No_of_Pending_Courses === 0
                      ? 'bg-emerald-500/14 text-emerald-300'
                      : 'bg-rose-500/14 text-rose-300'
                  }`}
                >
                  {form.No_of_Pending_Courses === 0
                    ? '0 Matkul (All Clear)'
                    : `${form.No_of_Pending_Courses} Matkul Tertunda`}
                </span>
              </div>
              <input
                id="field-pending-courses"
                type="range"
                name="No_of_Pending_Courses"
                min="0"
                max="4"
                step="1"
                value={form.No_of_Pending_Courses}
                onChange={handleChange}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
              />
              <div className="flex justify-between text-[11px] text-zinc-400 mt-1.5 tabular-nums">
                <span>0 (Clear)</span>
                <span>1 Matkul</span>
                <span>2 Matkul</span>
                <span>3 Matkul</span>
                <span>4 Matkul</span>
              </div>
            </div>

            <div className="pt-3">
              <button
                type="submit"
                disabled={predictionLoading}
                className="liquid-pill-primary w-full py-3.5 px-6 rounded-2xl font-heading font-bold text-sm flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
              >
                <Cpu className="w-4 h-4 text-[#07080a]" />
                <span>
                  {predictionLoading ? 'Menganalisis Model...' : 'Jalankan Prediksi Status Akademik'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
