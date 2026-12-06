import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { usePageMeta } from '../lib/usePageMeta'
import { KATEGORI_KABAR, formatTanggalID } from '../lib/helpers'
import PhotoBlock from '../components/PhotoBlock'
import Skeleton from '../components/Skeleton'
import PageHero from '../components/PageHero'
import FadeIn from '../components/FadeIn'
import TiltCard from '../components/TiltCard'
import { IconSearch } from '../components/Icons'

const FILTERS = ['Semua', ...KATEGORI_KABAR]

function estimateReadMinutes(text = '') {
  const words = String(text).trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 180))
}

export default function Kabar() {
  usePageMeta({
    title: 'Kabar Dari Pesisir',
    description:
      'Berita kegiatan, program konservasi cemara laut, budaya lokal, dan pengumuman terbaru dari Pokdarwis Tawang Laut Pantai Moris.'
  })

  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [filter, setFilter] = useState('Semua')
  const [search, setSearch] = useState('')

  const load = useCallback(() => {
    setLoading(true)
    setError(false)
    supabase
      .from('kabar')
      .select('*')
      .eq('published', true)
      .order('tanggal', { ascending: false })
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

  const query = search.trim().toLowerCase()
  const filtered = items.filter((item) => {
    const matchFilter = filter === 'Semua' || item.kategori === filter
    const matchSearch =
      !query ||
      item.judul.toLowerCase().includes(query) ||
      (item.ringkasan || '').toLowerCase().includes(query)
    return matchFilter && matchSearch
  })

  const [featured, ...rest] = filtered

  return (
    <div className="overflow-x-clip">
      <PageHero
        eyebrow="Kabar Dari Pesisir"
        title="Jurnal & Kabar Pantai Moris"
        subtitle="Liputan kegiatan Pokdarwis, program konservasi cemara laut, budaya lokal, dan pengumuman terbaru kawasan wisata."
        image="/images/aktivitas-green-action.jpg"
      />

      {loading && (
        <section className="max-w-6xl mx-auto px-6 py-16">
          <Skeleton className="h-[340px] rounded-[28px] mb-10" />
          <div className="grid md:grid-cols-3 gap-8">
            <Skeleton className="h-[280px] rounded-[24px]" />
            <Skeleton className="h-[280px] rounded-[24px]" />
            <Skeleton className="h-[280px] rounded-[24px]" />
          </div>
        </section>
      )}

      {!loading && error && (
        <section className="max-w-3xl mx-auto px-6 py-24 text-center">
          <div className="bg-white rounded-[24px] ring-1 ring-ink/10 p-10 shadow-sm">
            <h2 className="font-display text-2xl font-semibold mb-3">Gagal Memuat Berita</h2>
            <p className="text-sm text-ink/60 mb-6">Periksa koneksi internet Anda lalu coba kembali.</p>
            <button
              type="button"
              onClick={load}
              className="bg-accent hover:bg-accent-dark text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors"
            >
              Coba Lagi
            </button>
          </div>
        </section>
      )}

      {!loading && !error && (
        <section className="max-w-6xl mx-auto px-6 py-16">
          {/* Bilah Filter Kategori & Pencarian */}
          <div className="rounded-2xl bg-white p-3.5 md:p-4 ring-1 ring-ink/10 shadow-[0_12px_30px_-18px_rgba(16,27,49,0.2)] flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
            <div className="flex gap-2 flex-wrap">
              {FILTERS.map((f) => (
                <button
                  type="button"
                  key={f}
                  onClick={() => setFilter(f)}
                  className={
                    'text-xs md:text-sm font-medium px-4 py-2 rounded-full transition-colors ' +
                    (filter === f ? 'bg-navy text-white' : 'bg-mist/80 text-ink/70 hover:bg-mist')
                  }
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <IconSearch className="w-4 h-4 text-ink/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                aria-label="Cari berita"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari judul atau topik kabar..."
                className="w-full border border-ink/15 bg-sand/60 rounded-full pl-10 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:bg-white transition-colors"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-ink/45 hover:text-ink px-1"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl ring-1 ring-ink/10 py-14 px-6 text-center">
              <p className="text-sm text-ink/60">
                {items.length === 0
                  ? 'Belum ada berita untuk ditampilkan saat ini.'
                  : 'Tidak ada berita yang cocok dengan kategori atau kata kunci tersebut.'}
              </p>
              {(filter !== 'Semua' || search) && (
                <button
                  type="button"
                  onClick={() => {
                    setFilter('Semua')
                    setSearch('')
                  }}
                  className="mt-4 text-xs font-semibold text-accent hover:underline"
                >
                  Reset filter &amp; pencarian
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-12">
              {featured && (
                <FadeIn>
                  <article className="rounded-[28px] p-2 bg-white ring-1 ring-ink/10 shadow-[0_24px_60px_-24px_rgba(16,27,49,0.22)]">
                    <div className="grid lg:grid-cols-12 gap-6 items-center rounded-[22px] bg-gradient-to-br from-[#f8fbfe] to-sand p-4 md:p-6">
                      <Link
                        to={`/kabar/${featured.slug}`}
                        className="lg:col-span-7 block group"
                      >
                        <TiltCard maxTilt={5} className="relative rounded-[18px] overflow-hidden h-[260px] md:h-[360px] bg-navy">
                          {featured.gambar_url ? (
                            <img
                              src={featured.gambar_url}
                              alt={featured.judul}
                              fetchpriority="high"
                              decoding="async"
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          ) : (
                            <PhotoBlock className="absolute inset-0 rounded-none" />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#071A2E]/65 via-transparent to-transparent" />
                          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                            <span className="bg-accent text-white text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full shadow-sm">
                              Berita Utama
                            </span>
                            {featured.kategori && (
                              <span className="bg-white/95 text-ink text-[11px] font-semibold px-3 py-1 rounded-full shadow-sm">
                                {featured.kategori}
                              </span>
                            )}
                          </div>
                        </TiltCard>
                      </Link>

                      <div className="lg:col-span-5 px-2 md:px-4">
                        <div className="text-xs font-semibold text-[#0c5482] uppercase tracking-wider mb-3">
                          {formatTanggalID(featured.tanggal)} · {estimateReadMinutes(featured.konten || featured.ringkasan)} menit baca
                        </div>
                        <Link to={`/kabar/${featured.slug}`} className="group block">
                          <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink leading-snug group-hover:text-accent transition-colors">
                            {featured.judul}
                          </h2>
                        </Link>
                        {featured.ringkasan && (
                          <p className="mt-4 text-ink/70 text-sm md:text-[15px] leading-relaxed line-clamp-3">
                            {featured.ringkasan}
                          </p>
                        )}
                        <Link
                          to={`/kabar/${featured.slug}`}
                          className="inline-flex items-center gap-2 mt-6 bg-navy hover:bg-accent text-white text-xs md:text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
                        >
                          Baca Selengkapnya →
                        </Link>
                      </div>
                    </div>
                  </article>
                </FadeIn>
              )}

              {rest.length > 0 && (
                <div
                  className={
                    'grid gap-7 ' +
                    (rest.length === 1
                      ? 'max-w-md mx-auto grid-cols-1'
                      : rest.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-2 lg:grid-cols-3')
                  }
                >
                  {rest.map((item, idx) => (
                    <FadeIn key={item.id} delay={Math.min(idx, 6) * 50}>
                      <Link
                        to={`/kabar/${item.slug}`}
                        className="group h-full flex flex-col rounded-[24px] p-1.5 bg-white ring-1 ring-ink/10 shadow-[0_14px_34px_-20px_rgba(16,27,49,0.2)] hover:shadow-[0_24px_48px_-20px_rgba(12,84,130,0.3)] hover:-translate-y-1 transition-all duration-300"
                      >
                        <div className="relative rounded-[18px] overflow-hidden h-[200px] bg-navy">
                          {item.gambar_url ? (
                            <img
                              src={item.gambar_url}
                              alt={item.judul}
                              loading={idx < 3 ? 'eager' : 'lazy'}
                              decoding="async"
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          ) : (
                            <PhotoBlock className="absolute inset-0 rounded-none" />
                          )}
                          {item.kategori && (
                            <span className="absolute top-3 left-3 text-[11px] font-semibold bg-white/95 text-ink px-2.5 py-1 rounded-full shadow-sm">
                              {item.kategori}
                            </span>
                          )}
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="text-[11px] text-accent font-semibold uppercase tracking-wide mb-2">
                              {formatTanggalID(item.tanggal)} · {estimateReadMinutes(item.konten || item.ringkasan)} menit baca
                            </div>
                            <h3 className="font-display text-lg font-semibold text-ink leading-snug group-hover:text-accent transition-colors">
                              {item.judul}
                            </h3>
                            {item.ringkasan && (
                              <p className="text-sm text-ink/60 mt-2 line-clamp-2 leading-relaxed">
                                {item.ringkasan}
                              </p>
                            )}
                          </div>
                          <span className="inline-block text-xs font-semibold text-navy group-hover:text-accent mt-4 transition-colors">
                            Baca Artikel →
                          </span>
                        </div>
                      </Link>
                    </FadeIn>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  )
}
