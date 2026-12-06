import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { usePageMeta } from '../lib/usePageMeta'
import { formatTanggalID } from '../lib/helpers'
import PhotoBlock from '../components/PhotoBlock'
import Skeleton from '../components/Skeleton'
import WaveDivider from '../components/WaveDivider'
import TiltCard from '../components/TiltCard'
import Lightbox from '../components/Lightbox'
import { IconClock, IconShare, IconZoomIn } from '../components/Icons'

function estimateReadMinutes(text = '') {
  const words = String(text).trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 180))
}

export default function KabarDetail() {
  const { slug } = useParams()
  const [item, setItem] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [copied, setCopied] = useState(false)
  const [zoomOpen, setZoomOpen] = useState(false)

  usePageMeta({
    title: item?.judul || 'Kabar',
    description: item?.ringkasan
  })

  const load = useCallback(() => {
    setLoading(true)
    setError(false)
    setItem(null)
    setCopied(false)
    setZoomOpen(false)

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

  const zoomPhotos = useMemo(
    () => (item?.gambar_url ? [{ url: item.gambar_url, judul: item.judul, tipe: 'foto' }] : []),
    [item]
  )

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 space-y-5">
        <Skeleton className="h-5 w-36 rounded" />
        <Skeleton className="h-10 w-3/4 rounded-lg" />
        <Skeleton className="h-[340px] rounded-[24px]" />
        <Skeleton className="h-28 rounded-xl" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <div className="bg-white rounded-[24px] ring-1 ring-ink/10 p-10 shadow-sm">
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
      </div>
    )
  }

  if (!item) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <div className="bg-white rounded-[24px] ring-1 ring-ink/10 p-10 shadow-sm">
          <h1 className="font-display text-2xl font-semibold mb-2">Berita Tidak Ditemukan</h1>
          <p className="text-ink/60 text-sm mb-5">Berita yang Anda cari tidak tersedia atau telah dihapus.</p>
          <Link
            to="/kabar"
            className="inline-block bg-navy text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-accent transition-colors"
          >
            ← Kembali ke Kabar
          </Link>
        </div>
      </div>
    )
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
  const waShareHref = `https://wa.me/?text=${encodeURIComponent(`${item.judul} — ${shareUrl}`)}`
  const readMinutes = estimateReadMinutes(item.konten || item.ringkasan)

  return (
    <div className="overflow-x-clip">
      {/* Header Editorial Bernuansa Laut */}
      <header className="relative bg-gradient-to-br from-[#071A2E] via-[#0B2239] to-[#0E4361] text-white pt-12 pb-2 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-16 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(25,188,196,0.22), transparent 70%)' }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 pb-8">
          <Link
            to="/kabar"
            className="inline-flex items-center gap-2 text-xs font-semibold text-white/90 bg-white/10 hover:bg-white/20 border border-white/15 px-4 py-2 rounded-full transition-colors"
          >
            ← Kembali ke Kabar
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs">
            {item.kategori && (
              <span className="bg-accent text-white font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                {item.kategori}
              </span>
            )}
            <span className="text-white/80 font-medium">{formatTanggalID(item.tanggal)}</span>
            <span className="inline-flex items-center gap-1 text-[#5de2e6] font-medium">
              <IconClock className="w-3.5 h-3.5" />
              {readMinutes} menit baca
            </span>
          </div>

          <h1 className="font-display text-3xl md:text-5xl font-semibold leading-[1.12] mt-4">
            {item.judul}
          </h1>

          {item.ringkasan && (
            <p className="mt-4 text-white/75 text-sm md:text-base max-w-2xl leading-relaxed">
              {item.ringkasan}
            </p>
          )}
        </div>

        <WaveDivider
          color="#F5F7FB"
          layerColor="rgba(255, 255, 255, 0.25)"
          backColor="rgba(25, 188, 196, 0.2)"
        />
      </header>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <article>
          {/* Bingkai Foto Artikel dengan Zoom Lightbox */}
          <div className="rounded-[28px] p-2 bg-white ring-1 ring-ink/10 shadow-[0_24px_60px_-24px_rgba(16,27,49,0.24)] mb-10">
            <TiltCard maxTilt={4} className="relative rounded-[22px] overflow-hidden h-[260px] sm:h-[360px] md:h-[420px] bg-navy">
              {item.gambar_url ? (
                <>
                  <img
                    src={item.gambar_url}
                    alt={item.judul}
                    fetchpriority="high"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setZoomOpen(true)}
                    className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 text-xs font-medium bg-navy/85 hover:bg-navy text-white px-3.5 py-2 rounded-full border border-white/20 shadow-md transition-colors"
                  >
                    <IconZoomIn className="w-3.5 h-3.5" />
                    Perbesar Foto
                  </button>
                </>
              ) : (
                <PhotoBlock className="w-full h-full rounded-none" />
              )}
            </TiltCard>
          </div>

          <div className="max-w-3xl mx-auto">
            <p className="text-ink/80 text-[16px] md:text-[17px] leading-[1.85] whitespace-pre-line">
              {item.konten}
            </p>

            <div className="mt-12 rounded-2xl bg-white ring-1 ring-ink/10 p-5 md:p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink/60">
                <IconShare className="w-4 h-4 text-[#0c5482]" />
                Bagikan Berita Ini
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={waShareHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium bg-navy text-white hover:bg-accent transition-colors px-4 py-2.5 rounded-full"
                >
                  Bagikan ke WhatsApp ↗
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="text-xs font-medium border border-ink/20 hover:border-accent hover:text-accent transition-colors px-4 py-2.5 rounded-full"
                >
                  {copied ? 'Tautan Disalin ✓' : 'Salin Tautan'}
                </button>
              </div>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="mt-16 pt-12 border-t border-ink/10">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink mb-7">
              Kabar Lainnya
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  to={`/kabar/${r.slug}`}
                  key={r.id}
                  className="group rounded-[22px] p-1.5 bg-white ring-1 ring-ink/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="relative rounded-[16px] overflow-hidden h-36 bg-navy">
                    {r.gambar_url ? (
                      <img
                        src={r.gambar_url}
                        alt={r.judul}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <PhotoBlock className="w-full h-full rounded-none" />
                    )}
                  </div>
                  <div className="p-3.5">
                    <div className="text-[11px] text-accent font-semibold uppercase tracking-wide mb-1.5">
                      {r.kategori} · {formatTanggalID(r.tanggal)}
                    </div>
                    <h3 className="font-display text-sm font-semibold text-ink leading-snug group-hover:text-accent transition-colors line-clamp-2">
                      {r.judul}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      <Lightbox
        photos={zoomPhotos}
        index={zoomOpen ? 0 : null}
        onClose={() => setZoomOpen(false)}
        onPrev={() => {}}
        onNext={() => {}}
      />
    </div>
  )
}
