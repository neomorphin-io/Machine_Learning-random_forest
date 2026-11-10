import React from 'react'
import { Loader2 } from 'lucide-react'

export default function PageLoader() {
  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-24 flex flex-col items-center justify-center space-y-4 animate-fadeIn">
      <div className="liquid-panel rounded-2xl px-6 py-5 flex items-center space-x-3.5">
        <Loader2 className="w-5 h-5 text-white animate-spin" />
        <span className="text-xs font-medium tracking-wide text-zinc-300">
          Memuat modul halaman...
        </span>
      </div>
    </div>
  )
}
