const convexSquircle = (x) => Math.pow(1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 4), 0.25)

export function isChromiumEngine() {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent || ''
  return /Chrome|Chromium|Edg|OPR|Brave/.test(ua) && !/Firefox/.test(ua)
}

function calculateRefractionProfile(glassThickness, bezelWidth, ior, samples = 128) {
  const eta = 1 / ior
  const profile = new Float64Array(samples)

  const refract = (nx, ny) => {
    const dot = ny
    const k = 1 - eta * eta * (1 - dot * dot)
    if (k < 0) return null
    const sq = Math.sqrt(k)
    return [-(eta * dot + sq) * nx, eta - (eta * dot + sq) * ny]
  }

  for (let i = 0; i < samples; i++) {
    const x = i / samples
    const y = convexSquircle(x)
    const dx = x < 0.999 ? 0.0001 : -0.0001
    const y2 = convexSquircle(x + dx)
    const deriv = (y2 - y) / dx
    const mag = Math.sqrt(deriv * deriv + 1)
    const ref = refract(-deriv / mag, -1 / mag)
    if (!ref || Math.abs(ref[1]) < 1e-6) {
      profile[i] = 0
      continue
    }
    profile[i] = ref[0] * ((y * bezelWidth + glassThickness) / ref[1])
  }

  return profile
}

function generateDisplacementMap(w, h, r, bezelWidth, profile, maxDisp) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  const img = ctx.createImageData(w, h)
  const d = img.data
  for (let i = 0; i < d.length; i += 4) {
    d[i] = 128
    d[i + 1] = 128
    d[i + 2] = 0
    d[i + 3] = 255
  }

  const rSq = r * r
  const r1Sq = (r + 1) * (r + 1)
  const rBSq = Math.max(r - bezelWidth, 0) ** 2
  const wB = w - r * 2
  const hB = h - r * 2
  const sampleCount = profile.length

  for (let y1 = 0; y1 < h; y1++) {
    for (let x1 = 0; x1 < w; x1++) {
      const x = x1 < r ? x1 - r : x1 >= w - r ? x1 - r - wB : 0
      const y = y1 < r ? y1 - r : y1 >= h - r ? y1 - r - hB : 0
      const dSq = x * x + y * y
      if (dSq > r1Sq || dSq < rBSq) continue

      const dist = Math.sqrt(dSq)
      const fromSide = r - dist
      const opacity = dSq < rSq ? 1 : 1 - (dist - r)
      if (opacity <= 0 || dist === 0) continue

      const cos = x / dist
      const sin = y / dist
      const bi = Math.min(Math.max(((fromSide / bezelWidth) * sampleCount) | 0, 0), sampleCount - 1)
      const disp = profile[bi] || 0
      const dX = (-cos * disp) / maxDisp
      const dY = (-sin * disp) / maxDisp
      const idx = (y1 * w + x1) * 4

      d[idx] = Math.max(0, Math.min(255, (128 + dX * 127 * opacity + 0.5) | 0))
      d[idx + 1] = Math.max(0, Math.min(255, (128 + dY * 127 * opacity + 0.5) | 0))
    }
  }

  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL('image/png')
}

function generateSpecularMap(w, h, r, bezelWidth, angle = Math.PI / 3.4) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  const img = ctx.createImageData(w, h)
  const d = img.data
  d.fill(0)

  const rSq = r * r
  const r1Sq = (r + 1) * (r + 1)
  const rBSq = Math.max(r - bezelWidth, 0) ** 2
  const wB = w - r * 2
  const hB = h - r * 2
  const svX = Math.cos(angle)
  const svY = Math.sin(angle)

  for (let y1 = 0; y1 < h; y1++) {
    for (let x1 = 0; x1 < w; x1++) {
      const x = x1 < r ? x1 - r : x1 >= w - r ? x1 - r - wB : 0
      const y = y1 < r ? y1 - r : y1 >= h - r ? y1 - r - hB : 0
      const dSq = x * x + y * y
      if (dSq > r1Sq || dSq < rBSq) continue

      const dist = Math.sqrt(dSq)
      const fromSide = r - dist
      const opacity = dSq < rSq ? 1 : 1 - (dist - r)
      if (opacity <= 0 || dist === 0) continue

      const cos = x / dist
      const sin = -y / dist
      const rawDot = cos * svX + sin * svY
      const dot = Math.max(Math.abs(rawDot), Math.abs(rawDot) * 0.65)
      const edge = Math.sqrt(Math.max(0, 1 - (1 - Math.min(fromSide / 1.4, 1)) ** 2))
      const coeff = Math.min(1, dot * edge * 1.15)
      const col = Math.min(255, (255 * coeff) | 0)
      const alpha = Math.min(255, (col * coeff * opacity) | 0)
      const idx = (y1 * w + x1) * 4

      d[idx] = col
      d[idx + 1] = col
      d[idx + 2] = col
      d[idx + 3] = alpha
    }
  }

  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL('image/png')
}

export function buildLiquidGlassFilterData({
  width,
  height,
  radius,
  glassThickness = 26,
  bezelWidth = 15,
  ior = 1.62,
  blur = 5.5,
  specularOpacity = 0.42,
  specularSaturation = 1.75,
  scaleRatio = 0.46,
  maxScale = 16
}) {
  if (typeof document === 'undefined') return null

  const w = Math.max(40, Math.round(width))
  const h = Math.max(24, Math.round(height))
  const r = Math.max(6, Math.min(Math.floor(radius), Math.floor(w / 2), Math.floor(h / 2)))
  const clampedBezel = Math.max(2, Math.min(bezelWidth, r - 1, Math.floor(Math.min(w, h) / 2) - 1))

  const profile = calculateRefractionProfile(glassThickness, clampedBezel, ior, 128)
  const maxDisp = Math.max(...Array.from(profile, Math.abs), 1)
  const dispUrl = generateDisplacementMap(w, h, r, clampedBezel, profile, maxDisp)
  const specUrl = generateSpecularMap(w, h, r, Math.min(r - 1, clampedBezel * 1.65))

  if (!dispUrl || !specUrl) return null

  return {
    width: w,
    height: h,
    dispUrl,
    specUrl,
    scale: Math.min(maxDisp * scaleRatio, maxScale),
    blur,
    specularOpacity,
    specularSaturation
  }
}

