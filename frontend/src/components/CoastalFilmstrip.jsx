import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import WaveDivider from './WaveDivider'
import { IconWaves } from './Icons'
import { getDeviceTier } from '../lib/deviceTier'

const FRAMES = [
  { src: '/images/pantaimoris.jpg', label: 'Muara Kali Kuto', tag: 'Muara' },
  { src: '/images/aktivitas-susur-pesisir.jpg', label: 'Garis Pantai Utara', tag: 'Pesisir' },
  { src: '/images/aktivitas-mercusuar.jpg', label: 'Dua Mercusuar', tag: 'Ikon' },
  { src: '/images/aktivitas-spot-foto.jpg', label: 'Spot "I Love MORIS"', tag: 'Ecobrick' },
  { src: '/images/aktivitas-cemara-laut.jpg', label: 'Sabuk Cemara Laut', tag: 'Konservasi' },
  { src: '/images/aktivitas-green-action.jpg', label: 'Gugur Gunung Green Action', tag: 'Komunitas' },
  { src: '/images/pantaimoris-poster.jpg', label: 'Senja Tepi Laut Jawa', tag: 'Panorama' }
]

function wrapAngle(a) {
  let angle = a % (Math.PI * 2)
  if (angle > Math.PI) angle -= Math.PI * 2
  if (angle < -Math.PI) angle += Math.PI * 2
  return angle
}

/**
 * Galeri Lapangan Carousel 3D Melengkung & Berputar Bernuansa Laut:
 * - Kartu dibingkai frame mutiara-toska laut bergelombang.
 * - Mengalir menggeser ke kiri lalu berputar melingkar dalam ruang 3D perspective.
 * - Berhenti halus saat kursor diarahkan ke kartu & saat di luar layar.
 */
