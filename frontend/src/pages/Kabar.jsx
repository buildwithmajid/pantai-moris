import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import PhotoBlock from '../components/PhotoBlock'

const FILTERS = ['Semua', 'Kegiatan', 'Budaya', 'Layanan']

export default function Kabar() {
  const [items, setItems] = useState([])
  const [filter, setFilter] = useState('Semua')
  const [search, setSearch] = useState('')

  useEffect(() => {
    supabase.from('kabar').select('*').order('tanggal', { ascending: false }).then(({ data }) => setItems(data || []))
  }, [])

  const filtered = items.filter((item) => {
    const matchFilter = filter === 'Semua' || item.kategori === filter
    const matchSearch = item.judul.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  const [featured, ...rest] = filtered

  return (
    <div>
      {featured && (
        <section className="relative h-[420px] flex items-end">
          {featured.gambar_url ? (
  <img src={featured.gambar_url} alt={featured.judul} className="absolute inset-0 w-full h-full object-cover" />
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

      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex gap-2 flex-wrap">
            {FILTERS.map((f) => (
              <button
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
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kabar..."
            className="border border-ink/15 rounded-full px-4 py-2 text-sm w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-accent/40"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {rest.length === 0 && (
            <p className="text-sm text-ink/50 md:col-span-3">Tidak ada berita lain untuk ditampilkan.</p>
          )}
          {rest.map((item) => (
            <Link to={`/kabar/${item.slug}`} key={item.id} className="group">
              <div className="relative rounded-2xl overflow-hidden h-[200px] mb-4">
                {item.gambar_url ? (
  <img src={item.gambar_url} alt={item.judul} className="absolute inset-0 w-full h-full object-cover" />
) : (
  <PhotoBlock className="absolute inset-0 rounded-none" />
)}
                <span className="absolute top-3 left-3 text-[11px] bg-white/90 text-ink px-2 py-1 rounded">{item.kategori}</span>
              </div>
              <div className="text-xs text-accent font-medium mb-1">
                {new Date(item.tanggal).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
              </div>
              <h3 className="font-display text-lg font-semibold group-hover:text-accent transition-colors">{item.judul}</h3>
              <p className="text-sm text-ink/60 mt-1 line-clamp-2">{item.ringkasan}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
