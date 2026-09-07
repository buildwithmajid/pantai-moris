import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useParallax } from '../lib/useParallax'
import PhotoBlock from '../components/PhotoBlock'
import SectionEyebrow from '../components/SectionEyebrow'
import FadeIn from '../components/FadeIn'
import RevealText from '../components/RevealText'
import ActivityCarousel from '../components/ActivityCarousel'
import BlobDecor from '../components/BlobDecor'
import WaveDivider from '../components/WaveDivider'
import TiltCard from '../components/TiltCard'
import Skeleton from '../components/Skeleton'

// Vanta.js + Three.js itu berat (~700kb), jadi baru diunduh browser saat
// section ini benar-benar mau ditampilkan, bukan ikut di awal buka halaman.
const VantaWaves = lazy(() => import('../components/VantaWaves'))

const AKTIVITAS = [
  { judul: 'Susur Pesisir Utara', deskripsi: 'Berjalan santai di garis pantai yang landai, cocok untuk sore hari.', gambar_url: '/images/aktivitas-susur-pesisir.jpg' },
  { judul: 'Melihat Dua Mercusuar', deskripsi: 'Landmark khas kawasan, penanda arah bagi nelayan sejak dulu.', gambar_url: '/images/aktivitas-mercusuar.jpg' },
  { judul: 'Spot Foto "I Love MORIS"', deskripsi: 'Ikon foto berbahan ecobrick hasil karya warga dan Pokdarwis.', gambar_url: '/images/aktivitas-spot-foto.jpg' },
  { judul: 'Gugur Gunung Green Action', deskripsi: 'Ikut kerja bakti rutin menjaga kebersihan kawasan pesisir.', gambar_url: '/images/aktivitas-green-action.jpg' },
  { judul: 'Penanaman Cemara Laut', deskripsi: 'Lihat langsung program penghijauan pesisir yang terus berjalan.', gambar_url: '/images/aktivitas-cemara-laut.jpg' }
]

