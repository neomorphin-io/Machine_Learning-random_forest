import { useContext, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SmoothScrollContext } from './smoothScrollContextObject'

gsap.registerPlugin(ScrollTrigger)

const createRevealFrom = () => ({ autoAlpha: 0, y: 22, scale: 0.968 })

const createRevealTo = (overrides = {}) => ({
  autoAlpha: 1,
  y: 0,
  scale: 1,
  duration: 0.85,
  ease: 'expo.out',
  overwrite: 'auto',
  clearProps: 'transform,opacity,visibility',
  ...overrides
})

export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}

export function useScrollChoreography(containerRef) {
  useEffect(() => {
    const root = containerRef?.current
    if (!root) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const pendingChecks = []
      const animatedNodes = []

      const markRevealed = (el) => {
        el.dataset.revealed = '1'
        animatedNodes.push(el)
      }

      // 1. Section header rule, eyebrow & tick choreography ([data-choreo])
      const choreoBlocks = Array.from(root.querySelectorAll('[data-choreo]'))
      choreoBlocks.forEach((block) => {
        const rule = block.querySelector('[data-draw-rule]')
        const eyebrow = block.querySelector('[data-draw-eyebrow]')
        const ticks = Array.from(block.querySelectorAll('[data-draw-tick]'))

        if (rule) gsap.set(rule, { scaleX: 0, transformOrigin: 'left center' })
        if (eyebrow) gsap.set(eyebrow, createRevealFrom())
        if (ticks.length) gsap.set(ticks, { scale: 0.85, autoAlpha: 0 })

        const playChoreo = () => {
          if (block.dataset.revealed === '1') return
          markRevealed(block)
          const tl = gsap.timeline()
          if (rule) {
            tl.to(
              rule,
              {
                scaleX: 1,
                duration: 0.6,
                ease: 'power2.out',
                clearProps: 'transform'
              },
              0
            )
          }
          if (eyebrow) {
            tl.to(eyebrow, createRevealTo(), 0.06)
          }
          if (ticks.length) {
            tl.to(
              ticks,
              {
                scale: 1,
                autoAlpha: 1,
                duration: 0.38,
                ease: 'power3.out',
                stagger: 0.05,
                clearProps: 'transform,opacity,visibility'
              },
              0.14
            )
          }
        }

        ScrollTrigger.create({
          trigger: block,
          start: 'top 92%',
          once: true,
          onEnter: playChoreo
        })
        pendingChecks.push({ el: block, run: playChoreo })
      })

      // 2. Standalone reveal targets (not controlled by a parent group)
      const standaloneReveals = Array.from(
        root.querySelectorAll('[data-reveal]:not([data-reveal-group] [data-reveal])')
      )
      standaloneReveals.forEach((el) => {
        gsap.set(el, createRevealFrom())
        const playReveal = () => {
          if (el.dataset.revealed === '1') return
          markRevealed(el)
          gsap.to(el, createRevealTo())
        }
        ScrollTrigger.create({
          trigger: el,
          start: 'top 92%',
          once: true,
          onEnter: playReveal
        })
        pendingChecks.push({ el, run: playReveal })
      })

      // 3. Staggered reveal groups ([data-reveal-group])
      const revealGroups = Array.from(root.querySelectorAll('[data-reveal-group]'))
      revealGroups.forEach((group) => {
        const items = Array.from(group.querySelectorAll('[data-reveal]'))
        if (!items.length) return

        const groupRect = group.getBoundingClientRect()
        const horizontalDelays = items.map((item, idx) => {
          if (groupRect.width <= 0) return idx * 0.04
          const ratio = (item.getBoundingClientRect().left - groupRect.left) / groupRect.width
          return Math.max(0, Math.min(0.22, ratio * 0.16))
        })

        gsap.set(items, createRevealFrom())

        if (group.hasAttribute('data-reveal-immediate') || group.closest('#hero')) {
          items.forEach(markRevealed)
          gsap.to(
            items,
            createRevealTo({
              stagger: 0.055
            })
          )
          return
        }

        items.forEach((item, idx) => {
          const playItem = () => {
            if (item.dataset.revealed === '1') return
            markRevealed(item)
            gsap.to(
              item,
              createRevealTo({
                delay: horizontalDelays[idx]
              })
            )
          }
          ScrollTrigger.create({
            trigger: item,
            start: 'top 94%',
            once: true,
            onEnter: playItem
          })
          pendingChecks.push({ el: item, run: playItem })
        })
      })

      // 4. Subtle fluid horizontal scroll-scrub parallax ([data-parallax-x])
      const parallaxItems = Array.from(root.querySelectorAll('[data-parallax-x]'))
      parallaxItems.forEach((el) => {
        const shift = parseFloat(el.getAttribute('data-parallax-x') || '0')
        if (!shift) return
        gsap.fromTo(
          el,
          { x: -shift },
          {
            x: shift,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section') || el.parentElement || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6
            }
          }
        )
      })

      // Ensure elements already visible or scrolled past never remain hidden
      const sweepVisible = () => {
        const threshold = (window.innerHeight || 800) * 0.96
        pendingChecks.forEach(({ el, run }) => {
          if (el.dataset.revealed === '1') return
          const rect = el.getBoundingClientRect()
          if (rect.top <= threshold) {
            run()
          }
        })
      }

      ScrollTrigger.addEventListener('refresh', sweepVisible)
      ScrollTrigger.refresh()
      sweepVisible()

      return () => {
        ScrollTrigger.removeEventListener('refresh', sweepVisible)
        animatedNodes.forEach((el) => {
          delete el.dataset.revealed
        })
      }
    })

    return () => {
      mm.revert()
    }
  }, [containerRef])
}
