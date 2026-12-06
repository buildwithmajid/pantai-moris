import { useRef, useState } from 'react'
import PhotoBlock from './PhotoBlock'

export default function ActivityCarousel({ items }) {
  const [active, setActive] = useState(0)
  const scrollerRef = useRef(null)
  const cardRefs = useRef([])
  const rafRef = useRef(null)

  function goTo(index) {
    const clamped = (index + items.length) % items.length
    setActive(clamped)
    const card = cardRefs.current[clamped]
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }

  function handleScroll() {
    if (rafRef.current) return
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null
      const scroller = scrollerRef.current
      if (!scroller) return
      const center = scroller.getBoundingClientRect().left + scroller.clientWidth / 2
      let closestIdx = active
      let minDist = Infinity
      cardRefs.current.forEach((card, i) => {
        if (!card) return
        const rect = card.getBoundingClientRect()
        const cardCenter = rect.left + rect.width / 2
        const dist = Math.abs(cardCenter - center)
        if (dist < minDist) {
          minDist = dist
          closestIdx = i
        }
      })
      setActive((prev) => (prev === closestIdx ? prev : closestIdx))
    })
  }

  return (
    <div className="relative">
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 no-scrollbar"
      >
        {items.map((item, i) => {
          const isActive = i === active
          return (
            <button
              type="button"
              key={item.judul}
              ref={(el) => (cardRefs.current[i] = el)}
              onClick={() => goTo(i)}
              aria-pressed={isActive}
              className={
                'snap-center shrink-0 text-left rounded-2xl overflow-hidden relative transition-all duration-500 ease-out ' +
                (isActive ? 'w-[280px] h-[340px] opacity-100' : 'w-[220px] h-[300px] opacity-70 mt-5')
              }
            >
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <h3 className={'font-display font-semibold ' + (isActive ? 'text-xl' : 'text-base')}>{item.judul}</h3>
                {isActive && item.deskripsi && (
                  <p className="text-sm text-white/85 mt-1.5">{item.deskripsi}</p>
                )}
              </div>
            </button>
          )
        })}
      </div>

      <div className="flex items-center justify-center gap-4 mt-3">
        <button
          type="button"
          onClick={() => goTo(active - 1)}
          aria-label="Aktivitas sebelumnya"
          className="hidden md:flex w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center transition-colors"
        >
          ‹
        </button>

        <div className="flex justify-center gap-2">
          {items.map((item, i) => (
            <button
              type="button"
              key={item.judul}
              onClick={() => goTo(i)}
              aria-label={`Lihat ${item.judul}`}
              aria-current={i === active ? 'true' : undefined}
              className={
                'h-1.5 rounded-full transition-all duration-300 ' +
                (i === active ? 'w-6 bg-accent' : 'w-1.5 bg-white/40 hover:bg-white/70')
              }
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(active + 1)}
          aria-label="Aktivitas berikutnya"
          className="hidden md:flex w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center transition-colors"
        >
          ›
        </button>
      </div>
    </div>
  )
}
