import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { getDeviceTier } from '../lib/deviceTier'
import { oceanAudio } from '../lib/oceanAudio'

const DURATION_MS = 1550

const VERT_SRC = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`

// Shader WebGL simulasi video ombak cair real-time (dioptimalkan untuk 60fps desktop & mobile)
const FRAG_SRC = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uProgress;
  uniform float uTime;
  uniform vec2 uResolution;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
#ifdef LOW_END_GPU
    for (int i = 0; i < 2; i++) {
#else
    for (int i = 0; i < 3; i++) {
#endif
      v += a * vnoise(p);
      p = rot * p * 2.04 + vec2(4.7, 1.9);
      a *= 0.5;
    }
    return v;
  }

  // Jaring kaustik kontinu berbasis ridge-noise (halus tanpa garis sel kotak & super ringan di GPU mobile)
  float causticRidge(vec2 p) {
    vec2 p1 = p + vec2(uTime * 0.48, -uTime * 0.58);
    vec2 p2 = mat2(0.75, 0.66, -0.66, 0.75) * p * 1.38 + vec2(-uTime * 0.52, uTime * 0.36);
    float r1 = 1.0 - abs(vnoise(p1) * 2.0 - 1.0);
    float r2 = 1.0 - abs(vnoise(p2) * 2.0 - 1.0);
    return clamp(r1 * r2 * 1.25, 0.0, 1.0);
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 uv = vUv;
    vec2 pCoord = vec2(uv.x * aspect, uv.y);

    float p = clamp(uProgress, 0.0, 1.0);
    float isRetreat = smoothstep(0.45, 0.58, p);

    float surge = pow(smoothstep(0.0, 0.47, p), 0.78);
    float retreat = pow(smoothstep(0.47, 1.0, p), 1.32);
    float baseHeight = mix(-0.18 + surge * 1.46, 1.28 - retreat * 1.52, isRetreat);

    float travel = uTime * 2.3;
    float swell1 = 0.068 * sin(uv.x * 4.4 + travel * 0.85 + p * 3.0);
    float swell2 = 0.036 * sin(uv.x * 9.8 - travel * 1.35 + 1.2);
    float swell3 = 0.018 * sin(uv.x * 18.0 + travel * 1.9);

    vec2 warpUv = vec2(pCoord.x * 2.3 + uTime * 0.35, pCoord.y * 2.2 - baseHeight * 1.6);
    float orgWarp = (fbm(warpUv) - 0.5) * mix(0.16, 0.24, isRetreat);

    float frontY = baseHeight + swell1 + swell2 + swell3 + orgWarp;
    float dist = frontY - uv.y;

    float microBubble = vnoise(pCoord * 52.0 - vec2(uTime * 0.6, uTime * 2.0));
    float residualWeb = 0.0;
    if (isRetreat > 0.04 && dist <= 0.0 && dist > -0.26) {
      float fadeWake = smoothstep(-0.26, -0.005, dist) * isRetreat * (1.0 - smoothstep(0.84, 0.99, p));
      vec2 backFlow = vec2(pCoord.x * 8.5, pCoord.y * 7.5 + uTime * 1.5);
      float cellNet = causticRidge(backFlow);
      residualWeb = clamp(smoothstep(0.28, 0.72, cellNet) * (0.45 + 0.55 * microBubble) * fadeWake, 0.0, 1.0);
    }

    if (dist < -0.025 && residualWeb < 0.01) {
      gl_FragColor = vec4(0.0);
      return;
    }

    float flowSign = mix(-1.0, 1.0, isRetreat);
    vec2 flowUv = vec2(
      pCoord.x * 4.0 + sin(uv.y * 5.0 + uTime) * 0.14,
      pCoord.y * 4.2 + flowSign * uTime * 2.0
    );
    float waterNoise = fbm(flowUv);
    float c1 = causticRidge(flowUv * 2.4 + vec2(waterNoise * 0.75));
    float caustics = pow(clamp(c1, 0.0, 1.0), 2.3) * 0.76;

    vec3 shallowCol = vec3(0.22, 0.88, 0.91);
    vec3 midCol = vec3(0.04, 0.52, 0.68);
    vec3 deepCol = vec3(0.02, 0.22, 0.38);

    float depthBand = smoothstep(0.0, 0.44, max(dist, 0.0) + (waterNoise - 0.5) * 0.14);
    vec3 oceanCol = mix(shallowCol, midCol, smoothstep(0.0, 0.45, depthBand));
    oceanCol = mix(oceanCol, deepCol, smoothstep(0.35, 1.0, depthBand));
    oceanCol += vec3(0.45, 0.96, 1.0) * caustics * (1.0 - depthBand * 0.55);

    vec2 foamUv = vec2(pCoord.x * 11.5, pCoord.y * 10.0 + flowSign * uTime * 2.4);
    float foamCells = causticRidge(foamUv);
    float foamTurb = fbm(foamUv * 0.85 + vec2(0.0, -uTime * 1.5));
    float sparkFoam = (0.55 + 0.45 * microBubble) * foamCells;

    float crestBand = smoothstep(0.15, 0.0, max(dist, 0.0)) * smoothstep(-0.022, 0.008, dist);
    float lipFoam = crestBand * smoothstep(0.14, 0.60, sparkFoam * 0.65 + foamTurb * 0.55 + crestBand * 0.42);

    float innerWave = 0.048 * sin(uv.x * 6.0 - uTime * 2.8) + (waterNoise - 0.5) * 0.08;
    float secondaryCrest = smoothstep(0.055, 0.0, abs((dist - 0.26) - innerWave));
    float secondaryFoam = secondaryCrest * smoothstep(0.30, 0.68, foamTurb * 0.75 + sparkFoam * 0.45) * 0.82;

    float surfaceLace = smoothstep(0.55, 0.82, sparkFoam * foamTurb + 0.12) * 0.48 * smoothstep(0.0, 0.09, dist);
    float totalFoam = clamp(max(lipFoam * 1.2, max(secondaryFoam, surfaceLace)), 0.0, 1.0);
    vec3 foamColor = mix(vec3(0.88, 0.98, 1.0), vec3(1.0, 1.0, 1.0), foamTurb);

    vec3 waterFinal = mix(oceanCol, foamColor, totalFoam);
    float leadingFoamAlpha = smoothstep(-0.024, 0.012, dist) * mix(0.55, 1.0, totalFoam);
    float waterSolidAlpha = smoothstep(-0.004, 0.028, dist);
    float finalAlpha = max(max(leadingFoamAlpha, waterSolidAlpha), residualWeb);

    vec3 outRgb = dist < 0.0
      ? mix(vec3(0.62, 0.94, 0.98), foamColor, clamp(max(totalFoam, residualWeb) * 1.2, 0.0, 1.0))
      : waterFinal;

    float edgeFade = smoothstep(0.0, 0.05, p) * (1.0 - smoothstep(0.94, 1.0, p));
    finalAlpha *= edgeFade;

    gl_FragColor = vec4(outRgb * finalAlpha, finalAlpha);
  }
`

