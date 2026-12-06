import { useEffect, useRef, useState } from 'react'

export default function AnimatedCounter({ value, suffix = '', prefix = '', duration = 1500, className = '' }) {
  const ref = useRef(null)
  const reduced =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const [display, setDisplay] = useState(reduced ? value : 0)
  const started = useRef(reduced)

  useEffect(() => {
    if (reduced) {
      setDisplay(value)
      return
    }
    const el = ref.current
    if (!el) return

    let rafId = null
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const startTime = performance.now()

          function tick(now) {
            const progress = Math.min((now - startTime) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setDisplay(Math.round(eased * value))
            if (progress < 1) rafId = requestAnimationFrame(tick)
          }
          rafId = requestAnimationFrame(tick)
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [value, duration, reduced])

  return (
    <span ref={ref} className={className}>
      {prefix}{display.toLocaleString('id-ID')}{suffix}
    </span>
  )
}
