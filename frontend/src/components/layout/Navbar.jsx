import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore
} from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { GraduationCap, ArrowUpRight } from 'lucide-react'
import {
  NAV_WATER_PAD,
  createNavWaterState,
  drawNavWaterFrame,
  initNavWaterGL,
  stepNavWaterPhysics
} from '../../utils/liquidNavWebGL'

const MOBILE_MEDIA_QUERY = '(max-width: 767px)'

function subscribeMobile(callback) {
  const mql = window.matchMedia(MOBILE_MEDIA_QUERY)
  mql.addEventListener('change', callback)
  return () => mql.removeEventListener('change', callback)
}

function getIsMobileSnapshot() {
  return typeof window !== 'undefined' ? window.matchMedia(MOBILE_MEDIA_QUERY).matches : false
}

function useIsMobile() {
  return useSyncExternalStore(subscribeMobile, getIsMobileSnapshot, () => false)
}

const NAV_ICONS = {
  home: (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.5 11.2 12 4l8.5 7.2" />
      <path d="M6 9.6V20h12V9.6" />
      <path className="nv-door" d="M10 20v-5h4v5Z" />
    </svg>
  ),
  user: (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8.5" r="3.6" />
      <path d="M5 19.5c1.2-3.3 3.9-4.8 7-4.8s5.8 1.5 7 4.8" />
    </svg>
  ),
  dashboard: (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12a9 9 0 1 1-9-9" />
      <path d="M21.2 9.4A9 9 0 0 0 14.6 2.8v6.6h6.6Z" />
    </svg>
  ),
  batch: (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 3.5 8 4.4-8 4.4-8-4.4 8-4.4Z" />
      <path d="m4 12 8 4.4 8-4.4" />
      <path d="m4 16.5 8 4.4 8-4.4" />
    </svg>
  )
}

const NAV_ITEMS = [
  {
    to: '/',
    label: 'Beranda',
    mobileLabel: 'Beranda',
    end: true,
    icon: NAV_ICONS.home,
    fx: 'glow'
  },
  {
    to: '/analisis',
    label: 'Analisis Mahasiswa',
    mobileLabel: 'Analisis',
    icon: NAV_ICONS.user,
    fx: 'wave'
  },
  {
    to: '/dashboard',
    label: 'Dashboard & Statistik',
    mobileLabel: 'Dashboard',
    icon: NAV_ICONS.dashboard,
    fx: 'spin'
  },
  {
    to: '/batch',
    label: 'Simulasi Batch',
    mobileLabel: 'Batch',
    icon: NAV_ICONS.batch,
    fx: 'drop'
  }
]

function useScrolled(threshold = 28) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > threshold
      setScrolled((prev) => (prev === next ? prev : next))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}

