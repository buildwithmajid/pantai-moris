import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { usePageMeta } from '../lib/usePageMeta'
import { formatTanggalID } from '../lib/helpers'
import PhotoBlock from '../components/PhotoBlock'
import Skeleton from '../components/Skeleton'

export default function KabarDetail() {
  const { slug } = useParams()
  const [item, setItem] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [copied, setCopied] = useState(false)

  usePageMeta({
    title: item?.judul || 'Kabar',
    description: item?.ringkasan
  })

  const load = useCallback(() => {
    setLoading(true)
    setError(false)
    setItem(null)
    setCopied(false)

    Promise.all([
      supabase
        .from('kabar')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle(),
      supabase
        .from('kabar')
        .select('id, judul, slug, kategori, tanggal, gambar_url')
        .eq('published', true)
        .neq('slug', slug)
        .order('tanggal', { ascending: false })
        .limit(3)
    ]).then(([mainRes, relRes]) => {
      if (mainRes.error) {
        setError(true)
      } else {
        setItem(mainRes.data)
      }
      setRelated(relRes.data || [])
      setLoading(false)
    })
  }, [slug])

  useEffect(() => {
    load()
  }, [load])

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Fallback jika clipboard API tidak tersedia
    }
  }

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 space-y-5">
        <Skeleton className="h-5 w-36 rounded" />
        <Skeleton className="h-10 w-3/4 rounded-lg" />
        <Skeleton className="h-[320px] rounded-2xl" />
        <Skeleton className="h-24 rounded-xl" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-2xl font-semibold mb-2">Gagal Memuat Berita</h1>
        <p className="text-ink/60 text-sm mb-5">Periksa koneksi internet Anda lalu coba kembali.</p>
        <button
          type="button"
          onClick={load}
          className="bg-accent hover:bg-accent-dark text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
        >
          Coba Lagi
        </button>
      </div>
    )
  }

  if (!item) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24">
        <h1 className="font-display text-2xl font-semibold mb-2">Berita Tidak Ditemukan</h1>
        <p className="text-ink/60 mb-4">Berita yang Anda cari tidak tersedia atau telah dihapus.</p>
        <Link to="/kabar" className="text-accent text-sm font-medium">← Kembali ke Kabar</Link>
      </div>
    )
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
  const waShareHref = `https://wa.me/?text=${encodeURIComponent(`${item.judul} — ${shareUrl}`)}`

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <article>
        <Link to="/kabar" className="text-accent text-sm font-medium">← Kembali ke Kabar</Link>
        <div className="text-xs text-accent font-medium mt-6 mb-2">
          {item.kategori} • {formatTanggalID(item.tanggal)}
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-semibold leading-tight mb-6">{item.judul}</h1>
        {item.gambar_url ? (
          <img
            src={item.gambar_url}
            alt={item.judul}
            fetchpriority="high"
            decoding="async"
            className="w-full h-[320px] object-cover rounded-2xl mb-8"
          />
        ) : (
          <PhotoBlock className="h-[320px] mb-8" />
        )}
        <p className="text-ink/80 leading-relaxed whitespace-pre-line">{item.konten}</p>

        <div className="mt-10 pt-6 border-t border-ink/10 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Bagikan Berita
          </span>
          <div className="flex items-center gap-2.5">
            <a
              href={waShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium bg-navy text-white hover:bg-accent transition-colors px-4 py-2 rounded-full"
            >
              Bagikan ke WhatsApp ↗
            </a>
            <button
              type="button"
              onClick={handleCopyLink}
              className="text-xs font-medium border border-ink/20 hover:border-accent hover:text-accent transition-colors px-4 py-2 rounded-full"
            >
              {copied ? 'Tautan Disalin ✓' : 'Salin Tautan'}
            </button>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="mt-16 pt-10 border-t border-ink/10">
          <h2 className="font-display text-2xl font-semibold mb-6">Kabar Lainnya</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {related.map((r) => (
              <Link to={`/kabar/${r.slug}`} key={r.id} className="group">
                <div className="relative rounded-xl overflow-hidden h-32 mb-3">
                  {r.gambar_url ? (
                    <img
                      src={r.gambar_url}
                      alt={r.judul}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <PhotoBlock className="w-full h-full rounded-none" />
                  )}
                </div>
                <div className="text-[11px] text-accent font-medium mb-1">
                  {r.kategori} • {formatTanggalID(r.tanggal)}
                </div>
                <h3 className="font-display text-sm font-semibold leading-snug group-hover:text-accent transition-colors line-clamp-2">
                  {r.judul}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
