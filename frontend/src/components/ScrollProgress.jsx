import { useEffect, useRef } from 'react'

export default function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    let maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
    let rafId = null

    function paint() {
      rafId = null
      const el = barRef.current
      if (!el) return
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
      el.style.transform = `scaleX(${ratio.toFixed(4)})`
    }

    function schedule() {
      if (rafId === null) rafId = requestAnimationFrame(paint)
    }

    function updateBounds() {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      schedule()
    }

    const resizeObs = new ResizeObserver(updateBounds)
    resizeObs.observe(document.documentElement)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', updateBounds, { passive: true })
    paint()

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      resizeObs.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', updateBounds)
    }
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-transparent pointer-events-none">
      <div
        ref={barRef}
        className="h-full w-full origin-left will-change-transform bg-gradient-to-r from-[#0c5482] via-[#19bcc4] to-accent"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  )
}