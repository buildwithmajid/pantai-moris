import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import Wave from 'react-wavify'

/**
 * Transisi "air pasang" antar halaman menggunakan react-wavify.
 * - Dilewati pada muat pertama agar tidak menghalangi hero (LCP).
 * - Di-unmount otomatis setelah animasi selesai agar tidak memakan CPU/GPU 60fps di latar belakang.
 * - Menghormati preferensi aksesibilitas prefers-reduced-motion.
 */
const LAYERS = [
  { fill: '#3E7CA6', height: 16, amplitude: 26, speed: 0.25, points: 5, delay: 0 },
  { fill: '#1B3A5C', height: 24, amplitude: 22, speed: 0.15, points: 4, delay: 0.05 },
  { fill: '#0B1424', height: 32, amplitude: 18, speed: 0.06, points: 4, delay: 0.1 }
]

const DURATION = 1.15
const TIMES = [0, 0.38, 0.54, 1]
const EASE = [0.65, 0, 0.35, 1]

function WaveLayer({ fill, height, amplitude, speed, points, delay, stroke, onComplete }) {
  return (
    <motion.div
      className="absolute inset-x-0 bottom-0"
      style={{ height: '116vh' }}
      initial={{ y: '100%' }}
      animate={{ y: ['100%', '0%', '0%', '100%'] }}
      transition={{ duration: DURATION, delay, times: TIMES, ease: EASE }}
      onAnimationComplete={onComplete}
    >
      <Wave
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? 2.5 : undefined}
        strokeOpacity={stroke ? 0.6 : undefined}
        paused={false}
        style={{ height: '100%', filter: 'drop-shadow(0 -6px 10px rgba(0,8,20,0.35))' }}
        options={{ height, amplitude, speed, points }}
      />
    </motion.div>
  )
}

export default function WaveTransitionOverlay() {
  const location = useLocation()
  const prevPathRef = useRef(location.pathname)
  const seqRef = useRef(0)
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    if (prevPathRef.current === location.pathname) return
    prevPathRef.current = location.pathname

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    seqRef.current += 1
    setActiveId(seqRef.current)
  }, [location.pathname])

  if (activeId === null) return null

  const currentId = activeId

  return (
    <div className="pointer-events-none fixed inset-0 z-[999] overflow-hidden" aria-hidden="true">
      <div key={currentId} className="absolute inset-0">
        {LAYERS.map((layer, i) => (
          <WaveLayer
            key={i}
            {...layer}
            onComplete={
              i === LAYERS.length - 1
                ? () => setActiveId((id) => (id === currentId ? null : id))
                : undefined
            }
          />
        ))}
        <WaveLayer fill="none" height={16} amplitude={26} speed={0.34} points={5} delay={0} stroke="#EAF4FF" />
      </div>
    </div>
  )
}
