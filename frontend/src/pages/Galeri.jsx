import { useCallback, useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { usePageMeta } from '../lib/usePageMeta'
import Lightbox from '../components/Lightbox'
import Skeleton from '../components/Skeleton'
import PageHero from '../components/PageHero'
import SectionEyebrow from '../components/SectionEyebrow'
import FadeIn from '../components/FadeIn'
import BlobDecor from '../components/BlobDecor'

function PlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="translate-x-[1px] text-ink" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

const FILTERS = [
  { key: 'semua', label: 'Semua' },
  { key: 'foto', label: 'Foto' },
  { key: 'video', label: 'Video' }
]

export default function Galeri() {
  usePageMeta({
    title: 'Galeri Wisata',
    description:
      'Dokumentasi foto dan video suasana pesisir, kegiatan konservasi, dan momen terbaik di kawasan wisata Pantai Moris.'
  })

  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [activeIndex, setActiveIndex] = useState(null)
  const [filter, setFilter] = useState('semua')

  const load = useCallback(() => {
    setLoading(true)
    setError(false)
    supabase
      .from('galeri')
      .select('*')
      .order('urutan')
      .then(({ data, error: fetchError }) => {
        if (fetchError) {
          setError(true)
        } else {
          setPhotos((data || []).map((item) => ({
            url: item.gambar_url,
            judul: item.judul,
            tipe: item.tipe || 'foto',
            videoUrl: item.video_url
          })))
        }
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const filtered = useMemo(
    () => (filter === 'semua' ? photos : photos.filter((p) => p.tipe === filter)),
    [photos, filter]
  )

  useEffect(() => { setActiveIndex(null) }, [filter])

  function prev() { setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length) }
  function next() { setActiveIndex((i) => (i + 1) % filtered.length) }

  const jumlahVideo = photos.filter((p) => p.tipe === 'video').length

  return (
    <div>
      <PageHero
        eyebrow="Dokumentasi"
        title="Galeri Wisata"
        subtitle="Kumpulan foto & video suasana serta aktivitas di kawasan Pantai Moris."
      />
      <section className="relative overflow-hidden bg-gradient-to-b from-sand via-mist/60 to-sand">
        <BlobDecor variant="accent" position="top-right" size={380} />
        <BlobDecor variant="navy" position="bottom-left" size={340} />

        <div className="relative max-w-6xl mx-auto px-6 py-20">
          <FadeIn className="text-center max-w-2xl mx-auto mb-10">
            <SectionEyebrow>Momen Pantai Moris</SectionEyebrow>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-3">
              Sekilas Suasana di Sini
            </h2>
            <p className="text-ink/60">Klik salah satu foto atau video untuk melihatnya lebih besar.</p>
          </FadeIn>

          {!loading && !error && photos.length > 0 && (
            <FadeIn delay={120} className="flex justify-center gap-2 mb-10">
              {FILTERS.map((f) => (
                <button
                  type="button"
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={
                    'px-5 py-2 rounded-full text-sm font-medium border transition-colors ' +
                    (filter === f.key
                      ? 'bg-navy text-white border-navy'
                      : 'bg-white text-ink/60 border-ink/10 hover:border-ink/30')
                  }
                >
                  {f.label}
                  {f.key === 'video' && jumlahVideo > 0 && (
                    <span className="ml-1.5 text-xs opacity-70">({jumlahVideo})</span>
                  )}
                </button>
              ))}
            </FadeIn>
          )}

          {loading && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[190px] md:auto-rows-[230px] gap-4 md:gap-5">
              <Skeleton className="col-span-2 row-span-2 rounded-2xl" />
              <Skeleton className="rounded-2xl" />
              <Skeleton className="rounded-2xl" />
              <Skeleton className="rounded-2xl" />
              <Skeleton className="rounded-2xl" />
            </div>
          )}

          {!loading && error && (
            <div className="max-w-md mx-auto text-center bg-white rounded-2xl border border-ink/10 p-10">
              <p className="text-sm text-ink/70 mb-4">Gagal memuat galeri. Periksa koneksi internet Anda.</p>
              <button
                type="button"
                onClick={load}
                className="bg-accent hover:bg-accent-dark text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
              >
                Coba Lagi
              </button>
            </div>
          )}

          {!loading && !error && photos.length === 0 && (
            <FadeIn className="max-w-md mx-auto text-center bg-white rounded-2xl border border-ink/5 shadow-sm px-8 py-14">
              <div className="w-14 h-14 rounded-full bg-mist flex items-center justify-center mx-auto mb-5" aria-hidden="true">
                <span className="text-2xl">🖼️</span>
              </div>
              <p className="text-ink/60 text-sm">Belum ada dokumentasi foto atau video saat ini.</p>
            </FadeIn>
          )}

          {!loading && !error && photos.length > 0 && filtered.length === 0 && (
            <p className="text-center text-sm text-ink/50 py-10">Belum ada item untuk kategori ini.</p>
          )}

          {!loading && !error && filtered.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 auto-rows-[190px] md:auto-rows-[230px] gap-4 md:gap-5">
              {filtered.map((photo, i) => {
                const featured = filtered.length >= 4 && i === 0
                return (
                  <FadeIn
                    key={(photo.url || photo.videoUrl) + i}
                    delay={Math.min(i, 8) * 60}
                    className={featured ? 'col-span-2 row-span-2' : ''}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      aria-label={photo.judul ? `Buka ${photo.judul}` : `Buka dokumentasi ${i + 1}`}
                      className="relative w-full h-full rounded-2xl overflow-hidden group shadow-sm ring-1 ring-ink/5 hover:shadow-xl transition-shadow duration-500 text-left"
                    >
                      <img
                        src={photo.url}
                        alt={photo.judul || 'Dokumentasi Pantai Moris'}
                        loading={i < 4 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/10 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-400" />
                      {photo.judul && (
                        <span className="absolute bottom-3 left-3 right-4 text-white text-xs md:text-sm font-medium opacity-100 md:opacity-0 md:translate-y-1 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-400 line-clamp-2">
                          {photo.judul}
                        </span>
                      )}
                      {photo.tipe === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/15">
                          <span className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/95 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <PlayIcon />
                          </span>
                        </div>
                      )}
                    </button>
                  </FadeIn>
                )
              })}
            </div>
          )}
        </div>
      </section>

      <Lightbox photos={filtered} index={activeIndex} onClose={() => setActiveIndex(null)} onPrev={prev} onNext={next} />
    </div>
  )
}
