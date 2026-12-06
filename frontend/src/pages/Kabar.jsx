import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { usePageMeta } from '../lib/usePageMeta'
import { KATEGORI_KABAR, formatTanggalID } from '../lib/helpers'
import PhotoBlock from '../components/PhotoBlock'
import Skeleton from '../components/Skeleton'
import SectionEyebrow from '../components/SectionEyebrow'

const FILTERS = ['Semua', ...KATEGORI_KABAR]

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
    <div>
      {loading && (
        <section className="max-w-6xl mx-auto px-6 py-12">
          <Skeleton className="h-[360px] rounded-2xl mb-10" />
          <div className="grid md:grid-cols-3 gap-8">
            <Skeleton className="h-[260px] rounded-2xl" />
            <Skeleton className="h-[260px] rounded-2xl" />
            <Skeleton className="h-[260px] rounded-2xl" />
          </div>
        </section>
      )}

      {!loading && error && (
        <section className="max-w-3xl mx-auto px-6 py-24 text-center">
          <SectionEyebrow>Kabar Dari Pesisir</SectionEyebrow>
          <h1 className="font-display text-3xl font-semibold mb-3">Gagal Memuat Berita</h1>
          <p className="text-sm text-ink/60 mb-6">Periksa koneksi internet Anda lalu coba kembali.</p>
          <button
            type="button"
            onClick={load}
            className="bg-accent hover:bg-accent-dark text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors"
          >
            Coba Lagi
          </button>
        </section>
      )}

      {!loading && !error && featured && (
        <section className="relative h-[420px] flex items-end">
          {featured.gambar_url ? (
            <img
              src={featured.gambar_url}
              alt={featured.judul}
              fetchpriority="high"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <PhotoBlock className="absolute inset-0 rounded-none" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/30 to-transparent" />
          <div className="relative max-w-6xl mx-auto px-6 pb-14 w-full text-white">
            <span className="inline-block bg-accent text-white text-[11px] font-semibold tracking-wide px-2 py-1 rounded mb-4">
              BERITA UTAMA
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-semibold max-w-xl leading-tight">{featured.judul}</h1>
            <p className="mt-3 max-w-md text-white/80 text-sm">{featured.ringkasan}</p>
            <Link to={`/kabar/${featured.slug}`} className="inline-block mt-5 text-sm font-medium border-b border-white pb-0.5">
              Baca Selengkapnya →
            </Link>
          </div>
        </section>
      )}

      {!loading && !error && !featured && (
        <section className="max-w-6xl mx-auto px-6 pt-12 pb-2">
          <SectionEyebrow>Kabar Dari Pesisir</SectionEyebrow>
          <h1 className="font-display text-3xl md:text-4xl font-semibold text-ink">Arsip Berita Pantai Moris</h1>
        </section>
      )}

      {!loading && !error && (
        <section className="max-w-6xl mx-auto px-6 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div className="flex gap-2 flex-wrap">
              {FILTERS.map((f) => (
                <button
                  type="button"
                  key={f}
                  onClick={() => setFilter(f)}
                  className={
                    'text-sm px-4 py-2 rounded-full transition-colors ' +
                    (filter === f ? 'bg-navy text-white' : 'bg-mist text-ink/70 hover:bg-ink/10')
                  }
                >
                  {f}
                </button>
              ))}
            </div>
            <input
              type="search"
              aria-label="Cari berita"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kabar..."
              className="border border-ink/15 rounded-full px-4 py-2 text-sm w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-accent/40"
            />
          </div>

          {filtered.length === 0 ? (
            <p className="text-sm text-ink/50 py-10 text-center">
              {items.length === 0
                ? 'Belum ada berita untuk ditampilkan saat ini.'
                : 'Tidak ada berita yang cocok dengan kategori atau kata kunci tersebut.'}
            </p>
          ) : rest.length > 0 && (
            <div className="grid md:grid-cols-3 gap-8">
              {rest.map((item) => (
                <Link to={`/kabar/${item.slug}`} key={item.id} className="group">
                  <div className="relative rounded-2xl overflow-hidden h-[200px] mb-4">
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
                    <span className="absolute top-3 left-3 text-[11px] bg-white/90 text-ink px-2 py-1 rounded">{item.kategori}</span>
                  </div>
                  <div className="text-xs text-accent font-medium mb-1">
                    {formatTanggalID(item.tanggal)}
                  </div>
                  <h2 className="font-display text-lg font-semibold group-hover:text-accent transition-colors">{item.judul}</h2>
                  <p className="text-sm text-ink/60 mt-1 line-clamp-2">{item.ringkasan}</p>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  )
}