export default function CoastalFilmstrip() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const cardRefs = useRef([])
  const rotationRef = useRef(0)
  const speedTargetRef = useRef(0.24)
  const speedCurrentRef = useRef(0.24)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const tier = getDeviceTier()
    const minFrameMs = tier.isMobile ? 25 : 14
    let inView = false
    let isTabVisible = !document.hidden
    let lastTime = performance.now()
    let lastPaint = 0
    let rafId = null
    let stageWidth = stageRef.current?.clientWidth || 1000
    const wasHidden = new Array(FRAMES.length).fill(false)
    const lastZ = new Array(FRAMES.length).fill('')
    const lastPtr = new Array(FRAMES.length).fill('')

    const applyTransforms = (timeSec) => {
      const n = FRAMES.length
      const step = (Math.PI * 2) / n
      const radiusX = Math.max(250, Math.min(stageWidth * 0.44, 520))

      for (let i = 0; i < n; i++) {
        const el = cardRefs.current[i]
        if (!el) continue

        const angle = wrapAngle(i * step - rotationRef.current)
        const front = Math.cos(angle)
        const hiddenNow = front < -0.52

        if (hiddenNow) {
          if (!wasHidden[i]) {
            el.style.opacity = '0'
            if (lastPtr[i] !== 'none') {
              el.style.pointerEvents = 'none'
              lastPtr[i] = 'none'
            }
            wasHidden[i] = true
          }
          continue
        }
        wasHidden[i] = false

        const x = radiusX * Math.sin(angle)
        const bob = Math.sin(angle * 2 + timeSec * 1.15) * 6
        const y = (1 - front) * 14 + bob
        const z = front * 150
        const rotateY = -Math.sin(angle) * 44
        const scale = 0.62 + ((front + 1) * 0.5) * 0.42
        const opacity = Math.max(0.2, Math.min(1, (front + 0.65) * 1.15))

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`
        el.style.opacity = opacity.toFixed(3)
        const zStr = String(Math.round((front + 1) * 40))
        if (lastZ[i] !== zStr) {
          el.style.zIndex = zStr
          lastZ[i] = zStr
        }
        const ptrStr = front > -0.25 ? 'auto' : 'none'
        if (lastPtr[i] !== ptrStr) {
          el.style.pointerEvents = ptrStr
          lastPtr[i] = ptrStr
        }
      }
    }

    applyTransforms(0)

    const updateWidth = () => {
      stageWidth = stageRef.current?.clientWidth || window.innerWidth
    }
    const resizeObs = new ResizeObserver(updateWidth)
    if (stageRef.current) resizeObs.observe(stageRef.current)

    const tick = (now) => {
      if (!inView || !isTabVisible) {
        rafId = null
        return
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const target = paused ? 0 : speedTargetRef.current
      speedCurrentRef.current += (target - speedCurrentRef.current) * 0.08
      rotationRef.current += dt * speedCurrentRef.current

      if (!lastPaint || now - lastPaint >= minFrameMs - 2) {
        lastPaint = now
        applyTransforms(now * 0.001)
      }
      rafId = requestAnimationFrame(tick)
    }

    const startIfReady = () => {
      if (inView && isTabVisible && rafId === null) {
        lastTime = performance.now()
        lastPaint = 0
        rafId = requestAnimationFrame(tick)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        startIfReady()
      },
      { rootMargin: '40px 0px' }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)

    const onVis = () => {
      isTabVisible = !document.hidden
      startIfReady()
    }
    document.addEventListener('visibilitychange', onVis)

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      observer.disconnect()
      resizeObs.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [paused])

  function nudge(direction) {
    // direction = +1 geser ke kiri lebih cepat sejenak (maju ke kartu berikutnya)
    rotationRef.current += direction * ((Math.PI * 2) / FRAMES.length)
  }

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#071D34] via-[#0B2E4C] to-[#081F36] text-white"
    >
      {/* Ombak pembatas atas */}
      <WaveDivider
        color="#F5F7FB"
        layerColor="rgba(93, 226, 230, 0.25)"
        backColor="rgba(12, 84, 130, 0.2)"
        flip
      />

      {/* Tekstur kaustik air laut halus + cahaya pendar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage: 'url(/images/ocean-caustics.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(25,188,196,0.22),_transparent_68%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-12 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200 mb-2">
            <IconWaves className="w-4 h-4 text-[#5de2e6]" />
            Galeri Lapangan
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">
            Momen Nyata di Tepi Pantai
          </h2>
          <p className="text-sm text-cyan-100/75 mt-1.5 max-w-lg">
            Sorot bingkai berputar untuk menghentikan putaran, atau klik foto untuk membuka galeri lengkap.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Putar galeri ke kanan"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-cyan-300/30 text-white flex items-center justify-center transition-colors"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Putar galeri ke kiri"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-cyan-300/30 text-white flex items-center justify-center transition-colors"
          >
            →
          </button>
          <Link
            to="/galeri"
            className="ml-1 inline-flex items-center gap-1.5 bg-white/12 hover:bg-accent border border-cyan-300/35 hover:border-accent text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-full transition-colors"
          >
            Buka Galeri →
          </Link>
        </div>
      </div>

      {/* Panggung Carousel 3D Berputar ke Kiri */}
      <div
        ref={stageRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative z-10 h-[310px] sm:h-[340px] w-full overflow-hidden my-4"
        style={{ perspective: '1250px' }}
      >
        {FRAMES.map((frame, i) => (
          <Link
            key={frame.label}
            ref={(el) => (cardRefs.current[i] = el)}
            to="/galeri"
            className="group absolute left-1/2 top-5 w-[250px] sm:w-[310px] h-[240px] sm:h-[268px] rounded-[22px] border-2 border-cyan-300/60 bg-[#072139] shadow-[0_12px_22px_-8px_rgba(2,14,28,0.6)] overflow-hidden will-change-transform focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <img
              src={frame.src}
              alt={frame.label}
              loading="eager"
              decoding="async"
              width="310"
              height="268"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#051628]/90 via-[#051628]/15 to-transparent" />
            {/* Garis kilau buih tipis di bibir atas bingkai */}
            <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-200/75 to-transparent" />

            {/* Lencana atas bernuansa laut */}
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] bg-[#072139]/85 text-cyan-200 border border-cyan-300/30 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5de2e6]" aria-hidden="true" />
              {frame.tag}
            </span>

            {/* Keterangan bawah */}
            <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-medium text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.65)]">
                {frame.label}
              </span>
              <span className="text-[11px] text-cyan-200/90 opacity-0 group-hover:opacity-100 transition-opacity">
                ↗
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Ombak pembatas bawah menuju Panduan Kunjungan (bg-mist/70) */}
      <div className="relative z-10">
        <WaveDivider
          color="#EEF1F9"
          layerColor="rgba(93, 226, 230, 0.25)"
          backColor="rgba(255, 255, 255, 0.2)"
        />
      </div>
    </section>
  )
}
