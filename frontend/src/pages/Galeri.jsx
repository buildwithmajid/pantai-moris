import { useCallback, useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { usePageMeta } from '../lib/usePageMeta'
import Lightbox from '../components/Lightbox'
import Skeleton from '../components/Skeleton'
import PageHero from '../components/PageHero'
import SectionEyebrow from '../components/SectionEyebrow'
import FadeIn from '../components/FadeIn'
import BlobDecor from '../components/BlobDecor'
import CoastalOrnament3D from '../components/CoastalOrnament3D'
import { IconImage, IconZoomIn } from '../components/Icons'

function PlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="translate-x-[1px] text-navy" aria-hidden="true">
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

  const jumlahFoto = photos.filter((p) => p.tipe !== 'video').length
  const jumlahVideo = photos.filter((p) => p.tipe === 'video').length

  function getCount(key) {
    if (key === 'semua') return photos.length
    if (key === 'foto') return jumlahFoto
    return jumlahVideo
  }

  return (
    <div className="overflow-x-clip">
      <PageHero
        eyebrow="Dokumentasi"
        title="Galeri Wisata"
        subtitle="Kumpulan foto & video suasana serta aktivitas di kawasan Pantai Moris."
        image="/images/aktivitas-susur-pesisir.jpg"
      />

      <section className="relative overflow-hidden bg-gradient-to-b from-sand via-mist/60 to-sand">
        <BlobDecor variant="accent" position="top-right" size={380} />
        <BlobDecor variant="navy" position="bottom-left" size={340} />

        <div className="relative max-w-6xl mx-auto px-6 py-20">
          <FadeIn className="text-center max-w-2xl mx-auto mb-10">
            <CoastalOrnament3D
              src="/images/ornament-shell-3d.webp"
              sizeClass="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3"
            />
            <SectionEyebrow>Momen Pantai Moris</SectionEyebrow>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-3">
              Sekilas Suasana di Sini
            </h2>
            <p className="text-ink/60 text-sm md:text-base">
              Klik salah satu foto atau video untuk melihatnya lebih besar dalam mode layar penuh.
            </p>
          </FadeIn>

          {!loading && !error && photos.length > 0 && (
            <FadeIn delay={100} className="flex justify-center mb-12">
              <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full bg-white ring-1 ring-ink/10 shadow-sm">
                {FILTERS.map((f) => {
                  const count = getCount(f.key)
                  const isActive = filter === f.key
                  return (
                    <button
                      type="button"
                      key={f.key}
                      onClick={() => setFilter(f.key)}
                      className={
                        'px-5 py-2 rounded-full text-xs md:text-sm font-medium transition-colors flex items-center gap-1.5 ' +
                        (isActive
                          ? 'bg-navy text-white shadow-sm'
                          : 'text-ink/65 hover:text-ink hover:bg-mist/70')
                      }
                    >
                      <span>{f.label}</span>
                      <span className={'text-[11px] ' + (isActive ? 'text-[#5de2e6]' : 'text-ink/40')}>
                        ({count})
                      </span>
                    </button>
                  )
                })}
              </div>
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
            <FadeIn className="max-w-md mx-auto text-center bg-white rounded-[24px] ring-1 ring-ink/10 shadow-sm px-8 py-14">
              <div className="w-16 h-16 rounded-full bg-[#0c5482]/10 border border-[#0c5482]/20 flex items-center justify-center mx-auto mb-5 text-[#0c5482]" aria-hidden="true">
                <IconImage className="w-7 h-7" />
              </div>
              <p className="text-ink/65 text-sm">Belum ada dokumentasi foto atau video saat ini.</p>
            </FadeIn>
          )}

          {!loading && !error && photos.length > 0 && filtered.length === 0 && (
            <p className="text-center text-sm text-ink/50 py-10">Belum ada item untuk kategori ini.</p>
          )}

          {!loading && !error && filtered.length > 0 && (
            <div
              className={
                'grid gap-4 md:gap-5 ' +
                (filtered.length === 1
                  ? 'max-w-2xl mx-auto grid-cols-1 auto-rows-[280px] md:auto-rows-[360px]'
                  : filtered.length === 2
                    ? 'grid-cols-1 sm:grid-cols-2 auto-rows-[240px] md:auto-rows-[280px]'
                    : filtered.length === 3
                      ? 'grid-cols-1 sm:grid-cols-3 auto-rows-[220px] md:auto-rows-[260px]'
                      : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 auto-rows-[190px] md:auto-rows-[230px]')
              }
            >
              {filtered.map((photo, i) => {
                const featured = filtered.length >= 4 && i === 0
                return (
                  <FadeIn
                    key={(photo.url || photo.videoUrl) + i}
                    delay={Math.min(i, 8) * 50}
                    className={featured ? 'col-span-2 row-span-2' : ''}
                  >
                    <div className="w-full h-full rounded-[22px] p-1 bg-white ring-1 ring-ink/10 shadow-[0_14px_34px_-18px_rgba(16,27,49,0.22)] hover:shadow-[0_24px_48px_-18px_rgba(12,84,130,0.35)] transition-shadow duration-500">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(i)}
                        aria-label={photo.judul ? `Buka ${photo.judul}` : `Buka dokumentasi ${i + 1}`}
                        className="relative w-full h-full rounded-[18px] overflow-hidden group text-left bg-navy"
                      >
                        <img
                          src={photo.url}
                          alt={photo.judul || 'Dokumentasi Pantai Moris'}
                          loading={i < 4 ? 'eager' : 'lazy'}
                          decoding="async"
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#071A2E]/85 via-[#071A2E]/10 to-transparent opacity-100 md:opacity-65 md:group-hover:opacity-100 transition-opacity duration-300" />

                        {featured && (
                          <span className="absolute top-3.5 left-3.5 text-[10px] font-semibold tracking-[0.18em] uppercase bg-accent text-white px-2.5 py-1 rounded-full shadow-sm">
                            Sorotan
                          </span>
                        )}

                        {photo.tipe !== 'video' && (
                          <span className="hidden md:flex absolute top-3 right-3 w-8 h-8 rounded-full bg-navy/70 border border-white/20 text-white items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <IconZoomIn className="w-3.5 h-3.5" />
                          </span>
                        )}

                        {photo.judul && (
                          <span className="absolute bottom-3 left-3.5 right-3.5 text-white text-xs md:text-sm font-medium line-clamp-2 drop-shadow-sm">
                            {photo.judul}
                          </span>
                        )}

                        {photo.tipe === 'video' && (
                          <>
                            <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wider bg-navy/80 text-[#5de2e6] border border-white/15 px-2.5 py-1 rounded-full">
                              Video
                            </span>
                            <div className="absolute inset-0 flex items-center justify-center bg-black/15">
                              <span className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/95 flex items-center justify-center shadow-xl ring-4 ring-white/25 group-hover:scale-110 transition-transform duration-300">
                                <PlayIcon />
                              </span>
                            </div>
                          </>
                        )}
                      </button>
                    </div>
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