function useLiquidNavTrack({ activeRoute, targetRoute, hoveredRoute, setHoveredRoute }) {
  const [glStatus, setGlStatus] = useState('on')
  const [iconFx, setIconFx] = useState({ index: -1, seq: 0 })

  const trackRef = useRef(null)
  const waterCanvasRef = useRef(null)
  const linkRefs = useRef({})
  const iconRefs = useRef({})
  const anchorPillRef = useRef(null)
  const fallbackDropRef = useRef(null)
  const waterStateRef = useRef(null)
  const dropTimerRef = useRef(null)
  const syncWaterRef = useRef(null)
  const syncAnchorRef = useRef(null)

  const getWaterState = useCallback(() => {
    if (!waterStateRef.current) {
      waterStateRef.current = createNavWaterState()
    }
    return waterStateRef.current
  }, [])

  const kickWaterLoop = useCallback(() => {
    const state = getWaterState()
    if (state.raf) return
    state.last = performance.now()

    const tick = (now) => {
      const dt = Math.min((now - state.last) / 1000, 1 / 30)
      state.last = now
      stepNavWaterPhysics(state, dt, now)
      drawNavWaterFrame(state, fallbackDropRef.current)

      const isAnimating =
        state.moving || state.rips.length > 0 || state.sats.length > 0 || state.mouse.s > 0.01
      if (state.visible && (!state.reduce || isAnimating)) {
        state.raf = requestAnimationFrame(tick)
      } else {
        state.raf = 0
      }
    }

    state.raf = requestAnimationFrame(tick)
  }, [getWaterState])

  const syncAnchorPill = useCallback(() => {
    const anchor = anchorPillRef.current
    const activeEl = linkRefs.current[activeRoute]
    if (!anchor || !activeEl || activeEl.offsetWidth <= 0) return

    const showAnchor = Boolean(hoveredRoute && hoveredRoute !== activeRoute)
    gsap.killTweensOf(anchor)
    gsap.set(anchor, { x: activeEl.offsetLeft, width: activeEl.offsetWidth })
    gsap.to(anchor, {
      opacity: showAnchor ? 1 : 0,
      duration: showAnchor ? 0.22 : 0.18,
      ease: 'power2.out'
    })
  }, [activeRoute, hoveredRoute])

  const syncWaterTarget = useCallback(() => {
    const track = trackRef.current
    const targetEl = linkRefs.current[targetRoute]
    if (!track || !targetEl || targetEl.offsetWidth <= 0) return

    const state = getWaterState()
    state.w = track.offsetWidth
    state.h = track.offsetHeight

    const t = state.target
    t.r = targetEl.offsetHeight / 2
    t.q = Math.max(0, targetEl.offsetWidth / 2 - t.r)
    t.cy = NAV_WATER_PAD + targetEl.offsetTop + targetEl.offsetHeight / 2
    const nextX = NAV_WATER_PAD + targetEl.offsetLeft + targetEl.offsetWidth / 2

    if (!state.ready) {
      state.a.x = nextX
      state.b.x = nextX
      state.q = t.q
      state.ready = true
    } else if (Math.abs(nextX - t.x) > 0.5) {
      state.lead = Math.abs(nextX - state.a.x) <= Math.abs(nextX - state.b.x) ? 0 : 1
      state.lagFrom = performance.now() + 70
      state.moving = true
      state.split = false
    }
    t.x = nextX

    const canvas = waterCanvasRef.current
    if (canvas) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const logW = state.w + NAV_WATER_PAD * 2
      const logH = state.h + NAV_WATER_PAD * 2
      const pxW = Math.round(logW * dpr)
      const pxH = Math.round(logH * dpr)
      if (canvas.width !== pxW || canvas.height !== pxH) {
        canvas.width = pxW
        canvas.height = pxH
        canvas.style.width = `${logW}px`
        canvas.style.height = `${logH}px`
      }
    }

    kickWaterLoop()
  }, [getWaterState, kickWaterLoop, targetRoute])

  useEffect(() => {
    const state = getWaterState()
    state.reduce = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)

    const canvas = waterCanvasRef.current
    const glc = canvas ? initNavWaterGL(canvas) : null
    state.glc = glc
    setGlStatus(glc ? 'on' : 'off')

    const onContextLost = (e) => {
      e.preventDefault()
      state.glc = null
      setGlStatus('off')
    }
    canvas?.addEventListener('webglcontextlost', onContextLost)

    const io =
      typeof IntersectionObserver !== 'undefined' && trackRef.current
        ? new IntersectionObserver(([entry]) => {
            state.visible = Boolean(entry?.isIntersecting)
            if (state.visible) kickWaterLoop()
          })
        : null
    if (trackRef.current) io?.observe(trackRef.current)

    const onVisibilityChange = () => {
      state.visible = document.visibilityState === 'visible'
      if (state.visible) kickWaterLoop()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      canvas?.removeEventListener('webglcontextlost', onContextLost)
      io?.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      cancelAnimationFrame(state.raf)
      state.raf = 0
      clearTimeout(dropTimerRef.current)
      glc?.dispose()
      state.glc = null
    }
  }, [getWaterState, kickWaterLoop])

  useLayoutEffect(() => {
    syncWaterRef.current = syncWaterTarget
    syncAnchorRef.current = syncAnchorPill
    syncWaterTarget()
    syncAnchorPill()
  }, [syncAnchorPill, syncWaterTarget])

  useEffect(() => {
    let active = true
    document.fonts?.ready?.then(() => {
      if (!active) return
      getWaterState().ready = false
      syncWaterRef.current?.()
      syncAnchorRef.current?.()
    })

    const track = trackRef.current
    if (!track || typeof ResizeObserver === 'undefined') return undefined

    let prevWidth = -1
    let prevHeight = -1
    const ro = new ResizeObserver(() => {
      if (!active) return
      const nextWidth = track.offsetWidth ?? 0
      const nextHeight = track.offsetHeight ?? 0
      if (nextWidth !== prevWidth || nextHeight !== prevHeight) {
        prevWidth = nextWidth
        prevHeight = nextHeight
        getWaterState().ready = false
        syncWaterRef.current?.()
        syncAnchorRef.current?.()
      }
    })
    ro.observe(track)

    return () => {
      active = false
      ro.disconnect()
    }
  }, [getWaterState])

  const toTrackLocal = (clientX, clientY) => {
    const rect = trackRef.current?.getBoundingClientRect()
    if (!rect) return null
    return {
      x: clientX - rect.left + NAV_WATER_PAD,
      y: clientY - rect.top + NAV_WATER_PAD
    }
  }

  const pushRipple = useCallback(
    (x, y, amp) => {
      const state = getWaterState()
      if (state.reduce) return
      state.rips.push({ x, y, age: 0, amp })
      kickWaterLoop()
    },
    [getWaterState, kickWaterLoop]
  )

  const handleTrackMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const pt = toTrackLocal(e.clientX, e.clientY)
    if (!pt) return
    const state = getWaterState()
    state.mouse.x = pt.x
    state.mouse.y = pt.y
    state.mouse.on = true
    kickWaterLoop()
  }

  const handleTrackLeave = () => {
    setHoveredRoute(null)
    getWaterState().mouse.on = false
    kickWaterLoop()
  }

  const handleTrackDown = (e) => {
    const pt = toTrackLocal(e.clientX, e.clientY)
    if (pt) pushRipple(pt.x, pt.y, 0.8)
  }

  const handleItemActivate = (item, idx) => {
    setIconFx((prev) => ({ index: idx, seq: prev.seq + 1 }))
    const icoEl = iconRefs.current[item.to]
    if (!icoEl) return

    const rect = icoEl.getBoundingClientRect()
    const pt = toTrackLocal(rect.left + rect.width / 2, rect.top + rect.height / 2)
    if (!pt) return

    if (item.fx === 'drop') {
      clearTimeout(dropTimerRef.current)
      dropTimerRef.current = setTimeout(() => {
        pushRipple(pt.x, getWaterState().target.cy, 1.35)
      }, 420)
    } else {
      pushRipple(pt.x, pt.y, 0.55)
    }
  }

  return {
    glStatus,
    iconFx,
    trackRef,
    waterCanvasRef,
    linkRefs,
    iconRefs,
    anchorPillRef,
    fallbackDropRef,
    handleTrackMove,
    handleTrackLeave,
    handleTrackDown,
    handleItemActivate
  }
}

