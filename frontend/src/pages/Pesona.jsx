import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { usePageMeta } from '../lib/usePageMeta'
import PhotoBlock from '../components/PhotoBlock'
import SectionEyebrow from '../components/SectionEyebrow'
import PageHero from '../components/PageHero'
import Skeleton from '../components/Skeleton'
import FadeIn from '../components/FadeIn'
import TiltCard from '../components/TiltCard'
import Lightbox from '../components/Lightbox'
import CoastalOrnament3D from '../components/CoastalOrnament3D'
import { IconLayers, IconZoomIn } from '../components/Icons'

const GEO_THUMBNAILS = [
  { src: '/images/geologi-fase-1.jpg', label: '01 · Laut Tersier' },
  { src: '/images/geologi-fase-2.jpg', label: '02 · Cekungan Vulkanik' },
  { src: '/images/geologi-fase-3.jpg', label: '03 · Dinamika Holosen' },
  { src: '/images/geologi-fase-4.jpg', label: '04 · Kondisi Modern' }
]

export default function Pesona() {
  usePageMeta({
    title: 'Pesona Wisata',
    description:
      'Jelajahi daya tarik alam Pantai Moris: Muara Kali Kuto, Pesisir Utara, Dua Mercusuar, budaya Gempolsewu, dan sejarah geologi.'
  })

  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [activeLabel, setActiveLabel] = useState('Semua')
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const load = useCallback(() => {
    setLoading(true)
    setError(false)
    supabase
      .from('pesona')
      .select('*')
      .order('urutan')
      .then(({ data, error: fetchError }) => {
        if (fetchError) {
          setError(true)
        } else {
          setItems(data || [])
        }
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const labelFilters = useMemo(() => {
    const labels = [...new Set(items.map((it) => it.label).filter(Boolean))]
    return labels.length > 1 ? ['Semua', ...labels] : []
  }, [items])

  const filtered = useMemo(
    () => (activeLabel === 'Semua' ? items : items.filter((it) => it.label === activeLabel)),
    [items, activeLabel]
  )

  const zoomablePhotos = useMemo(
    () => filtered.filter((it) => Boolean(it.gambar_url)).map((it) => ({
      id: it.id,
      url: it.gambar_url,
      judul: it.judul,
      tipe: 'foto'
    })),
    [filtered]
  )

  function openZoom(item) {
    if (!item?.gambar_url) return
    const idx = zoomablePhotos.findIndex((p) => p.id === item.id)
    if (idx !== -1) setLightboxIdx(idx)
  }

  const [leadItem, ...otherItems] = filtered

  return (
    <div className="overflow-x-clip">
      <PageHero
        eyebrow="Eksplorasi Alam"
        title="Pesona Abadi Pantai Moris"
        subtitle="Menelusuri harmoni antara inovasi komunitas, keajaiban geologis, dan siklus hidup laut yang tenang di pesisir utara."
        image="/images/aktivitas-mercusuar.jpg"
      />

      <div className="max-w-6xl mx-auto px-6 py-20">
        {!loading && !error && labelFilters.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {labelFilters.map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setActiveLabel(label)}
                  className={
                    'px-4 py-1.5 rounded-full text-xs md:text-sm font-medium transition-colors ' +
                    (activeLabel === label
                      ? 'bg-navy text-white'
                      : 'bg-white text-ink/70 border border-ink/10 hover:border-ink/25')
                  }
                >
                  {label}
                </button>
              ))}
            </div>
            <span className="text-xs text-ink/50 font-medium">
              Menampilkan {filtered.length} daya tarik pesisir
            </span>
          </div>
        )}

        {error ? (
          <div className="bg-white rounded-2xl border border-ink/10 p-10 text-center">
            <p className="text-sm text-ink/70 mb-4">Gagal memuat data pesona. Periksa koneksi internet Anda.</p>
            <button
              type="button"
              onClick={load}
              className="bg-accent hover:bg-accent-dark text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
            >
              Coba Lagi
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {loading && (
              <div className="grid md:grid-cols-2 gap-8">
                <Skeleton className="h-[340px] rounded-2xl" />
                <Skeleton className="h-[340px] rounded-2xl" />
              </div>
            )}

            {!loading && filtered.length === 0 && (
              <p className="text-sm text-ink/50 text-center py-8">
                Belum ada data pesona untuk ditampilkan saat ini.
              </p>
            )}

            {!loading && leadItem && (
              <FadeIn>
                <article className="rounded-[28px] p-2 bg-white ring-1 ring-ink/10 shadow-[0_24px_60px_-24px_rgba(16,27,49,0.22)]">
                  <div className="grid lg:grid-cols-12 gap-6 items-center rounded-[22px] bg-gradient-to-br from-[#f8fbfe] to-sand p-4 md:p-6">
                    <div className="lg:col-span-7">
                      <TiltCard maxTilt={5} className="relative rounded-[18px] overflow-hidden h-[280px] md:h-[360px] bg-navy group">
                        {leadItem.gambar_url ? (
                          <img
                            src={leadItem.gambar_url}
                            alt={leadItem.judul}
                            fetchpriority="high"
                            decoding="async"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <PhotoBlock className="absolute inset-0 rounded-none" />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
                        {leadItem.label && (
                          <span className="absolute top-4 left-4 text-[11px] font-semibold tracking-wider uppercase bg-white/95 text-ink px-3 py-1 rounded-full shadow-sm">
                            {leadItem.label}
                          </span>
                        )}
                        {leadItem.gambar_url && (
                          <button
                            type="button"
                            onClick={() => openZoom(leadItem)}
                            aria-label={`Perbesar foto ${leadItem.judul}`}
                            className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 text-xs font-medium bg-navy/85 hover:bg-navy text-white px-3.5 py-2 rounded-full border border-white/20 transition-colors"
                          >
                            <IconZoomIn className="w-3.5 h-3.5" />
                            Perbesar Foto
                          </button>
                        )}
                      </TiltCard>
                    </div>

                    <div className="lg:col-span-5 px-2 md:px-4">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="font-display text-3xl font-semibold text-accent">01</span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0c5482]">
                          Sorotan Utama Pesisir
                        </span>
                      </div>
                      <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink leading-snug mb-4">
                        {leadItem.judul}
                      </h2>
                      <p className="text-ink/70 text-[15px] leading-relaxed">{leadItem.deskripsi}</p>
                    </div>
                  </div>
                </article>
              </FadeIn>
            )}

            {!loading && otherItems.length > 0 && (
              <div className="grid md:grid-cols-2 gap-8">
                {otherItems.map((item, i) => (
                  <FadeIn key={item.id} delay={i * 70}>
                    <article className="group h-full flex flex-col">
                      <div className="rounded-[24px] p-1.5 bg-white ring-1 ring-ink/10 shadow-[0_18px_40px_-20px_rgba(16,27,49,0.2)] mb-5">
                        <TiltCard maxTilt={6} className="relative rounded-[18px] overflow-hidden h-[280px] bg-navy">
                          {item.gambar_url ? (
                            <img
                              src={item.gambar_url}
                              alt={item.judul}
                              loading="lazy"
                              decoding="async"
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          ) : (
                            <PhotoBlock className="absolute inset-0 rounded-none" />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-transparent" />
                          {item.label && (
                            <span className="absolute top-4 left-4 text-[11px] font-semibold tracking-wider uppercase bg-white/95 text-ink px-3 py-1 rounded-full shadow-sm">
                              {item.label}
                            </span>
                          )}
                          {item.gambar_url && (
                            <button
                              type="button"
                              onClick={() => openZoom(item)}
                              aria-label={`Perbesar foto ${item.judul}`}
                              className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full bg-navy/80 hover:bg-navy text-white flex items-center justify-center border border-white/20 transition-colors"
                            >
                              <IconZoomIn className="w-4 h-4" />
                            </button>
                          )}
                        </TiltCard>
                      </div>
                      <div className="flex items-baseline gap-3 mb-2">
                        <span className="font-display text-lg font-semibold text-accent/80">
                          {String(i + 2).padStart(2, '0')}
                        </span>
                        <h2 className="font-display text-xl font-semibold text-ink">{item.judul}</h2>
                      </div>
                      <p className="text-ink/65 text-sm leading-relaxed pl-8">{item.deskripsi}</p>
                    </article>
                  </FadeIn>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Etalase Geowisata & Cuplikan 4 Fase Geologi */}
        <FadeIn className="mt-20">
          <div className="rounded-[28px] p-2 bg-white ring-1 ring-ink/10 shadow-[0_24px_60px_-24px_rgba(16,27,49,0.28)]">
            <div className="relative rounded-[22px] overflow-hidden bg-gradient-to-br from-[#071A2E] via-[#0B2D48] to-[#0E4D6B] text-white p-8 md:p-11">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-16 w-72 h-72 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(25,188,196,0.22), transparent 70%)' }}
              />
              <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6">
                  <div className="flex items-start gap-4 mb-3">
                    <CoastalOrnament3D
                      src="/images/ornament-lighthouse-3d.webp"
                      sizeClass="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
                    />
                    <div>
                      <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5de2e6] mb-2">
                        <IconLayers className="w-4 h-4" />
                        Edukasi &amp; Geowisata
                      </div>
                      <h2 className="font-display text-2xl md:text-3xl font-semibold leading-snug">
                        Geowisata &amp; Sejarah Geologi
                      </h2>
                    </div>
                  </div>
                  <p className="text-white/75 text-sm md:text-[15px] leading-relaxed mb-6">
                    Telusuri kisah jutaan tahun terbentuknya kawasan Gempolsewu, dari dasar laut purba
                    hingga menjadi pesisir seperti sekarang.
                  </p>
                  <Link
                    to="/pesona/sejarah-geologi"
                    className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark transition-colors text-white text-sm font-medium px-6 py-3 rounded-full"
                  >
                    Baca Perjalanan Geologi →
                  </Link>
                </div>

                <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
                  {GEO_THUMBNAILS.map((geo) => (
                    <Link
                      key={geo.label}
                      to="/pesona/sejarah-geologi"
                      className="group relative rounded-xl overflow-hidden h-24 md:h-28 border border-white/15 bg-navy"
                    >
                      <img
                        src={geo.src}
                        alt={geo.label}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071A2E]/90 via-transparent to-transparent" />
                      <span className="absolute bottom-2 left-2.5 right-2 text-[11px] font-medium text-white">
                        {geo.label}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>

      <Lightbox
        photos={zoomablePhotos}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onPrev={() => setLightboxIdx((i) => (i - 1 + zoomablePhotos.length) % zoomablePhotos.length)}
        onNext={() => setLightboxIdx((i) => (i + 1) % zoomablePhotos.length)}
      />
    </div>
  )
}
