import { useEffect } from 'react'

export function useParallax(ref, speed = 0.25) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    if (navigator.connection?.saveData) return
    // Nonaktifkan parallax di perangkat layar sempit / sentuh agar scroll di atas video/foto tetap 60fps
    if (window.innerWidth < 768 || window.matchMedia?.('(pointer: coarse)').matches) return

    el.style.willChange = 'transform'
    const maxY = Math.max(window.innerHeight * 1.35, 1100)
    let ticking = false
    function onScroll() {
      if (window.scrollY > maxY) return
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        el.style.transform = `translate3d(0, ${(window.scrollY * speed).toFixed(1)}px, 0)`
        ticking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ref, speed])
}
