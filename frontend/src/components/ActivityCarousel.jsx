import { useRef, useState } from 'react'
import PhotoBlock from './PhotoBlock'

export default function ActivityCarousel({ items }) {
  const [active, setActive] = useState(0)
  const cardRefs = useRef([])

  function goTo(index) {
    setActive(index)
    const card = cardRefs.current[index]
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }

  return (
    <div>
      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 no-scrollbar">
        {items.map((item, i) => {
          const isActive = i === active
          return (
            <button
              key={item.judul}
              ref={(el) => (cardRefs.current[i] = el)}
              onClick={() => goTo(i)}
              className={
                'snap-center shrink-0 text-left rounded-2xl overflow-hidden relative transition-all duration-500 ease-out ' +
                (isActive ? 'w-[280px] h-[340px] opacity-100' : 'w-[220px] h-[300px] opacity-60 mt-5')
              }
            >
              {item.gambar_url ? (
                <img src={item.gambar_url} alt={item.judul} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <PhotoBlock className="absolute inset-0 rounded-none" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <h3 className={'font-display font-semibold ' + (isActive ? 'text-xl' : 'text-base')}>{item.judul}</h3>
                {isActive && item.deskripsi && (
                  <p className="text-sm text-white/80 mt-1.5">{item.deskripsi}</p>
                )}
              </div>
            </button>
          )
        })}
      </div>

      <div className="flex justify-center gap-2 mt-2">
        {items.map((item, i) => (
          <button
            key={item.judul}
            onClick={() => goTo(i)}
            aria-label={`Lihat ${item.judul}`}
            className={
              'h-1.5 rounded-full transition-all duration-300 ' +
              (i === active ? 'w-6 bg-accent' : 'w-1.5 bg-ink/20')
            }
          />
        ))}
      </div>
    </div>
  )
}