import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSmoothScroll } from '../../context/useSmoothScroll'

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const { lenisRef, scrollToSection } = useSmoothScroll()

  useEffect(() => {
    let cancelled = false
    let rafId = 0

    if (!hash) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true, force: true })
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }

      rafId = requestAnimationFrame(() => {
        if (!cancelled) {
          lenisRef.current?.resize()
          ScrollTrigger.refresh()
        }
      })

      return () => {
        cancelled = true
        if (rafId) cancelAnimationFrame(rafId)
      }
    }

    const targetId = hash.replace(/^#/, '')
    let attempts = 0

    const tryScrollToHash = () => {
      if (cancelled) return
      const el = document.getElementById(targetId)
      if (el) {
        lenisRef.current?.resize()
        scrollToSection(targetId, {
          duration: 0.85,
          onComplete: () => {
            lenisRef.current?.resize()
            ScrollTrigger.refresh()
          }
        })
        ScrollTrigger.refresh()
        return
      }
      attempts += 1
      if (attempts < 30) {
        rafId = requestAnimationFrame(tryScrollToHash)
      }
    }

    rafId = requestAnimationFrame(tryScrollToHash)

    return () => {
      cancelled = true
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [pathname, hash, lenisRef, scrollToSection])

  return null
}
