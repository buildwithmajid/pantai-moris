import { useRef, useState } from 'react'
import PhotoBlock from './PhotoBlock'

/**
 * Panggung 3D Melengkung (Curved 3D Depth Stage) di atas Laut 3D HD.
 * Kartu tengah menonjol ke depan, kartu kanan-kiri miring masuk ke kedalaman ruang 3D.
 */
export default function ActivityStage3D({ items }) {
  const [active, setActive] = useState(0)
  const touchStartX = useRef(null)
  const count = items.length

  function goTo(idx) {
    setActive((idx + count) % count)
  }

  function getCircularOffset(index) {
    let diff = index - active
    if (diff > count / 2) diff -= count
    if (diff < -count / 2) diff += count
    return diff
  }

  function handleKeyDown(e) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(active - 1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(active + 1)
    }
  }

  const current = items[active]

  return (
    <div
      className="relative select-none"
      onKeyDown={handleKeyDown}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
        const delta = endX - touchStartX.current
        touchStartX.current = null
        if (delta > 45) goTo(active - 1)
        else if (delta < -45) goTo(active + 1)
      }}
    >
      {/* Panggung kartu 3D */}
      <div
        className="relative h-[390px] sm:h-[430px] flex items-center justify-center overflow-hidden"
        style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
      >
        {items.map((item, i) => {
          const offset = getCircularOffset(i)
          const abs = Math.abs(offset)
          const isActive = offset === 0
          const visible = abs <= 2

          const translateX = offset * 270
          const translateZ = isActive ? 56 : -abs * 105
          const rotateY = offset * -17
          const scale = isActive ? 1 : abs === 1 ? 0.84 : 0.7
          const opacity = !visible ? 0 : isActive ? 1 : abs === 1 ? 0.8 : 0.45

          return (
            <button
              key={item.judul}
              type="button"
              onClick={() => goTo(i)}
              aria-pressed={isActive}
              aria-label={`Pilih aktivitas ${item.judul}`}
              tabIndex={visible ? 0 : -1}
              style={{
                transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex: 30 - abs * 10,
                transition:
                  'transform 580ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease',
                pointerEvents: visible ? 'auto' : 'none'
              }}
              className={
                'absolute w-[275px] sm:w-[320px] h-[340px] sm:h-[380px] text-left rounded-[26px] p-1.5 bg-white/15 backdrop-blur-sm border border-white/30 shadow-[0_28px_60px_-15px_rgba(4,28,44,0.65)] focus-visible:ring-2 focus-visible:ring-white ' +
                (abs > 0 ? 'hidden sm:block' : '')
              }
            >
              <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-navy">
                {item.gambar_url ? (
                  <img
                    src={item.gambar_url}
                    alt={item.judul}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <PhotoBlock className="absolute inset-0 rounded-none" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-black/15" />

                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-sm text-white/90 border border-white/15 tabular-nums">
                    {String(i + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                  </span>
                  {isActive && (
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-accent text-white shadow">
                      Aktif
                    </span>
                  )}
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug">
                    {item.judul}
                  </h3>
                  {isActive && item.deskripsi && (
                    <p className="text-xs sm:text-sm text-white/85 mt-2 leading-relaxed">
                      {item.deskripsi}
                    </p>
                  )}
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Kontrol navigasi + keterangan singkat di bawah panggung */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-2xl mx-auto">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label="Aktivitas sebelumnya"
            className="w-10 h-10 rounded-full bg-navy/45 hover:bg-navy/70 backdrop-blur-md border border-white/25 text-white flex items-center justify-center text-lg transition-colors"
          >
            ‹
          </button>

          <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-navy/35 backdrop-blur-md border border-white/15">
            {items.map((item, i) => (
              <button
                key={item.judul}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Lihat ${item.judul}`}
                aria-current={i === active ? 'true' : undefined}
                className={
                  'h-1.5 rounded-full transition-all duration-300 ' +
                  (i === active ? 'w-7 bg-accent' : 'w-2 bg-white/45 hover:bg-white/80')
                }
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label="Aktivitas berikutnya"
            className="w-10 h-10 rounded-full bg-navy/45 hover:bg-navy/70 backdrop-blur-md border border-white/25 text-white flex items-center justify-center text-lg transition-colors"
          >
            ›
          </button>
        </div>

        <p className="text-xs text-white/90 bg-navy/40 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full">
          Geser atau klik kartu · <span className="font-semibold">{current?.judul}</span>
        </p>
      </div>
    </div>
  )
}