function compileShader(gl, type, source) {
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

function initOverlayRenderer(canvas, lowEnd) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    powerPreference: lowEnd ? 'default' : 'high-performance'
  })

  if (gl) {
    const prefix = lowEnd ? '#define LOW_END_GPU 1\n' : ''
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, prefix + FRAG_SRC)
    const program = vs && fs ? gl.createProgram() : null

    if (program) {
      gl.attachShader(program, vs)
      gl.attachShader(program, fs)
      gl.linkProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)

      if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const buffer = gl.createBuffer()
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
          gl.STATIC_DRAW
        )
        const aPos = gl.getAttribLocation(program, 'aPos')
        gl.enableVertexAttribArray(aPos)
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

        return {
          gl,
          program,
          buffer,
          uProgress: gl.getUniformLocation(program, 'uProgress'),
          uTime: gl.getUniformLocation(program, 'uTime'),
          uResolution: gl.getUniformLocation(program, 'uResolution')
        }
      }
      gl.deleteProgram(program)
    } else {
      if (vs) gl.deleteShader(vs)
      if (fs) gl.deleteShader(fs)
    }
  }

  return { fallback2d: canvas.getContext('2d') }
}

function drawCanvasFallback(ctx, width, height, p, tSec) {
  ctx.clearRect(0, 0, width, height)
  const isRetreat = p > 0.47
  const surge = Math.pow(Math.min(1, p / 0.47), 0.78)
  const retreat = Math.pow(Math.max(0, (p - 0.47) / 0.53), 1.32)
  const frontRatio = isRetreat ? 1.24 - retreat * 1.48 : -0.15 + surge * 1.39
  const frontY = height * (1 - frontRatio)

  const grad = ctx.createLinearGradient(0, Math.max(0, frontY - 40), 0, height)
  grad.addColorStop(0, 'rgba(38, 208, 220, 0.92)')
  grad.addColorStop(0.28, 'rgba(11, 134, 166, 0.98)')
  grad.addColorStop(1, 'rgba(5, 42, 72, 1)')

  ctx.beginPath()
  ctx.moveTo(0, height)
  for (let x = 0; x <= width; x += 18) {
    const waveOffset =
      Math.sin(x * 0.008 + tSec * 3.4) * 24 +
      Math.sin(x * 0.019 - tSec * 4.5) * 12
    ctx.lineTo(x, frontY + waveOffset)
  }
  ctx.lineTo(width, height)
  ctx.closePath()
  ctx.fillStyle = grad
  ctx.fill()

  ctx.strokeStyle = 'rgba(240, 253, 255, 0.85)'
  ctx.lineWidth = 6
  ctx.stroke()
}

