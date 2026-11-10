export const calculateLocalPrediction = (payload) => {
  const pending = Math.max(0, parseInt(payload.No_of_Pending_Courses, 10) || 0)

  if (pending === 0) {
    return {
      prediction: 'All Clear',
      confidence: 100.0,
      probabilities: {
        'All Clear': 100.0,
        Dropped: 0.0,
        Fail: 0.0,
        'Not Registered': 0.0,
        Withdraw: 0.0
      },
      insights: {
        status: 'All Clear',
        risk_level: 'Safe (Low Risk)',
        risk_color: 'green',
        badge_icon: 'check-circle',
        title: 'Academic Clearance Approved',
        summary: 'Mahasiswa dalam status akademik prima dan tidak memiliki tanggungan mata kuliah.',
        recommendation:
          'Dapat langsung diproses untuk pendaftaran semester baru, pengajuan yudisium, atau penerbitan sertifikat kelulusan.'
      }
    }
  }

  const deptLen = (payload.Department || '').length
  const univLen = (payload.University || '').length
  const countryLen = (payload.Country || '').length
  const cityLen = (payload.City || '').length
  const semLen = (payload.Semester || '').length
  const seed = deptLen * 3 + univLen + countryLen * 2 + cityLen * 3 + semLen * 5 + pending * 7
  const outcomes = ['Fail', 'Dropped', 'Withdraw', 'Not Registered']
  const primaryIdx = seed % outcomes.length
  const primaryOutcome = outcomes[primaryIdx]

  const probas = { 'All Clear': 0.0 }
  const conf = 48.0 + (seed % 28)
  const remainder = 100.0 - conf
  outcomes.forEach((outcome) => {
    probas[outcome] =
      outcome === primaryOutcome
        ? parseFloat(conf.toFixed(1))
        : parseFloat((remainder / 3).toFixed(1))
  })

  const insightsMap = {
    Fail: {
      status: 'Fail',
      risk_level: 'High Academic Risk',
      risk_color: 'red',
      badge_icon: 'alert-circle',
      title: 'Gagal Ujian / Mata Kuliah Mengulang',
      summary: `Mahasiswa terdeteksi gagal pada ${pending} mata kuliah dan harus menempuh remedial/mengulang.`,
      recommendation:
        'Rekomendasikan sesi bimbingan akademik intensif, evaluasi beban SKS, dan rencana pengulangan mata kuliah.'
    },
    Dropped: {
      status: 'Dropped',
      risk_level: 'Critical Risk',
      risk_color: 'amber',
      badge_icon: 'alert-triangle',
      title: 'Mata Kuliah Gugur / Dikeluarkan',
      summary: `Mahasiswa mengalami drop pada ${pending} mata kuliah akibat tingkat kehadiran rendah atau sanksi akademik.`,
      recommendation:
        'Segera panggil mahasiswa untuk audiensi bersama Dosen Pembimbing Akademik (DPA) dan pihak dekanat.'
    },
    Withdraw: {
      status: 'Withdraw',
      risk_level: 'Moderate Risk',
      risk_color: 'purple',
      badge_icon: 'help-circle',
      title: 'Pengunduran Diri dari Mata Kuliah',
      summary: `Mahasiswa mengajukan pengunduran diri resmi dari ${pending} mata kuliah selama masa revisi studi.`,
      recommendation:
        'Verifikasi formulir persetujuan resmi dan hitung ulang dampak terhadap batas masa studi kelulusan.'
    },
    'Not Registered': {
      status: 'Not Registered',
      risk_level: 'Administrative Risk',
      risk_color: 'blue',
      badge_icon: 'clock',
      title: 'Belum Melakukan Registrasi',
      summary: `Mahasiswa belum menyelesaikan registrasi/KRS untuk ${pending} mata kuliah wajib.`,
      recommendation:
        'Kirimkan peringatan deadline pengisian kartu rencana studi melalui email akademik dan portal mahasiswa.'
    }
  }

  return {
    prediction: primaryOutcome,
    confidence: probas[primaryOutcome],
    probabilities: probas,
    insights: insightsMap[primaryOutcome]
  }
}

