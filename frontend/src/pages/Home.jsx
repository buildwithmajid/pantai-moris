import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import PhotoBlock from '../components/PhotoBlock'
import SectionEyebrow from '../components/SectionEyebrow'

export default function Home() {
  const [kabar, setKabar] = useState([])
  const [pesona, setPesona] = useState([])

  useEffect(() => {
    supabase
      .from('kabar')
      .select('*')
      .order('tanggal', { ascending: false })
      .limit(3)
      .then(({ data }) => setKabar(data || []))

    supabase
      .from('pesona')
      .select('*')
      .order('urutan')
      .limit(4)
      .then(({ data }) => setPesona(data || []))
  }, [])

  return (
    <div>
      {/* ================= HERO ================= */}
      <section className="relative h-[560px] flex items-end">
  <img
    src="/images/pantaimoris.jfif"
    alt="Pantai Moris"
    className="absolute inset-0 w-full h-full object-cover"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/30 to-navy/10" />
        <div className="relative max-w-6xl mx-auto px-6 pb-16 w-full text-white">
          <SectionEyebrow>Eksplorasi Desa Gempolsewu</SectionEyebrow>
          <h1 className="font-display text-5xl md:text-6xl font-semibold leading-[1.05] max-w-2xl">
            Pantai Moris 
          </h1>
          <p className="mt-5 max-w-md text-white/80">
            Ketenangan pesisir utara dan pesona muara Kali Kuto yang memikat hati.
            Sebuah pelarian tenang di Desa Gempolsewu.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/pesona" className="bg-accent hover:bg-accent-dark transition-colors text-white text-sm font-medium px-6 py-3 rounded-full">
              Jelajahi Sekarang →
            </Link>
            
          </div>
        </div>
      </section>

      {/* ================= PESONA ================= */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-3xl font-semibold">Pesona Yang Tak Terlupakan</h2>
            <p className="text-ink/60 mt-2 max-w-md">
              Dari pertemuan air tawar muara hingga deburan ombak tenang pesisir utara.
            </p>
          </div>
          <Link to="/pesona" className="text-accent text-sm font-medium underline underline-offset-4 whitespace-nowrap">
            Lihat Semua Pesona
          </Link>
        </div>

       <div className="grid md:grid-cols-2 gap-5">
  {pesona.map((item, i) => (
    <div
      key={item.id}
      className={
        'relative rounded-2xl overflow-hidden ' +
        (i < 2 ? 'h-[340px]' : 'h-[260px]')
      }
    >
      {item.gambar_url ? (
        <img src={item.gambar_url} alt={item.judul} className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <PhotoBlock className="absolute inset-0 rounded-none" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      {item.label && (
        <span className="absolute top-4 left-4 text-[11px] tracking-wide bg-white/90 text-ink px-2 py-1 rounded">
          {item.label}
        </span>
      )}
      <div className="absolute bottom-5 left-5 right-5 text-white">
        <h3 className={'font-display font-semibold ' + (i < 2 ? 'text-xl' : 'text-lg')}>{item.judul}</h3>
        <p className="text-sm text-white/80 mt-1">{item.deskripsi}</p>
      </div>
    </div>
  ))}
</div>
      </section>

      {/* ================= KABAR DARI PESISIR ================= */}
      <section className="bg-mist">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-[1fr_1.6fr] gap-12">
          <div>
            <h2 className="font-display text-3xl font-semibold leading-tight">Kabar<br />Dari Pesisir</h2>
            <p className="text-ink/60 mt-4 max-w-xs">
              Ikuti perkembangan terbaru dan cerita inspiratif dari Pokdarwis Pantai Moris.
            </p>
            <Link
              to="/kabar"
              className="mt-6 inline-flex items-center gap-2 border border-ink/20 rounded-full pl-2 pr-4 py-2 text-sm font-medium hover:border-accent hover:text-accent transition-colors"
            >
              <span className="w-7 h-7 rounded-full border border-current flex items-center justify-center">→</span>
              Arsip Berita
            </Link>
          </div>

          <div className="divide-y divide-ink/10">
            {kabar.length === 0 && (
              <p className="text-sm text-ink/50 py-6">Belum ada berita. Tambahkan lewat halaman Admin.</p>
            )}
            {kabar.map((item) => (
              <Link to={`/kabar/${item.slug}`} key={item.id} className="flex gap-4 py-6 group">
                {item.gambar_url ? (
  <img src={item.gambar_url} alt={item.judul} className="w-24 h-20 shrink-0 rounded-2xl object-cover" />
) : (
  <PhotoBlock className="w-24 h-20 shrink-0" />
)}
                <div>
                  <div className="text-xs text-accent font-medium mb-1">
                    {item.kategori} • {new Date(item.tanggal).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
                  </div>
                  <h3 className="font-display text-lg font-semibold group-hover:text-accent transition-colors">{item.judul}</h3>
                  <p className="text-sm text-ink/60 mt-1 line-clamp-2">{item.ringkasan}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
