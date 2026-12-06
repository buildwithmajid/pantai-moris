/**
 * Deteksi kemampuan perangkat ringan untuk menjaga animasi 3D tetap mulus
 * di HP kelas menengah/bawah (seperti GPU Adreno kelas 610) maupun laptop.
 */
export function getDeviceTier() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return {
      lowEnd: false,
      isMobile: false,
      reducedMotion: false,
      maxDpr: 1.75,
      oceanSegments: 192,
      targetFps: 60,
      transitionScale: 1.1
    }
  }

  const reducedMotion = Boolean(
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  )
  const saveData = Boolean(navigator.connection?.saveData)
  const cores = navigator.hardwareConcurrency || 4
  const memory = navigator.deviceMemory || 4
  const isCoarsePointer = Boolean(window.matchMedia?.('(pointer: coarse)').matches)
  const isMobile = window.innerWidth < 768 || isCoarsePointer
  const lowEnd = saveData || cores <= 4 || memory <= 4 || isMobile

  return {
    lowEnd,
    isMobile,
    reducedMotion,
    maxDpr: isMobile ? 0.85 : lowEnd ? 1.0 : 1.75,
    oceanSegments: isMobile ? 48 : lowEnd ? 72 : 192,
    targetFps: isMobile ? 36 : lowEnd ? 40 : 60,
    transitionScale: isMobile ? 0.5 : lowEnd ? 0.65 : 1.15
  }
}

export function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}
