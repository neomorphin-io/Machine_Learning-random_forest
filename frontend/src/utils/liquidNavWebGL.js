export const NAV_WATER_PAD = 12

const VERTEX_SHADER = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`

// SDF two-ball metaball + pinched satellite droplets + concentric ripples + iridescent Fresnel lens
const FRAGMENT_SHADER = `
precision highp float;

uniform vec2 uLogSize;
uniform vec2 uBufSize;
uniform float uTime;
uniform vec4 uPill;
uniform vec4 uBlob[6];
uniform float uSy[6];
uniform vec4 uRip[6];
uniform vec3 uMouse;
uniform float uAmb;

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float sdCapsule(vec2 p, vec4 B, float sy) {
  p -= B.xy;
  p.y /= sy;
  p.x = max(abs(p.x) - B.z, 0.0);
  return (length(p) - B.w) * min(1.0, sy);
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float dropD(vec2 p) {
  float d = 1e4;
  for (int i = 0; i < 6; i++) {
    if (uBlob[i].w > 0.5) {
      d = smin(d, sdCapsule(p, uBlob[i], uSy[i]), 13.0);
    }
  }
  return d;
}

float pillD(vec2 p) {
  vec2 halfSize = uPill.zw * 0.5;
  return sdRoundBox(p - uPill.xy - halfSize, halfSize, halfSize.y);
}

float lensProfile(float d, float w) {
  float t = clamp(-d / w, 0.0, 1.0);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}

float waves(vec2 p) {
  float w = 0.0;
  for (int i = 0; i < 6; i++) {
    vec4 R = uRip[i];
    if (R.w > 0.0) {
      float x = length(p - R.xy) - R.z * 235.0;
      w += R.w * exp(-R.z * 1.75) * sin(x * 0.3) * exp(-(x * x) / 680.0);
    }
  }
  vec2 m = p - uMouse.xy;
  w += uMouse.z * 3.4 * exp(-dot(m, m) / 960.0);
  w += uAmb * (sin(p.x * 0.05 + uTime * 1.2) * 0.42 + sin(p.x * 0.13 - uTime * 0.85 + p.y * 0.2) * 0.22);
  return w;
}

float surfaceHeight(vec2 p, float dp, float dd) {
  return lensProfile(dd, 11.5) * 7.6 + waves(p) * smoothstep(0.0, 8.0, -dp);
}

float causticPattern(vec2 p, float t) {
  vec2 q = p;
  float c = 0.0;
  for (int i = 0; i < 3; i++) {
    q += vec2(sin(q.y * 1.1 + t), cos(q.x * 1.3 - t * 0.7)) * 0.6;
    c += 1.0 / (1.0 + 16.0 * abs(sin(q.x) * sin(q.y)));
  }
  return c / 3.0;
}

void main() {
  vec2 scale = uBufSize / max(uLogSize, vec2(1.0));
  vec2 p = vec2(gl_FragCoord.x / scale.x, uLogSize.y - (gl_FragCoord.y / scale.y));

  float dp = pillD(p);
  float dd = dropD(p);
  float h0 = surfaceHeight(p, dp, dd);
  float hx = surfaceHeight(p + vec2(1.0, 0.0), pillD(p + vec2(1.0, 0.0)), dropD(p + vec2(1.0, 0.0)));
  float hy = surfaceHeight(p + vec2(0.0, 1.0), pillD(p + vec2(0.0, 1.0)), dropD(p + vec2(0.0, 1.0)));
  vec3 n = normalize(vec3(h0 - hx, h0 - hy, 1.0));

  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  float spec = pow(max(dot(reflect(-normalize(vec3(-0.45, -0.8, 0.85)), n), viewDir), 0.0), 68.0);
  float spec2 = pow(max(dot(reflect(-normalize(vec3(0.6, 0.75, 0.7)), n), viewDir), 0.0), 22.0) * 0.32;
  float fres = clamp((1.0 - n.z) * 4.0, 0.0, 1.0);

  float crystalPhase = 0.5 + 0.5 * cos(6.2831 * (fres * 0.5 + p.x * 0.0022 + uTime * 0.04));
  vec3 skyIce = vec3(0.22, 0.74, 0.97);
  vec3 silver = vec3(0.92, 0.96, 1.0);
  vec3 irid = mix(silver, skyIce, crystalPhase * 0.45);

  float pm = smoothstep(1.0, -1.0, dp);
  float dm = smoothstep(1.0, -1.0, dd) * smoothstep(2.0, -2.0, dp);

  // Subtle dark obsidian drop shadow + whisper wave shimmer matching matte dark surfaces
  float sh = smoothstep(8.0, -8.0, dropD(p - vec2(0.0, 3.5))) * (1.0 - dm) * pm * 0.16;
  vec3 c = vec3(0.0, 0.0, 0.02) * sh;
  float a = sh;

  float wakeAlpha = clamp(pm * (1.0 - dm) * ((spec * 0.22 + spec2 * 0.12) * smoothstep(0.08, 0.58, fres)), 0.0, 0.18);
  c = irid * wakeAlpha + c * (1.0 - wakeAlpha);
  a = wakeAlpha + a * (1.0 - wakeAlpha);

  // Sleek smoked dark-glass liquid droplet (rgba(255,255,255,0.085) aesthetic + sky-400 micro sheen)
  float th = lensProfile(dd, 11.5);
  float cs = causticPattern((p + n.xy * th * 16.0) * 0.085, uTime * 0.9);
  vec3 tint = mix(vec3(0.68, 0.84, 0.96), silver, 0.65);
  float rim = dm * (1.0 - smoothstep(0.0, 7.0, -dd));
  float cres = dm * smoothstep(0.16, 0.6, dot(n.xy, normalize(vec2(0.55, 0.85)))) * smoothstep(0.0, 3.0, -dd);
  float body = 0.5 + 0.5 * clamp(-n.y * 2.6, -1.0, 1.0);

  float da = dm * (0.075 + 0.065 * body);
  vec3 dc = mix(tint, vec3(1.0), body * 0.45);

  float la = rim * 0.11;
  vec3 lc = mix(silver, skyIce, 0.55);
  dc = lc * la + dc * da * (1.0 - la);
  da = la + da * (1.0 - la);

  la = clamp(cres * 0.24 + smoothstep(0.62, 1.0, cs) * 0.11 * th * dm, 0.0, 1.0);
  dc = vec3(1.0) * la + dc * (1.0 - la);
  da = la + da * (1.0 - la);

  la = clamp(dm * (spec * 0.45 + spec2 * 0.2), 0.0, 1.0);
  dc = vec3(1.0) * la + dc * (1.0 - la);
  da = la + da * (1.0 - la);

  la = dm * smoothstep(-1.7, 0.0, dd) * 0.22;
  dc = irid * la + dc * (1.0 - la);
  da = la + da * (1.0 - la);

  c = dc + c * (1.0 - da);
  a = da + a * (1.0 - da);

  gl_FragColor = vec4(c, a);
}
`

const UNIFORM_NAMES = [
  'uLogSize',
  'uBufSize',
  'uTime',
  'uPill',
  'uBlob',
  'uSy',
  'uRip',
  'uMouse',
  'uAmb'
]

export function initNavWaterGL(canvas) {
  if (!canvas) return null
  const gl = canvas.getContext('webgl', {
    premultipliedAlpha: true,
    alpha: true,
    antialias: false
  })
  if (!gl) return null

  const compile = (type, source) => {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader)
      return null
    }
    return shader
  }

  const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER)
  const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs)
    if (fs) gl.deleteShader(fs)
    return null
  }

  const program = gl.createProgram()
  if (!program) {
    gl.deleteShader(vs)
    gl.deleteShader(fs)
    return null
  }

  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    gl.deleteShader(vs)
    gl.deleteShader(fs)
    return null
  }

  gl.useProgram(program)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)

  const posLoc = gl.getAttribLocation(program, 'aPos')
  gl.enableVertexAttribArray(posLoc)
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

  const u = {}
  for (const name of UNIFORM_NAMES) {
    u[name] = gl.getUniformLocation(program, name)
  }

  return {
    gl,
    u,
    dispose() {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }
}

export function createNavWaterState() {
  return {
    a: { x: 0, v: 0 },
    b: { x: 0, v: 0 },
    sy: { s: 1, v: 0 },
    lead: 0,
    lagFrom: 0,
    sats: [],
    rips: [],
    target: { x: 0, cy: 0, q: 0, r: 18 },
    q: 0,
    mouse: { x: 0, y: 0, s: 0, on: false },
    moving: false,
    split: false,
    ready: false,
    w: 0,
    h: 0,
    visible: true,
    reduce: false,
    raf: 0,
    last: 0,
    time: 0,
    glc: null,
    blobBuf: new Float32Array(24),
    syBuf: new Float32Array(6),
    ripBuf: new Float32Array(24)
  }
}

export function stepNavWaterPhysics(state, dt, now) {
  const { target } = state
  state.time += dt
  state.q += (target.q - state.q) * Math.min(1, dt * 12)

  const ends = [state.a, state.b]
  let settled = true

  if (state.reduce) {
    state.a.x = target.x
    state.b.x = target.x
    state.a.v = 0
    state.b.v = 0
    state.sy.s = 1
    state.sy.v = 0
    state.sats = []
  } else {
    ends.forEach((end, idx) => {
      const isLead = idx === state.lead
      const k = isLead ? 210 : 72
      const damp = isLead ? 25 : 13
      const lagScale = !isLead && now < state.lagFrom ? 0.08 : 1

      end.v += (k * (target.x - end.x) - damp * end.v) * dt * lagScale
      end.x += end.v * dt

      const minBound = Math.min(target.x, NAV_WATER_PAD + 4 + state.q + target.r - 3)
      const maxBound = Math.max(target.x, NAV_WATER_PAD + state.w - 4 - state.q - target.r + 3)
      if (minBound <= maxBound && (end.x < minBound || end.x > maxBound)) {
        state.sy.v -= Math.min(Math.abs(end.v), 900) * 0.0016
        end.x = Math.max(minBound, Math.min(maxBound, end.x))
        end.v *= -0.25
      }

      if (Math.abs(target.x - end.x) > 0.3 || Math.abs(end.v) > 3) {
        settled = false
      }
    })

    const leadEnd = ends[state.lead]
    const targetSy = 1 - 0.2 * Math.min(Math.abs(leadEnd.v) / 1500, 1)
    state.sy.v += (280 * (targetSy - state.sy.s) - 9 * state.sy.v) * dt
    state.sy.s += state.sy.v * dt
    if (Math.abs(state.sy.s - 1) > 0.002 || Math.abs(state.sy.v) > 0.02) {
      settled = false
    }

    const separation = Math.abs(state.a.x - state.b.x)
    const pinchRadius = target.r * (1 - 0.3 * Math.min(separation / (2 * (target.q + target.r) || 1), 1))
    if (!state.split && state.moving && separation - 2 * target.q - 2 * pinchRadius > -6) {
      state.split = true
      const tailEnd = ends[1 - state.lead]
      ;[0.3, 0.5, 0.72].forEach((frac, idx) => {
        state.sats.push({
          x: tailEnd.x + (leadEnd.x - tailEnd.x) * frac + (Math.random() - 0.5) * 6,
          y: target.cy + (Math.random() - 0.5) * 8,
          vx: (tailEnd.v + leadEnd.v) * 0.45,
          vy: (Math.random() - 0.5) * 56,
          r: 4.5 + Math.random() * 2.5 - idx * 0.45,
          k: 70 + Math.random() * 90
        })
      })
    }

    state.sats = state.sats.filter((sat) => {
      sat.vx += (sat.k * (target.x - sat.x) - 9 * sat.vx) * dt
      sat.vy += (90 * (target.cy - sat.y) - 7 * sat.vy) * dt
      sat.x += sat.vx * dt
      sat.y += sat.vy * dt

      const leftSat = NAV_WATER_PAD + 6 + sat.r
      const rightSat = Math.max(leftSat, NAV_WATER_PAD + state.w - 6 - sat.r)
      const topSat = target.cy - target.r + sat.r
      const bottomSat = Math.max(topSat, target.cy + target.r - sat.r)
      sat.x = Math.max(leftSat, Math.min(rightSat, sat.x))
      sat.y = Math.max(topSat, Math.min(bottomSat, sat.y))

      if (Math.abs(target.x - sat.x) < target.q + target.r * 0.5) {
        sat.r -= dt * 26
      }
      return sat.r > 0.6
    })

    if (state.sats.length) settled = false
  }

  if (state.moving && settled) {
    state.moving = false
    if (state.split || !state.reduce) {
      state.rips.push({
        x: target.x,
        y: target.cy,
        age: 0,
        amp: state.split ? 1.15 : 0.65
      })
    }
  }

  state.rips.forEach((rip) => {
    rip.age += dt
  })
  state.rips = state.rips.filter((rip) => rip.age < 2.4)

  const targetMouse = state.mouse.on ? 1 : 0
  state.mouse.s += (targetMouse - state.mouse.s) * Math.min(1, dt * 7)
}

export function drawNavWaterFrame(state, fallbackEl) {
  const { target } = state
  const separation = Math.abs(state.a.x - state.b.x)
  const stretchRatio = Math.min(separation / (2 * (state.q + target.r) || 1), 1)
  const pillHalf = target.r * (1 - 0.3 * stretchRatio)

  if (state.glc) {
    const { gl, u } = state.glc
    const logW = state.w + NAV_WATER_PAD * 2
    const logH = state.h + NAV_WATER_PAD * 2

    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
    gl.uniform2f(u.uLogSize, logW, logH)
    gl.uniform2f(u.uBufSize, gl.drawingBufferWidth, gl.drawingBufferHeight)
    gl.uniform1f(u.uTime, state.time)
    gl.uniform4f(u.uPill, NAV_WATER_PAD, NAV_WATER_PAD, state.w, state.h)

    state.blobBuf.fill(0)
    state.syBuf.fill(1)

    const head = state.lead === 0 ? state.a : state.b
    const tail = state.lead === 0 ? state.b : state.a
    state.blobBuf.set(
      [
        head.x,
        target.cy,
        state.q * (1 - 0.25 * stretchRatio),
        target.r * (1 - 0.12 * stretchRatio),
        tail.x,
        target.cy,
        state.q * (1 - 0.8 * stretchRatio),
        target.r * (1 - 0.5 * stretchRatio)
      ],
      0
    )
    state.syBuf[0] = state.sy.s
    state.syBuf[1] = state.sy.s

    state.sats.slice(0, 4).forEach((sat, idx) => {
      state.blobBuf.set([sat.x, sat.y, 0, sat.r], 8 + idx * 4)
    })

    gl.uniform4fv(u.uBlob, state.blobBuf)
    gl.uniform1fv(u.uSy, state.syBuf)

    state.ripBuf.fill(0)
    state.rips.slice(-6).forEach((rip, idx) => {
      state.ripBuf.set([rip.x, rip.y, rip.age, rip.amp], idx * 4)
    })
    gl.uniform4fv(u.uRip, state.ripBuf)
    gl.uniform3f(u.uMouse, state.mouse.x, state.mouse.y, state.mouse.s)
    gl.uniform1f(u.uAmb, state.reduce ? 0 : 1)

    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  } else if (fallbackEl) {
    const leftX = Math.min(state.a.x, state.b.x) - state.q - pillHalf - NAV_WATER_PAD
    const width = separation + 2 * (state.q + pillHalf)
    fallbackEl.style.opacity = '1'
    fallbackEl.style.width = `${Math.max(0, width)}px`
    fallbackEl.style.transform = `translateX(${leftX}px) scaleY(${state.sy.s})`
  }
}
