import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import WAVES from 'vanta/dist/vanta.waves.min'

export default function VantaWaves({ className = '', color = 0x0f4c75 }) {
  const ref = useRef(null)
  const effectRef = useRef(null)

  useEffect(() => {
    if (!effectRef.current) {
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
    }
    return () => {
      if (effectRef.current) {
        effectRef.current.destroy()
        effectRef.current = null
      }
    }
  }, [color])

  return <div ref={ref} className={'absolute inset-0 ' + className} />
}