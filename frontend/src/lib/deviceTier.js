/**
 * Deteksi kemampuan perangkat secara ringan untuk menjaga animasi 3D tetap 60fps
 * di HP kelas menengah/bawah maupun laptop hemat daya.
 */
export function getDeviceTier() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return { lowEnd: false, reducedMotion: false }
  }

  const reducedMotion = Boolean(
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  )
  const saveData = Boolean(navigator.connection?.saveData)
  const cores = navigator.hardwareConcurrency || 4
  const memory = navigator.deviceMemory || 4
  const isMobileViewport = window.innerWidth < 768

  const lowEnd = saveData || cores <= 4 || memory <= 4 || isMobileViewport

  return {
    lowEnd,
    reducedMotion,
    maxDpr: lowEnd ? 1.35 : 2,
    oceanSegments: lowEnd ? 128 : 224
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
