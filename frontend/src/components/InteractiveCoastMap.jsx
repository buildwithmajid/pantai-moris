import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const SPOTS = [
  {
    id: 'muara',
    nama: 'Muara Kali Kuto',
    shortLabel: 'Muara',
    kategori: 'Pertemuan Sungai & Laut',
    waktu: 'Pagi & Senja',
    pos: { x: 71, y: 38 },
    gambar: '/images/pantaimoris.jpg',
    ringkasan:
      'Titik pertemuan air tawar Sungai Kali Kuto di sisi timur dan Laut Jawa yang tenang, menjadi jalur keluar-masuk perahu nelayan dengan panorama Pantai Moris di sebelah barat (kiri) muara.'
  },
  {
    id: 'mercusuar',
    nama: 'Dua Mercusuar',
    shortLabel: 'Mercusuar',
    kategori: 'Landmark Pesisir',
    waktu: 'Pagi (06.00–08.30) & Sore',
    pos: { x: 62, y: 50 },
    gambar: '/images/aktivitas-mercusuar.jpg',
    ringkasan:
      'Sepasang menara suar khas di sisi kiri (barat) mulut muara Sungai Kali Kuto yang berfungsi sebagai penanda navigasi nelayan menuju Pantai Moro Istimewa sejak puluhan tahun lalu.'
  },
  {
    id: 'spot-foto',
    nama: 'Spot "I Love MORIS"',
    shortLabel: 'I Love MORIS',
    kategori: 'Karya Komunitas',
    waktu: 'Sepanjang Hari',
    pos: { x: 37, y: 62 },
    gambar: '/images/aktivitas-spot-foto.jpg',
    ringkasan:
      'Ikon foto ramah lingkungan berbahan ecobrick hasil kolaborasi warga dan Pokdarwis Tawang Laut di bentangan pantai sebelah kiri muara.'
  },
  {
    id: 'cemara',
    nama: 'Sabuk Cemara Laut',
    shortLabel: 'Cemara Laut',
    kategori: 'Zona Konservasi',
    waktu: 'Siang & Sore (Teduh)',
    pos: { x: 17, y: 50 },
    gambar: '/images/aktivitas-cemara-laut.jpg',
    ringkasan:
      'Lebih dari 50 bibit cemara laut ditanam bertahap oleh warga di sisi barat kawasan untuk menciptakan koridor teduh alami sekaligus menahan abrasi dan angin laut.'
  },
  {
    id: 'tpi',
    nama: 'TPI Tawang & Jalur Nelayan',
    shortLabel: 'TPI Tawang',
    kategori: 'Budaya & Kuliner',
    waktu: 'Pagi (06.30–10.00)',
    pos: { x: 55, y: 72 },
    gambar: '/images/aktivitas-susur-pesisir.jpg',
    ringkasan:
      'Berdekatan langsung di tepi kiri Sungai Kali Kuto dengan Tempat Pelelangan Ikan Tawang dan deretan warung UMKM pesisir yang menawarkan suasana autentik desa nelayan.'
  }
]