function DesktopNavbar({ activeRoute, scrolled }) {
  const [hoveredRoute, setHoveredRoute] = useState(null)
  const targetRoute = hoveredRoute ?? activeRoute

  const dockRef = useRef(null)
  const glintRef = useRef(null)
  const glintQuickXRef = useRef(null)
  const glintQuickYRef = useRef(null)

  const {
    glStatus,
    iconFx,
    trackRef,
    waterCanvasRef,
    linkRefs,
    iconRefs,
    anchorPillRef,
    fallbackDropRef,
    handleTrackMove,
    handleTrackLeave,
    handleTrackDown,
    handleItemActivate
  } = useLiquidNavTrack({
    activeRoute,
    targetRoute,
    hoveredRoute,
    setHoveredRoute
  })

  useEffect(() => {
    const glint = glintRef.current
    if (!glint) return
    gsap.set(glint, { xPercent: -50, yPercent: -50, opacity: 0 })
    glintQuickXRef.current = gsap.quickTo(glint, 'x', { duration: 0.36, ease: 'power3.out' })
    glintQuickYRef.current = gsap.quickTo(glint, 'y', { duration: 0.36, ease: 'power3.out' })
    return () => {
      gsap.killTweensOf(glint)
    }
  }, [])

  const handleDockMove = (e) => {
    const dock = dockRef.current
    const glint = glintRef.current
    if (!dock || !glint) return

    const rect = dock.getBoundingClientRect()
    glintQuickXRef.current?.(e.clientX - rect.left)
    glintQuickYRef.current?.(e.clientY - rect.top)
    gsap.to(glint, {
      opacity: 1,
      duration: 0.22,
      overwrite: 'auto'
    })
  }

  const handleDockLeave = () => {
    const glint = glintRef.current
    if (!glint) return
    gsap.to(glint, {
      opacity: 0,
      duration: 0.34,
      ease: 'power2.out',
      overwrite: 'auto'
    })
  }

  return (
    <header
      className={`pointer-events-none sticky top-0 z-50 w-full mx-auto px-4 md:px-6 lg:px-8 pt-3 md:pt-3.5 pb-2 transition-[max-width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled ? 'max-w-6xl' : 'max-w-7xl'
      }`}
    >
      <div
        ref={dockRef}
        onMouseMove={handleDockMove}
        onMouseLeave={handleDockLeave}
        className={`pointer-events-auto w-full liquid-dock rounded-full px-3 lg:px-3.5 py-2 ${
          scrolled ? 'is-scrolled' : ''
        }`}
      >
        <div aria-hidden="true" className="liquid-dock-glass" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full overflow-hidden z-0"
        >
          <span
            ref={glintRef}
            style={{
              opacity: 0,
              background:
                'radial-gradient(circle, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.03) 48%, transparent 74%)'
            }}
            className="pointer-events-none absolute top-0 left-0 w-60 h-24 rounded-full blur-xl will-change-transform"
          />
        </div>

        <div className="relative z-10 w-full flex items-center justify-between gap-2.5 lg:gap-3 liquid-dock-content">
          <div className="flex items-center space-x-3 lg:space-x-6 min-w-0">
            <Link
              to="/"
              className="flex items-center space-x-2.5 cursor-pointer group shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-white/55 focus-visible:outline-offset-2"
            >
              <div className="w-8 h-8 rounded-full liquid-dock-badge flex items-center justify-center group-hover:scale-105 shrink-0">
                <GraduationCap className="w-4 h-4 text-white stroke-[2.1]" />
              </div>
              <div className="hidden lg:block text-left pr-1">
                <span className="font-heading font-bold text-[13px] tracking-tight text-white block leading-tight">
                  ML-RF
                </span>
                <span className="text-[10px] text-zinc-400 font-medium tracking-wide block leading-tight">
                  Academic Intelligence
                </span>
              </div>
            </Link>

            <nav
              aria-label="Navigasi Utama"
              onPointerMove={handleTrackMove}
              onPointerLeave={handleTrackLeave}
              onPointerDown={handleTrackDown}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setHoveredRoute(null)
                }
              }}
              className="relative min-w-0 overflow-x-auto overflow-y-hidden no-scrollbar py-3 -my-3 px-3 -mx-3"
            >
              <div
                ref={trackRef}
                data-gl={glStatus}
                className="liquid-nav-track relative flex items-center gap-0.5 lg:gap-1"
              >
                {/* WebGL 2-Ball Metaball Droplet + Ripples + Iridescent Lens */}
                <canvas
                  ref={waterCanvasRef}
                  aria-hidden="true"
                  className="liquid-nav-water"
                />

                {/* Subtle Halo Anchoring Current Active Route While Hovering Another Tab */}
                <span
                  ref={anchorPillRef}
                  aria-hidden="true"
                  style={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-y-0 left-0 rounded-full liquid-nav-anchor will-change-transform z-0"
                />

                {/* CSS Fallback Droplet (shown only when WebGL is disabled/unavailable) */}
                <span
                  ref={fallbackDropRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 rounded-full liquid-nav-pill-active z-0"
                />

                {NAV_ITEMS.map((item, idx) => {
                  const isHighlighted = item.to === targetRoute
                  const playFx = iconFx.index === idx

                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      ref={(node) => {
                        linkRefs.current[item.to] = node
                      }}
                      onClick={() => handleItemActivate(item, idx)}
                      onPointerEnter={(e) => {
                        if (e.pointerType !== 'touch') {
                          setHoveredRoute(item.to)
                        }
                      }}
                      onFocus={(e) => {
                        if (e.target.matches(':focus-visible')) {
                          setHoveredRoute(item.to)
                        }
                      }}
                      className={({ isActive }) =>
                        `liquid-nav-item relative z-10 shrink-0 h-9 px-2.5 lg:px-3.5 rounded-full inline-flex items-center gap-1.5 text-xs lg:text-[13px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-white/55 focus-visible:outline-offset-2 ${
                          isActive
                            ? 'text-white font-semibold'
                            : isHighlighted
                              ? 'text-white'
                              : 'text-zinc-400 hover:text-zinc-100'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            key={playFx ? iconFx.seq : 0}
                            ref={(node) => {
                              iconRefs.current[item.to] = node
                            }}
                            className={`nv-ico transition-colors duration-200 ${
                              isActive ? 'text-sky-400' : ''
                            }`}
                            data-fx={playFx ? item.fx : undefined}
                          >
                            {item.icon}
                          </span>
                          <span>{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  )
                })}
              </div>
            </nav>
          </div>

          <div className="flex items-center shrink-0">
            <Link
              to="/analisis"
              className="liquid-dock-cta rounded-full font-heading font-semibold text-xs lg:text-[13px] px-3.5 lg:px-5 py-2 flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            >
              <span>Prediksi AI</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

function MobileTopBar({ scrolled }) {
  return (
    <header className="pointer-events-none sticky top-0 z-50 w-full mx-auto px-3 pt-3 pb-1.5">
      <div
        className={`pointer-events-auto w-full liquid-dock rounded-full px-3 py-2 ${
          scrolled ? 'is-scrolled' : ''
        }`}
      >
        <div aria-hidden="true" className="liquid-dock-glass" />

        <div className="relative z-10 w-full flex items-center justify-between gap-2 liquid-dock-content">
          <Link
            to="/"
            className="flex items-center space-x-2.5 cursor-pointer group min-w-0 rounded-full focus-visible:outline-2 focus-visible:outline-white/55 focus-visible:outline-offset-2"
          >
            <div className="w-8 h-8 rounded-full liquid-dock-badge flex items-center justify-center group-hover:scale-105 shrink-0">
              <GraduationCap className="w-4 h-4 text-white stroke-[2.1]" />
            </div>
            <div className="text-left min-w-0 pr-1">
              <span className="font-heading font-bold text-[13px] tracking-tight text-white block leading-tight truncate">
                ML-RF
              </span>
              <span className="text-[10px] text-zinc-400 font-medium tracking-wide block leading-tight truncate">
                Academic Intelligence
              </span>
            </div>
          </Link>

          <Link
            to="/analisis"
            className="liquid-dock-cta rounded-full font-heading font-semibold text-xs px-3.5 py-2 flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
          >
            <span>Prediksi AI</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </header>
  )
}

function MobileBottomBar({ activeRoute, scrolled }) {
  const [hoveredRoute, setHoveredRoute] = useState(null)
  const targetRoute = hoveredRoute ?? activeRoute

  const {
    glStatus,
    iconFx,
    trackRef,
    waterCanvasRef,
    linkRefs,
    iconRefs,
    anchorPillRef,
    fallbackDropRef,
    handleTrackMove,
    handleTrackLeave,
    handleTrackDown,
    handleItemActivate
  } = useLiquidNavTrack({
    activeRoute,
    targetRoute,
    hoveredRoute,
    setHoveredRoute
  })

  return (
    <nav
      aria-label="Navigasi Utama"
      className="pointer-events-none fixed bottom-0 inset-x-0 z-50 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <div className="w-full max-w-md mx-auto">
        <div
          className={`pointer-events-auto w-full liquid-dock liquid-bottom-dock rounded-full p-1.5 ${
            scrolled ? 'is-scrolled' : ''
          }`}
        >
          <div aria-hidden="true" className="liquid-dock-glass" />

          <div
            ref={trackRef}
            data-gl={glStatus}
            onPointerMove={handleTrackMove}
            onPointerLeave={handleTrackLeave}
            onPointerDown={handleTrackDown}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setHoveredRoute(null)
              }
            }}
            className="liquid-nav-track relative z-10 grid grid-cols-4 items-center gap-1 w-full liquid-dock-content"
          >
            {/* WebGL 2-Ball Metaball Droplet + Ripples + Iridescent Lens */}
            <canvas
              ref={waterCanvasRef}
              aria-hidden="true"
              className="liquid-nav-water"
            />

            {/* Subtle Halo Anchoring Current Active Route While Focus-Hovering Another Tab */}
            <span
              ref={anchorPillRef}
              aria-hidden="true"
              style={{ opacity: 0 }}
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full liquid-nav-anchor will-change-transform z-0"
            />

            {/* CSS Fallback Droplet (shown only when WebGL is disabled/unavailable) */}
            <span
              ref={fallbackDropRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full liquid-nav-pill-active z-0"
            />

            {NAV_ITEMS.map((item, idx) => {
              const isHighlighted = item.to === targetRoute
              const playFx = iconFx.index === idx

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  aria-label={item.label}
                  ref={(node) => {
                    linkRefs.current[item.to] = node
                  }}
                  onClick={() => handleItemActivate(item, idx)}
                  onFocus={(e) => {
                    if (e.target.matches(':focus-visible')) {
                      setHoveredRoute(item.to)
                    }
                  }}
                  className={({ isActive }) =>
                    `liquid-nav-item liquid-nav-item--mobile relative z-10 h-[50px] px-1 rounded-full flex flex-col items-center justify-center gap-1 text-[10px] leading-none font-medium whitespace-nowrap select-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-white/55 focus-visible:outline-offset-2 ${
                      isActive
                        ? 'text-white font-semibold'
                        : isHighlighted
                          ? 'text-white'
                          : 'text-zinc-400 active:text-zinc-100'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        key={playFx ? iconFx.seq : 0}
                        ref={(node) => {
                          iconRefs.current[item.to] = node
                        }}
                        className={`nv-ico transition-colors duration-200 ${
                          isActive ? 'text-sky-400' : ''
                        }`}
                        data-fx={playFx ? item.fx : undefined}
                      >
                        {item.icon}
                      </span>
                      <span className="truncate max-w-full px-0.5">{item.mobileLabel}</span>
                    </>
                  )}
                </NavLink>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default function Navbar() {
  const { pathname } = useLocation()
  const isMobile = useIsMobile()
  const scrolled = useScrolled()

  const activeItem = NAV_ITEMS.find((item) =>
    item.end ? pathname === item.to : pathname.startsWith(item.to)
  )
  const activeRoute = activeItem?.to || '/'

  return isMobile ? (
    <>
      <MobileTopBar scrolled={scrolled} />
      <MobileBottomBar activeRoute={activeRoute} scrolled={scrolled} />
    </>
  ) : (
    <DesktopNavbar activeRoute={activeRoute} scrolled={scrolled} />
  )
}