export default function Home() {
  const [kabar, setKabar] = useState([])
  const [pesona, setPesona] = useState([])
  const [loadingPesona, setLoadingPesona] = useState(true)
  const [loadingKabar, setLoadingKabar] = useState(true)

  const videoRef = useRef(null)
  useParallax(videoRef, 0.25)

  useEffect(() => {
    supabase
      .from('kabar')
      .select('*')
      .order('tanggal', { ascending: false })
      .limit(3)
      .then(({ data }) => { setKabar(data || []); setLoadingKabar(false) })

    supabase
      .from('pesona')
      .select('*')
      .order('urutan')
      .limit(4)
      .then(({ data }) => { setPesona(data || []); setLoadingPesona(false) })
  }, [])

  return (
    <div>
      {/* ================= HERO — video + parallax + Ken Burns + reveal text ================= */}
      <section className="relative h-[560px] flex items-center overflow-hidden">
        <div ref={videoRef} className="absolute inset-0 h-[130%] -top-[15%]">
          <video
            className="w-full h-full object-cover animate-kenburns"
            src="/videos/pantaimoris-hero.mp4"
            poster="/images/pantaimoris-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/20" />

        <div className="relative max-w-6xl mx-auto px-6 w-full text-white text-center">
          <RevealText delay={100}>
            <SectionEyebrow>Eksplorasi Desa Gempolsewu</SectionEyebrow>
          </RevealText>
          <RevealText delay={280} as="h1" className="font-display text-5xl md:text-6xl font-semibold leading-[1.05] max-w-2xl mx-auto">
            Pantai Moris
          </RevealText>
          <RevealText delay={480}>
            <p className="mt-5 max-w-md mx-auto text-white/80">
              Ketenangan pesisir utara dan pesona muara Kali Kuto yang memikat hati.
              Sebuah pelarian tenang di Desa Gempolsewu.
            </p>
          </RevealText>
          <RevealText delay={680}>
            <div className="mt-8 flex gap-3 justify-center">
              <Link to="/pesona" className="bg-accent hover:bg-accent-dark transition-colors text-white text-sm font-medium px-6 py-3 rounded-full">
                Jelajahi Sekarang →
              </Link>
            </div>
          </RevealText>
        </div>
      </section>

      {/* ================= PESONA ================= */}
      <section className="relative overflow-hidden max-w-6xl mx-auto px-6 py-20">
        <BlobDecor variant="accent" position="top-right" />
        <BlobDecor variant="teal" position="bottom-left" size={340} />

        <div className="relative z-10">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="font-display text-3xl font-semibold">Pesona Yang Tak Terlupakan</h2>
                <p className="text-ink/60 mt-2 max-w-md">Dari pertemuan air tawar muara hingga deburan ombak tenang pesisir utara.</p>
              </div>
              <Link to="/pesona" className="text-accent text-sm font-medium underline underline-offset-4 whitespace-nowrap">
                Lihat Semua Pesona
              </Link>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-5">
            {loadingPesona && (
              <>
                <Skeleton className="h-[340px] rounded-2xl" />
                <Skeleton className="h-[340px] rounded-2xl" />
                <Skeleton className="h-[260px] rounded-2xl" />
                <Skeleton className="h-[260px] rounded-2xl" />
              </>
            )}
            {pesona.map((item, i) => (
              <FadeIn key={item.id} delay={i * 100}>
                <TiltCard className={'relative rounded-2xl overflow-hidden ' + (i < 2 ? 'h-[340px]' : 'h-[260px]')}>
                  {item.gambar_url ? (
                    <img src={item.gambar_url} alt={item.judul} className="absolute inset-0 w-full h-full object-cover" />
                  ) : (
                    <PhotoBlock className="absolute inset-0 rounded-none" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  {item.label && (
                    <span className="absolute top-4 left-4 text-[11px] tracking-wide bg-white/90 text-ink px-2 py-1 rounded">{item.label}</span>
                  )}
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <h3 className={'font-display font-semibold ' + (i < 2 ? 'text-xl' : 'text-lg')}>{item.judul}</h3>
                    <p className="text-sm text-white/80 mt-1">{item.deskripsi}</p>
                  </div>
                </TiltCard>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider color="#0f4c75" />

      {/* ================= JELAJAHI AKTIVITAS — background ombak 3D (Vanta.js) ================= */}
      <section className="relative overflow-hidden py-20">
        <Suspense fallback={<div className="absolute inset-0 bg-[#0f4c75]" />}>
          <VantaWaves />
        </Suspense>
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeIn>
            <SectionEyebrow>Jelajahi</SectionEyebrow>
            <h2 className="font-display text-3xl font-semibold mb-2 text-white">Aktivitas di Pantai Moris</h2>
            <p className="text-white/70 mb-10 max-w-md">Klik kartu di bawah untuk melihat lebih dekat tiap aktivitasnya. Coba gerakkan kursor di area ini juga.</p>
          </FadeIn>
          <FadeIn delay={150}>
            <ActivityCarousel items={AKTIVITAS} />
          </FadeIn>
        </div>
      </section>

      <WaveDivider color="#F5F7FB" flip />

      {/* ================= KABAR DARI PESISIR ================= */}
      <section>
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-[1fr_1.6fr] gap-12">
          <FadeIn>
            <div>
              <h2 className="font-display text-3xl font-semibold leading-tight">Kabar<br />Dari Pesisir</h2>
              <p className="text-ink/60 mt-4 max-w-xs">Ikuti perkembangan terbaru dan cerita inspiratif dari Pokdarwis Pantai Moris.</p>
              <Link
                to="/kabar"
                className="mt-6 inline-flex items-center gap-2 border border-ink/20 rounded-full pl-2 pr-4 py-2 text-sm font-medium hover:border-accent hover:text-accent transition-colors"
              >
                <span className="w-7 h-7 rounded-full border border-current flex items-center justify-center">→</span>
                Arsip Berita
              </Link>
            </div>
          </FadeIn>

          <div className="divide-y divide-ink/10">
            {loadingKabar && (
              <div className="space-y-6 py-6">
                <Skeleton className="h-20 rounded-2xl" />
                <Skeleton className="h-20 rounded-2xl" />
              </div>
            )}
            {!loadingKabar && kabar.length === 0 && (
              <p className="text-sm text-ink/50 py-6">Belum ada berita. Tambahkan lewat halaman Admin.</p>
            )}
            {kabar.map((item, i) => (
              <FadeIn key={item.id} delay={i * 100}>
                <Link to={`/kabar/${item.slug}`} className="flex gap-4 py-6 group">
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
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}