export default function InteractiveCoastMap() {
  const [selectedId, setSelectedId] = useState(SPOTS[0].id)
  const [autoPause, setAutoPause] = useState(false)
  const sectionRef = useRef(null)

  const activeSpot = SPOTS.find((s) => s.id === selectedId) || SPOTS[0]
  const activeIndex = SPOTS.findIndex((s) => s.id === activeSpot.id)

  useEffect(() => {
    if (autoPause) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    let visible = true
    const observer = new IntersectionObserver(
      ([entry]) => { visible = entry.isIntersecting },
      { threshold: 0.25 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)

    const timer = setInterval(() => {
      if (!visible) return
      setSelectedId((prev) => {
        const idx = SPOTS.findIndex((s) => s.id === prev)
        return SPOTS[(idx + 1) % SPOTS.length].id
      })
    }, 5500)

    return () => {
      clearInterval(timer)
      observer.disconnect()
    }
  }, [autoPause])

  function selectSpot(id) {
    setAutoPause(true)
    setSelectedId(id)
  }

  return (
    <div ref={sectionRef} className="grid lg:grid-cols-12 gap-6 items-stretch">
      {/* Peta Udara 3D Kawasan Pantai Moris & Muara Kali Kuto */}
      <div className="lg:col-span-7 relative rounded-[28px] p-1.5 bg-white ring-1 ring-ink/10 shadow-[0_26px_55px_-22px_rgba(16,27,49,0.22)] flex items-center">
        <div className="relative aspect-[16/9] w-full rounded-[22px] overflow-hidden bg-[#0a6b86]">
          <img
            src="/images/coast-map-bg.jpg"
            alt="Peta udara ilustrasi pesisir Pantai Moris dan Muara Kali Kuto"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Lapisan kilau matahari halus di atas laut */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#083854]/30 via-transparent to-[#083854]/20"
          />

          {/* Kompas & Petunjuk */}
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center gap-2 bg-navy/85 md:bg-navy/70 md:backdrop-blur-md text-white text-[10px] sm:text-xs px-3 py-1.5 rounded-full border border-white/20 shadow">
            <span className="font-semibold text-cyan-200">Utara ↑</span>
            <span className="text-white/40">·</span>
            <span>Klik pin spot</span>
          </div>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 right-4 text-[10px] sm:text-xs font-semibold tracking-[0.22em] text-white/85 drop-shadow"
          >
            LAUT JAWA
          </span>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-4 text-[10px] font-semibold tracking-[0.18em] text-white/90 bg-navy/75 md:bg-navy/45 md:backdrop-blur-sm px-2.5 py-0.5 rounded-full border border-white/15"
          >
            PANTAI MORIS · BARAT MUARA
          </span>

          <span
            aria-hidden="true"
            className="pointer-events-none hidden sm:inline-block absolute bottom-3 right-4 text-[10px] font-semibold tracking-[0.18em] text-white/90 bg-navy/75 md:bg-navy/45 md:backdrop-blur-sm px-2.5 py-0.5 rounded-full border border-white/15"
          >
            SUNGAI KALI KUTO
          </span>

          {/* 5 Pin Lokasi Interaktif */}
          {SPOTS.map((spot) => {
            const isSelected = spot.id === activeSpot.id
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => selectSpot(spot.id)}
                style={{ left: `${spot.pos.x}%`, top: `${spot.pos.y}%` }}
                aria-pressed={isSelected}
                aria-label={`Lihat lokasi ${spot.nama}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 group z-10 focus:outline-none"
              >
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -m-2 rounded-full bg-accent/45 animate-ping"
                  />
                )}
                <span
                  className={
                    'relative flex items-center gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-semibold shadow-lg transition-all duration-200 border ' +
                    (isSelected
                      ? 'bg-accent text-white border-white scale-105'
                      : 'bg-white/95 text-ink border-ink/10 hover:bg-navy hover:text-white')
                  }
                >
                  <span
                    className={
                      'w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full shrink-0 ' +
                      (isSelected ? 'bg-white' : 'bg-accent')
                    }
                  />
                  <span className="whitespace-nowrap sm:hidden">{spot.shortLabel}</span>
                  <span className="whitespace-nowrap hidden sm:inline">{spot.nama}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Kartu Detail Spot Terpilih */}
      <div className="lg:col-span-5 rounded-[28px] p-1.5 bg-white ring-1 ring-ink/10 shadow-[0_26px_55px_-22px_rgba(16,27,49,0.2)] flex">
        <div className="w-full rounded-[22px] bg-white overflow-hidden flex flex-col">
          <div className="relative h-52 sm:h-56 overflow-hidden bg-mist">
            <img
              key={activeSpot.gambar}
              src={activeSpot.gambar}
              alt={activeSpot.nama}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/15 to-transparent" />
            <span className="absolute top-4 left-4 text-[11px] font-semibold uppercase tracking-wider bg-white/95 md:backdrop-blur-sm text-ink px-3 py-1 rounded-full">
              {activeSpot.kategori}
            </span>
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <div className="text-xs text-cyan-200 font-medium">
                Spot {activeIndex + 1} dari {SPOTS.length} · Terbaik: {activeSpot.waktu}
              </div>
              <h3 className="font-display text-2xl font-semibold mt-0.5">{activeSpot.nama}</h3>
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between">
            <p className="text-sm text-ink/75 leading-relaxed">{activeSpot.ringkasan}</p>

            <div className="mt-6 pt-4 border-t border-ink/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => selectSpot(SPOTS[(activeIndex - 1 + SPOTS.length) % SPOTS.length].id)}
                  aria-label="Spot sebelumnya"
                  className="w-9 h-9 rounded-full border border-ink/15 hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => selectSpot(SPOTS[(activeIndex + 1) % SPOTS.length].id)}
                  aria-label="Spot berikutnya"
                  className="w-9 h-9 rounded-full border border-ink/15 hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
                >
                  ›
                </button>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  to="/pesona/sejarah-geologi"
                  className="text-xs font-medium text-ink/65 hover:text-accent transition-colors whitespace-nowrap"
                >
                  Peta Geologi →
                </Link>
                <a
                  href="https://maps.app.goo.gl/b2gNvre7mH7ndpAb7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold bg-navy hover:bg-accent text-white px-4 py-2 rounded-full transition-colors whitespace-nowrap"
                >
                  Buka Maps ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
