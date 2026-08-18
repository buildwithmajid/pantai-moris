import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import PhotoBlock from '../components/PhotoBlock'
import SectionEyebrow from '../components/SectionEyebrow'
import { Link } from 'react-router-dom'
export default function Pesona() {
  const [items, setItems] = useState([])

  useEffect(() => {
    supabase.from('pesona').select('*').order('urutan').then(({ data }) => setItems(data || []))
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <SectionEyebrow>Eksplorasi Alam</SectionEyebrow>
        <h1 className="font-display text-4xl font-semibold">Pesona Abadi Pantai Moris</h1>
        <p className="text-ink/60 mt-4">
          Menelusuri harmoni antara inovasi komunitas, keajaiban geologis, dan siklus hidup laut yang tenang di pesisir Selatan.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {items.length === 0 && (
          <p className="text-sm text-ink/50 md:col-span-2">Belum ada data pesona. Tambahkan lewat halaman Admin.</p>
        )}
        {items.map((item) => (
          <article key={item.id}>
            <div className="relative rounded-2xl overflow-hidden h-[300px] mb-5">
  {item.gambar_url ? (
    <img src={item.gambar_url} alt={item.judul} className="absolute inset-0 w-full h-full object-cover" />
  ) : (
    <PhotoBlock className="absolute inset-0 rounded-none" />
  )}
  {item.label && (
                <span className="absolute top-4 left-4 text-[11px] tracking-wide bg-white/90 text-ink px-2 py-1 rounded">
                  {item.label}
                </span>
              )}
            </div>
            <h2 className="font-display text-xl font-semibold mb-2">{item.judul}</h2>
            <p className="text-ink/60 text-sm leading-relaxed">{item.deskripsi}</p>
          </article>
        ))}
      </div>
      <div className="mt-14 bg-navy text-white rounded-2xl p-8 md:p-10 flex flex-col md:flex-row md:items-center gap-6 justify-between">
  <div>
    <SectionEyebrow>Edukasi &amp; Geowisata</SectionEyebrow>
    <h2 className="font-display text-2xl font-semibold mb-2">Geowisata &amp; Sejarah Geologi</h2>
    <p className="text-white/70 max-w-md text-sm leading-relaxed">
      Telusuri kisah jutaan tahun terbentuknya kawasan Gempolsewu, dari dasar laut purba
      hingga menjadi pesisir seperti sekarang.
    </p>
  </div>
  <Link
    to="/pesona/sejarah-geologi"
    className="bg-accent hover:bg-accent-dark transition-colors text-white text-sm font-medium px-6 py-3 rounded-full whitespace-nowrap shrink-0"
  >
    Baca Perjalanan Geologi →
  </Link>
</div>
    </div>
  )
}
