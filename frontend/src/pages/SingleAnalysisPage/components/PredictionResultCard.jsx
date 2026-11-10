import React, { useMemo } from 'react'
import { Bar } from 'react-chartjs-2'
import { Shield, CheckCircle2, AlertCircle } from 'lucide-react'
import '../../../components/charts/ChartSetup'
import { STATUS_COLOR_MAP, STATUS_ORDER } from '../../../constants/academicDefaults'
import { useAcademic } from '../../../context/useAcademic'

const BAR_CHART_OPTIONS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    y: {
      beginAtZero: true,
      max: 100,
      grid: { color: 'rgba(255, 255, 255, 0.05)' },
      ticks: { color: '#a1a1aa', font: { size: 10 } }
    },
    x: {
      grid: { display: false },
      ticks: { color: '#e4e4e7', font: { size: 10 } }
    }
  }
}

export default function PredictionResultCard() {
  const { prediction } = useAcademic()

  const probChartData = useMemo(() => {
    if (!prediction?.probabilities) return null

    const labels = STATUS_ORDER.filter((status) => status in prediction.probabilities)
    Object.keys(prediction.probabilities).forEach((k) => {
      if (!labels.includes(k)) labels.push(k)
    })

    return {
      labels,
      datasets: [
        {
          label: 'Probabilitas (%)',
          data: labels.map((label) => prediction.probabilities[label] ?? 0),
          backgroundColor: labels.map((label) => STATUS_COLOR_MAP[label]?.solid || '#a1a1aa'),
          borderWidth: 0,
          borderRadius: 6
        }
      ]
    }
  }, [prediction])

  return (
    <div className="lg:col-span-5 lg:sticky lg:top-28">
      <div data-reveal>
        <div className="liquid-panel-elevated rounded-[28px] p-6 sm:p-8 flex flex-col justify-between min-h-[540px]">
          {prediction ? (
            <div className="space-y-5">
              <div className="flex justify-between items-start gap-3">
                <div>
                  <span
                    className={`inline-flex items-center whitespace-nowrap space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                      prediction.prediction === 'All Clear'
                        ? 'bg-emerald-500/14 text-emerald-300'
                        : 'bg-rose-500/14 text-rose-300'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                    <span>{prediction.insights.risk_level}</span>
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-white mt-3">
                    {prediction.prediction}
                  </h3>
                  <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                    {prediction.insights.summary}
                  </p>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-white/[0.07] flex items-center justify-center shrink-0">
                  {prediction.prediction === 'All Clear' ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-300" />
                  ) : (
                    <AlertCircle className="w-6 h-6 text-amber-300" />
                  )}
                </div>
              </div>

              <div className="liquid-well rounded-2xl p-4">
                <div className="flex justify-between items-center text-xs mb-2">
                  <span className="text-zinc-400 font-medium">Confidence Score</span>
                  <span className="font-heading font-bold text-white text-sm tabular-nums">
                    {prediction.confidence}%
                  </span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-white h-full rounded-full transition-all duration-500"
                    style={{ width: `${prediction.confidence}%` }}
                  />
                </div>
              </div>

              {probChartData && (
                <div>
                  <h4 className="text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-2">
                    Distribusi Probabilitas Kelas
                  </h4>
                  <div className="h-44 w-full liquid-well rounded-2xl p-3 flex items-center justify-center">
                    <Bar data={probChartData} options={BAR_CHART_OPTIONS} />
                  </div>
                </div>
              )}

              <div className="liquid-well p-4 rounded-2xl text-xs space-y-1">
                <span className="font-semibold uppercase tracking-wider text-[10px] text-zinc-200 block">
                  Rekomendasi Tindakan Akademik
                </span>
                <p className="text-zinc-300 text-xs leading-relaxed">
                  {prediction.insights.recommendation}
                </p>
              </div>
            </div>
          ) : (
            <div className="my-auto text-center py-12 text-zinc-400 text-xs">
              Sedang memproses analisis...
            </div>
          )}

          <div className="pt-4 mt-4 flex items-center justify-between text-[11px] text-zinc-400">
            <span className="flex items-center space-x-1.5">
              <Shield className="w-3.5 h-3.5 text-zinc-300" />
              <span>Random Forest Model</span>
            </span>
            <span>Status: Terkalibrasi</span>
          </div>
        </div>
      </div>
    </div>
  )
}
