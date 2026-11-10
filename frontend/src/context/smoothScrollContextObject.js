import { createContext } from 'react'

export const SmoothScrollContext = createContext({
  lenisRef: { current: null },
  scrollTo: () => {},
  scrollToSection: () => {}
})

export const NAV_SCROLL_OFFSET = 96

export const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))
