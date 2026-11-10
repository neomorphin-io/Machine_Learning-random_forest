import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  SmoothScrollContext,
  NAV_SCROLL_OFFSET,
  easeOutExpo
} from './smoothScrollContextObject'

gsap.registerPlugin(ScrollTrigger)

export function LenisProvider({ children }) {
  const lenisRef = useRef(null)

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenisInstance = null
    let tickCallback = null
    let resizeObserver = null
    let refreshRaf = 0

    const teardown = () => {
      if (refreshRaf) {
        cancelAnimationFrame(refreshRaf)
        refreshRaf = 0
      }
      if (resizeObserver) {
        resizeObserver.disconnect()
        resizeObserver = null
      }
      if (tickCallback) {
        gsap.ticker.remove(tickCallback)
        tickCallback = null
      }
      if (lenisInstance) {
        lenisInstance.destroy()
        lenisInstance = null
      }
      lenisRef.current = null
    }

    const setup = () => {
      teardown()
      if (reducedMotionQuery.matches) {
        return
      }

      const lenis = new Lenis({
        lerp: 0.12,
        smoothWheel: true,
        anchors: {
          offset: -NAV_SCROLL_OFFSET
        }
      })

      lenisInstance = lenis
      lenisRef.current = lenis

      lenis.on('scroll', ScrollTrigger.update)

      const onTick = (time) => {
        lenis.raf(1000 * time)
      }
      tickCallback = onTick
      gsap.ticker.add(onTick)
      gsap.ticker.lagSmoothing(0)

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          if (refreshRaf) return
          refreshRaf = requestAnimationFrame(() => {
            refreshRaf = 0
            lenis.resize()
            ScrollTrigger.refresh()
          })
        })
        resizeObserver.observe(document.body)
      }
    }

    setup()

    const handleMotionChange = () => {
      setup()
      ScrollTrigger.refresh()
    }

    reducedMotionQuery.addEventListener('change', handleMotionChange)
    return () => {
      reducedMotionQuery.removeEventListener('change', handleMotionChange)
      teardown()
    }
  }, [])

  const scrollTo = useCallback((target, options = {}) => {
    const lenis = lenisRef.current
    if (lenis) {
      lenis.scrollTo(target, {
        duration: 1.05,
        easing: easeOutExpo,
        ...options
      })
      return
    }

    if (typeof target === 'number') {
      window.scrollTo({
        top: target,
        behavior: options.immediate ? 'instant' : 'auto'
      })
      return
    }

    const el = typeof target === 'string' ? document.querySelector(target) : target
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY + (options.offset ?? 0)
      window.scrollTo({ top: Math.max(0, y), behavior: 'auto' })
    }
  }, [])

  const scrollToSection = useCallback(
    (sectionId, options = {}) => {
      if (!sectionId || sectionId === 'hero' || sectionId === 'top') {
        scrollTo(0, options)
        return
      }
      const el = document.getElementById(sectionId)
      if (!el) return
      scrollTo(el, {
        offset: -NAV_SCROLL_OFFSET,
        ...options
      })
    },
    [scrollTo]
  )

  const value = useMemo(
    () => ({
      lenisRef,
      scrollTo,
      scrollToSection
    }),
    [scrollTo, scrollToSection]
  )

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>
}
