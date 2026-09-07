import { AnimatePresence, motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import Wave from 'react-wavify'

/**
 * Transisi "air pasang" antar halaman, pakai react-wavify (SVG gelombang sinus
 * yang beneran bergerak terus, bukan bentuk statis) — bukan buatan tangan lagi.
 *
 * Konsepnya: 3 lapis "air" naik dari bawah layar sampai menutup penuh
 * (seperti pasang naik), lalu surut lagi ke bawah membuka halaman baru.
 * Lapis paling terang (dangkal) naik paling cepat/duluan di depan,
 * lapis paling gelap (dalam) nyusul di belakang — jadi kelihatan
 * berlapis-lapis kayak kedalaman air asli, bukan warna rata.
 */

// Urutan render SENGAJA dari yang PALING DEPAN (terang, delay kecil) ke
// PALING BELAKANG (gelap, delay besar) — supaya waktu saling tumpang tindih,
// yang di atas tumpukan DOM adalah lapisan gelap, hasilnya kelihatan berlapis
// terang→gelap seperti kedalaman laut, bukan cuma satu warna nutupin semua.
const LAYERS = [
  { fill: '#3E7CA6', height: 16, amplitude: 26, speed: 0.25, points: 5, delay: 0 }, // permukaan, dangkal, terang, paling depan
  { fill: '#1B3A5C', height: 24, amplitude: 22, speed: 0.15, points: 4, delay: 0.05 }, // tengah
  { fill: '#0B1424', height: 32, amplitude: 18, speed: 0.06, points: 4, delay: 0.1 } // dalam, gelap, paling belakang
]

const DURATION = 1.3
const TIMES = [0, 0.4, 0.55, 1]
const EASE = [0.65, 0, 0.35, 1]

function WaveLayer({ fill, height, amplitude, speed, points, delay, stroke }) {
  return (
    <motion.div
      className="absolute inset-x-0 bottom-0"
      style={{ height: '116vh' }}
      initial={{ y: '100%' }}
      animate={{ y: ['100%', '0%', '0%', '100%'] }}
      transition={{ duration: DURATION, delay, times: TIMES, ease: EASE }}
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

  return (
    <div className="pointer-events-none fixed inset-0 z-[999] overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        <motion.div key={location.pathname} className="absolute inset-0">
          {LAYERS.map((layer, i) => (
            <WaveLayer key={i} {...layer} />
          ))}
          {/* garis buih terang menyusuri puncak gelombang paling depan */}
          <WaveLayer fill="none" height={16} amplitude={26} speed={0.34} points={5} delay={0} stroke="#EAF4FF" />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}