/**
 * Transisi ombak cair real-time (WebGL GLSL 2x2 cellular + resolusi adaptif di mobile).
 */
export default function WaveTransitionOverlay() {
  const location = useLocation()
  const prevPathRef = useRef(location.pathname)
  const canvasRef = useRef(null)
  const glStateRef = useRef(null)
  const rafRef = useRef(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    let cancelled = false

    const warmUp = () => {
      if (cancelled || glStateRef.current || !canvasRef.current) return
      const tier = getDeviceTier()
      glStateRef.current = initOverlayRenderer(canvasRef.current, tier.lowEnd)
    }

    let idleId
    let timerId
    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(warmUp, { timeout: 1200 })
    } else {
      timerId = setTimeout(warmUp, 450)
    }

    return () => {
      cancelled = true
      if (idleId !== undefined && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId)
      if (timerId !== undefined) clearTimeout(timerId)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      const st = glStateRef.current
      if (st?.gl) {
        st.gl.deleteBuffer(st.buffer)
        st.gl.deleteProgram(st.program)
      }
      glStateRef.current = null
    }
  }, [])

  useEffect(() => {
    if (prevPathRef.current === location.pathname) return
    prevPathRef.current = location.pathname

    const canvas = canvasRef.current
    if (!canvas) return

    const tier = getDeviceTier()
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    if (!glStateRef.current) {
      glStateRef.current = initOverlayRenderer(canvas, tier.lowEnd)
    }

    setActive(true)
    oceanAudio.playWaveWash()

    const scale = tier.transitionScale || 1
    const w = Math.max(1, Math.round(window.innerWidth * scale))
    const h = Math.max(1, Math.round(window.innerHeight * scale))
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }

    const startTime = performance.now()
    const minFrameMs = tier.isMobile ? 20 : 14
    let lastDraw = 0

    const tick = (now) => {
      const elapsed = Math.max(0, now - startTime)
      const progress = Math.min(1, elapsed / DURATION_MS)

      if (!lastDraw || now - lastDraw >= minFrameMs - 2 || progress >= 1) {
        lastDraw = now
        const st = glStateRef.current

        if (st?.gl) {
          const { gl, program, uProgress, uTime, uResolution } = st
          gl.viewport(0, 0, canvas.width, canvas.height)
          gl.clearColor(0, 0, 0, 0)
          gl.clear(gl.COLOR_BUFFER_BIT)
          gl.useProgram(program)
          gl.uniform1f(uProgress, progress)
          gl.uniform1f(uTime, elapsed * 0.001)
          gl.uniform2f(uResolution, canvas.width, canvas.height)
          gl.drawArrays(gl.TRIANGLES, 0, 6)
        } else if (st?.fallback2d) {
          drawCanvasFallback(st.fallback2d, canvas.width, canvas.height, progress, elapsed * 0.001)
        }
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        rafRef.current = null
        setActive(false)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
  }, [location.pathname])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={
        'pointer-events-none fixed inset-0 w-full h-full z-[999] ' +
        (active ? 'block' : 'hidden')
      }
    />
  )
}
