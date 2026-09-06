import { useState } from 'react'
import SectionEyebrow from '../components/SectionEyebrow'
import Lightbox from '../components/Lightbox'

const PHOTOS = [
  { url: '/images/galeri/muara-kali-kuto.jpg', judul: 'Muara Kali Kuto' },
  { url: '/images/galeri/pesisir-utara.jpg', judul: 'Pesisir Utara' },
  { url: '/images/galeri/dua-mercusuar.jpg', judul: 'Dua Mercusuar' },
  { url: '/images/galeri/spot-foto-i-love-moris.jpg', judul: 'Spot Foto "I Love MORIS"' },
  { url: '/images/galeri/kerja-bakti.jpg', judul: 'Gugur Gunung Green Action' },
  { url: '/images/galeri/cemara-laut.jpg', judul: 'Penanaman Cemara Laut' }
]

export default function Galeri() {
  const [activeIndex, setActiveIndex] = useState(null)

  function prev() { setActiveIndex((i) => (i - 1 + PHOTOS.length) % PHOTOS.length) }
  function next() { setActiveIndex((i) => (i + 1) % PHOTOS.length) }

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <SectionEyebrow>Dokumentasi</SectionEyebrow>
        <h1 className="font-display text-4xl font-semibold">Galeri Wisata</h1>
        <p className="text-ink/60 mt-4">
          Kumpulan foto suasana dan aktivitas di kawasan Pantai Moris. Klik salah satu foto untuk melihatnya lebih besar.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {PHOTOS.map((photo, i) => (
          <button
            key={photo.url}
            onClick={() => setActiveIndex(i)}
            className={
              'relative rounded-xl overflow-hidden group ' +
              (i % 5 === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square')
            }
          >
            <img
              src={photo.url}
              alt={photo.judul}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-end p-3">
              <span className="text-white text-xs md:text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {photo.judul}
              </span>
            </div>
          </button>
        ))}
      </div>

      <Lightbox photos={PHOTOS} index={activeIndex} onClose={() => setActiveIndex(null)} onPrev={prev} onNext={next} />
    </div>
  )
}