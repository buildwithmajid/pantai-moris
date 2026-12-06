import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import WAVES from 'vanta/dist/vanta.waves.min'

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

export default function VantaWaves({ className = '', color = 0x0f4c75 }) {
  const ref = useRef(null)
  const effectRef = useRef(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !supportsWebGL()) {
      setFallback(true)
      return
    }

    if (!effectRef.current && ref.current) {
      try {
        effectRef.current = WAVES({
          el: ref.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1,
          scaleMobile: 1,
          color,
          shininess: 45,
          waveHeight: 18,
          waveSpeed: 0.9,
          zoom: 0.85
        })
      } catch (err) {
        console.warn('[VantaWaves] WebGL gagal diinisialisasi, memakai latar statis:', err)
        setFallback(true)
      }
    }

    return () => {
      if (effectRef.current) {
        try {
          effectRef.current.destroy()
        } catch {
          // Abaikan error saat cleanup WebGL context
        }
        effectRef.current = null
      }
    }
  }, [color])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={
        'absolute inset-0 ' +
        (fallback ? 'bg-gradient-to-br from-[#0c3c5e] via-[#0f4c75] to-[#101B31] ' : 'bg-[#0f4c75] ') +
        className
      }
    />
  )
}
