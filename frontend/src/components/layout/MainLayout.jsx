import React, { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from '../common/ScrollToTop'

export default function MainLayout() {
  useEffect(() => {
    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return
      const card = e.target?.closest?.('.liquid-card, .liquid-panel-elevated')
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--lx', `${(e.clientX - rect.left).toFixed(1)}px`)
      card.style.setProperty('--ly', `${(e.clientY - rect.top).toFixed(1)}px`)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  return (
    <div className="min-h-screen liquid-canvas text-zinc-100 flex flex-col relative font-sans selection:bg-white/25 selection:text-white">
      <ScrollToTop />

      <Navbar />

      <main className="relative z-10 flex-1 w-full flex flex-col">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
