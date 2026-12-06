import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { usePageMeta } from '../lib/usePageMeta'
import PhotoBlock from '../components/PhotoBlock'
import SectionEyebrow from '../components/SectionEyebrow'
import PageHero from '../components/PageHero'
import Skeleton from '../components/Skeleton'
import FadeIn from '../components/FadeIn'

export default function Pesona() {
  usePageMeta({
    title: 'Pesona Wisata',
    description:
      'Jelajahi daya tarik alam Pantai Moris: Muara Kali Kuto, Pesisir Utara, Dua Mercusuar, budaya Gempolsewu, dan sejarah geologi.'
  })

  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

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

  return (
    <div>
      <PageHero
        eyebrow="Eksplorasi Alam"
        title="Pesona Abadi Pantai Moris"
        subtitle="Menelusuri harmoni antara inovasi komunitas, keajaiban geologis, dan siklus hidup laut yang tenang di pesisir utara."
      />
      <div className="max-w-6xl mx-auto px-6 py-20">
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
          <div className="grid md:grid-cols-2 gap-8">
            {loading && (
              <>
                <Skeleton className="h-[340px] rounded-2xl" />
                <Skeleton className="h-[340px] rounded-2xl" />
              </>
            )}
            {!loading && items.length === 0 && (
              <p className="text-sm text-ink/50 md:col-span-2">
                Belum ada data pesona untuk ditampilkan saat ini.
              </p>
            )}
            {!loading && items.map((item, i) => (
              <FadeIn key={item.id} delay={i * 70}>
                <article>
                  <div className="relative rounded-2xl overflow-hidden h-[300px] mb-5">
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
                    {item.label && (
                      <span className="absolute top-4 left-4 text-[11px] tracking-wide bg-white/90 text-ink px-2 py-1 rounded">
                        {item.label}
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-xl font-semibold mb-2">{item.judul}</h2>
                  <p className="text-ink/60 text-sm leading-relaxed">{item.deskripsi}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        )}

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
    </div>
  )
}
