import React, { useMemo } from 'react'
import { Bar, Doughnut } from 'react-chartjs-2'
import { PieChart as PieChartIcon, BarChart3 } from 'lucide-react'
import '../../../components/charts/ChartSetup'
import { STATUS_COLOR_MAP, STATUS_ORDER } from '../../../constants/academicDefaults'
import { useAcademic } from '../../../context/useAcademic'

const DOUGHNUT_OPTIONS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: { color: '#d4d4d8', font: { size: 11 }, boxWidth: 12 }
    }
  },
  cutout: '72%'
}

const STACKED_BAR_OPTIONS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
      labels: { color: '#d4d4d8', font: { size: 11 }, boxWidth: 10 }
    }
  },
  scales: {
    x: {
      stacked: true,
      grid: { display: false },
      ticks: { color: '#a1a1aa', font: { size: 10 } }
    },
    y: {
      stacked: true,
      grid: { color: 'rgba(255, 255, 255, 0.05)' },
      ticks: { color: '#a1a1aa', font: { size: 10 } }
    }
  }
}

export default function AnalyticsChartsRow() {
  const { stats } = useAcademic()
  const totalStudents = (stats?.total_students || 10000).toLocaleString()

  const doughnutData = useMemo(() => {
    const counts = stats?.status_counts || {}
    const labels = STATUS_ORDER.filter((status) => status in counts)
    Object.keys(counts).forEach((k) => {
      if (!labels.includes(k)) labels.push(k)
    })

    return {
      labels,
      datasets: [
        {
          data: labels.map((label) => counts[label] || 0),
          backgroundColor: labels.map((label) => STATUS_COLOR_MAP[label]?.solid || '#a1a1aa'),
          borderWidth: 0
        }
      ]
    }
  }, [stats])

  const stackedBarData = useMemo(() => {
    const dist = stats?.pending_courses_dist || {}
    const categories = ['All Clear', 'Fail', 'Dropped', 'Not Registered', 'Withdraw']

    return {
      labels: ['0 Matkul', '1 Matkul', '2 Matkul', '3 Matkul', '4 Matkul'],
      datasets: categories.map((cat) => ({
        label: cat,
        data: [0, 1, 2, 3, 4].map((num) => dist[String(num)]?.[cat] || 0),
        backgroundColor: STATUS_COLOR_MAP[cat]?.solid || '#a1a1aa',
        borderWidth: 0,
        borderRadius: 4
      }))
    }
  }, [stats])

  return (
    <div data-reveal-group className="grid grid-cols-1 lg:grid-cols-12 gap-7">
      <div className="lg:col-span-5">
        <div data-reveal className="liquid-panel rounded-[28px] p-6 sm:p-8 h-full">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading text-base font-bold text-white flex items-center space-x-2">
              <PieChartIcon className="w-4 h-4 text-zinc-300" />
              <span>Proporsi Status Kelulusan</span>
            </h3>
            <span className="text-xs text-zinc-400 tabular-nums">{totalStudents} Data</span>
          </div>
          <div className="h-64 liquid-well rounded-2xl p-4 relative flex items-center justify-center">
            <Doughnut data={doughnutData} options={DOUGHNUT_OPTIONS} />
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div data-reveal className="liquid-panel rounded-[28px] p-6 sm:p-8 h-full">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading text-base font-bold text-white flex items-center space-x-2">
              <BarChart3 className="w-4 h-4 text-zinc-300" />
              <span>Distribusi Status vs Pending Course</span>
            </h3>
            <span className="text-xs text-zinc-400">0 - 4 Matkul</span>
          </div>
          <div className="h-64 liquid-well rounded-2xl p-4">
            <Bar data={stackedBarData} options={STACKED_BAR_OPTIONS} />
          </div>
        </div>
      </div>
    </div>
  )
}
