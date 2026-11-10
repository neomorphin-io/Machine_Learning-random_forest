import React from 'react'

export const CrystalOctahedron = () => (
  <svg viewBox="0 0 120 120" className="w-16 h-16" aria-hidden="true">
    <polygon points="60,16 32,58 60,48" fill="rgba(255,255,255,0.22)" />
    <polygon points="60,16 88,58 60,48" fill="rgba(255,255,255,0.12)" />
    <polygon points="32,58 60,48 88,58 60,68" fill="rgba(255,255,255,0.16)" />
    <polygon points="60,104 32,58 60,68" fill="rgba(255,255,255,0.08)" />
    <polygon points="60,104 88,58 60,68" fill="rgba(255,255,255,0.04)" />
  </svg>
)

export const ChromeCross = () => (
  <svg viewBox="0 0 120 120" className="w-16 h-16" aria-hidden="true">
    <rect
      x="52"
      y="20"
      width="16"
      height="80"
      rx="8"
      transform="rotate(45 60 60)"
      fill="rgba(255,255,255,0.18)"
    />
    <rect
      x="52"
      y="20"
      width="16"
      height="80"
      rx="8"
      transform="rotate(-45 60 60)"
      fill="rgba(255,255,255,0.1)"
    />
    <circle cx="60" cy="60" r="4.5" fill="rgba(255,255,255,0.82)" />
  </svg>
)

export const ChromeEmblem = () => (
  <svg viewBox="0 0 120 120" className="w-16 h-16" aria-hidden="true">
    <path
      d="M60 18 L92 34 L92 64 C92 84 60 102 60 102 C60 102 28 84 28 64 L28 34 Z"
      fill="rgba(255,255,255,0.14)"
    />
    <path
      d="M60 28 L82 39 L82 62 C82 76 60 90 60 90 C60 90 38 76 38 62 L38 39 Z"
      fill="rgba(7,8,10,0.65)"
    />
    <polygon points="60,42 69,60 60,78 51,60" fill="rgba(255,255,255,0.78)" />
  </svg>
)

export const ChromePlatform = () => (
  <svg viewBox="0 0 120 120" className="w-16 h-16" aria-hidden="true">
    <circle cx="60" cy="60" r="36" fill="rgba(255,255,255,0.12)" />
    <ellipse cx="49" cy="41" rx="13" ry="6" transform="rotate(-25 49 41)" fill="rgba(255,255,255,0.22)" />
    <path
      d="M45 60 L55 70 L76 49"
      fill="none"
      stroke="#ffffff"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const ChromeSteps = () => (
  <svg viewBox="0 0 120 120" className="w-16 h-16" aria-hidden="true">
    <rect x="28" y="28" width="64" height="16" rx="8" fill="rgba(255,255,255,0.2)" />
    <rect x="24" y="52" width="64" height="16" rx="8" fill="rgba(255,255,255,0.13)" />
    <rect x="32" y="76" width="64" height="16" rx="8" fill="rgba(255,255,255,0.07)" />
  </svg>
)
