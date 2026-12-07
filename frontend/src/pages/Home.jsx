import { useCallback, useEffect, useRef, useState, lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useParallax } from '../lib/useParallax'
import { usePageMeta } from '../lib/usePageMeta'
import { formatTanggalID } from '../lib/helpers'
import PhotoBlock from '../components/PhotoBlock'
import SectionEyebrow from '../components/SectionEyebrow'
import FadeIn from '../components/FadeIn'
import RevealText from '../components/RevealText'
import ActivityStage3D from '../components/ActivityStage3D'
import BentoPesona3D from '../components/BentoPesona3D'
import CoastalFilmstrip from '../components/CoastalFilmstrip'
import InteractiveCoastMap from '../components/InteractiveCoastMap'
import TimeOfDayGuide from '../components/TimeOfDayGuide'
import LiveCoastWeather from '../components/LiveCoastWeather'
import BlobDecor from '../components/BlobDecor'
import WaveDivider from '../components/WaveDivider'
import Skeleton from '../components/Skeleton'
import ErrorBoundary from '../components/ErrorBoundary'
import CoastalOrnament3D from '../components/CoastalOrnament3D'
import { IconPin } from '../components/Icons'

// Shader Laut 3D HD (Three.js GLSL) dipra-muat saat idle agar tidak macet saat di-scroll
const loadOceanModule = () => import('../components/RealisticOcean')
const RealisticOcean = lazy(loadOceanModule)

const AKTIVITAS = [
  {
    judul: 'Susur Pesisir Utara',
    deskripsi: 'Berjalan santai di garis pantai yang landai, cocok untuk pagi maupun sore hari.',
    gambar_url: '/images/aktivitas-susur-pesisir.jpg'
  },
  {
    judul: 'Melihat Dua Mercusuar',
    deskripsi: 'Landmark khas kawasan, penanda arah bagi nelayan menuju muara sejak dulu.',
    gambar_url: '/images/aktivitas-mercusuar.jpg'
  },
  {
    judul: 'Spot Foto "I Love MORIS"',
    deskripsi: 'Ikon foto berbahan ecobrick hasil karya warga dan Pokdarwis Tawang Laut.',
    gambar_url: '/images/aktivitas-spot-foto.jpg'
  },
  {
    judul: 'Gugur Gunung Green Action',
    deskripsi: 'Ikut kerja bakti rutin menjaga kebersihan kawasan pesisir bersama warga.',
    gambar_url: '/images/aktivitas-green-action.jpg'
  },
  {
    judul: 'Penanaman Cemara Laut',
    deskripsi: 'Lihat langsung program penghijauan sabuk hijau pesisir yang terus berjalan.',
    gambar_url: '/images/aktivitas-cemara-laut.jpg'
  }
]

const OceanFallback = (
  <div className="absolute inset-0 bg-gradient-to-b from-[#0c5482] via-[#0a869e] to-[#054a66]" />
)

export default function Home() {
  usePageMeta({
    description:
      'Wisata Pantai Moris (Pantai Moro Istimewa) di Desa Gempolsewu, Kecamatan Rowosari, Kabupaten Kendal — ketenangan pesisir utara, muara Kali Kuto, dan geowisata.'
  })

  const [kabar, setKabar] = useState([])
  const [pesona, setPesona] = useState([])
  const [loadingPesona, setLoadingPesona] = useState(true)
  const [loadingKabar, setLoadingKabar] = useState(true)
  const [errorPesona, setErrorPesona] = useState(false)
  const [errorKabar, setErrorKabar] = useState(false)
  const [loadOcean, setLoadOcean] = useState(false)

  const videoRef = useRef(null)
  const aktivitasSectionRef = useRef(null)
  useParallax(videoRef, 0.25)

  const fetchPesona = useCallback(() => {
    setLoadingPesona(true)
    setErrorPesona(false)
    supabase
      .from('pesona')
      .select('*')
      .order('urutan')
      .limit(4)
      .then(({ data, error }) => {
        if (error) {
          setErrorPesona(true)
        } else {
          setPesona(data || [])
        }
        setLoadingPesona(false)
      })
  }, [])

  const fetchKabar = useCallback(() => {
    setLoadingKabar(true)
    setErrorKabar(false)
    supabase
      .from('kabar')
      .select('*')
      .eq('published', true)
      .order('tanggal', { ascending: false })
      .limit(3)
      .then(({ data, error }) => {
        if (error) {
          setErrorKabar(true)
        } else {
          setKabar(data || [])
        }
        setLoadingKabar(false)
      })
  }, [])

  useEffect(() => {
    fetchPesona()
    fetchKabar()
  }, [fetchPesona, fetchKabar])

  useEffect(() => {
    const el = aktivitasSectionRef.current
    if (!el || loadOcean) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadOcean(true)
          observer.disconnect()
        }
      },
      { rootMargin: '650px 0px' }
    )
    observer.observe(el)

    // Pre-fetch bundle Three.js diam-diam saat idle setelah Hero ter-render
    const idleCb =
      typeof window.requestIdleCallback === 'function'
        ? window.requestIdleCallback(() => loadOceanModule(), { timeout: 2000 })
        : setTimeout(() => loadOceanModule(), 1100)

    return () => {
      observer.disconnect()
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleCb)
      else clearTimeout(idleCb)
    }
  }, [loadOcean])

  return (
    <div className="overflow-x-clip">
      {/* ================= HERO — pintu utama Pantai Moris + cuaca live & tepian ombak ================= */}
      <section className="relative min-h-[min(95dvh,780px)] flex flex-col justify-between overflow-hidden pt-24 pb-0">
        <div ref={videoRef} className="absolute inset-0 h-[130%] -top-[15%]">
          <video
            className="w-full h-full object-cover"
            src="/videos/pantaimoris-hero.mp4"
            poster="/images/pantaimoris-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
        {/* Atmosfer cahaya pantai: biru laut dalam di tepian, hangat senja di balik judul */}
        <div className="absolute inset-0 bg-[#05182b]/32" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 50% at 50% 45%, rgba(227,111,44,0.20), rgba(25,188,196,0.12) 48%, transparent 74%)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#041425]/65 via-transparent to-[#051d36]/85" />

        <div aria-hidden="true" className="h-3" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full text-white text-center my-auto py-8">
          <RevealText delay={80}>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#071f36]/84 border border-cyan-300/35 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-200 shadow-lg mb-5">
              <IconPin className="w-3.5 h-3.5 text-accent" />
              Eksplorasi Desa Gempolsewu · Rowosari, Kendal
            </span>
          </RevealText>

          <RevealText delay={200} as="h1" className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-semibold leading-[1.03] max-w-3xl mx-auto [text-shadow:0_6px_26px_rgba(3,16,32,0.55)]">
            Pantai Moris
          </RevealText>

          {/* Ornamen garis gelombang tipis khas pesisir */}
          <RevealText delay={280}>
            <div className="mt-4 flex items-center justify-center gap-3 text-cyan-200/80" aria-hidden="true">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-cyan-300/70" />
              <svg className="w-8 h-3" viewBox="0 0 36 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M2 6c4-4 8-4 12 0s8 4 12 0 6-3 8 0" />
              </svg>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-cyan-300/70" />
            </div>
          </RevealText>

          <RevealText delay={360}>
            <p className="mt-4 max-w-xl mx-auto text-white/95 text-base md:text-lg leading-relaxed [text-shadow:0_2px_10px_rgba(3,16,32,0.45)]">
              Ketenangan pesisir utara dan pesona muara Kali Kuto yang memikat hati.
              Sebuah pelarian tenang di Desa Gempolsewu, Kendal.
            </p>
          </RevealText>

          <RevealText delay={490}>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <Link
                to="/pesona"
                className="bg-accent hover:bg-accent-dark transition-all text-white text-sm font-medium px-6 py-3 rounded-full shadow-[0_12px_28px_-6px_rgba(227,111,44,0.65)] hover:-translate-y-0.5"
              >
                Jelajahi Sekarang →
              </Link>
              <a
                href="#peta-kawasan"
                className="bg-[#08243f]/84 hover:bg-[#0b3154]/92 border border-cyan-200/35 transition-all text-white text-sm font-medium px-6 py-3 rounded-full"
              >
                Peta Spot Pesisir
              </a>
              <Link
                to="/galeri"
                className="bg-[#071f36]/78 hover:bg-[#0b2f52]/88 border border-white/25 transition-all text-white/95 text-sm font-medium px-5 py-3 rounded-full"
              >
                Galeri Wisata
              </Link>
            </div>
          </RevealText>
        </div>

        {/* Bar bawah Hero: Cuaca & Ombak Live + Kartu Pratinjau Spot Kilat */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full pb-6 flex flex-col lg:flex-row items-center justify-between gap-4">
          <LiveCoastWeather />

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {[
              { img: '/images/pantaimoris.jpg', label: 'Muara Kali Kuto' },
              { img: '/images/aktivitas-mercusuar.jpg', label: 'Dua Mercusuar' },
              { img: '/images/aktivitas-cemara-laut.jpg', label: 'Cemara Laut' }
            ].map((spot) => (
              <Link
                key={spot.label}
                to="/pesona"
                className="group inline-flex items-center gap-2 rounded-full bg-[#071f36]/86 hover:bg-accent border border-cyan-300/25 hover:border-accent pl-1.5 pr-3.5 py-1 text-xs text-white/90 transition-colors shadow-md"
              >
                <img
                  src={spot.img}
                  alt={spot.label}
                  decoding="async"
                  width="24"
                  height="24"
                  className="w-6 h-6 rounded-full object-cover ring-1 ring-white/40"
                />
                <span className="font-medium whitespace-nowrap">{spot.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Tepian ombak alami di kaki Hero */}
        <div className="relative z-20 mt-2">
          <WaveDivider
            color="#F5F7FB"
            layerColor="rgba(255, 255, 255, 0.38)"
            backColor="rgba(93, 226, 230, 0.28)"
          />
        </div>
      </section>

      {/* ================= PESONA — BENTO 3D ASIMETRIS BERNUANSA LAUT ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sand via-[#eaf3f8] to-sand">
        {/* Garis kontur topografi pesisir super halus di latar */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 500"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full text-[#0c5482] opacity-[0.045]"
        >
          <path d="M0,160 C320,80 620,250 960,150 C1220,75 1350,140 1440,120" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M0,260 C380,180 680,340 1020,240 C1240,175 1360,220 1440,210" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M0,370 C400,290 740,420 1080,340 C1280,290 1370,320 1440,310" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        <BlobDecor variant="accent" position="top-right" />
        <BlobDecor variant="teal" position="bottom-left" size={360} />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
              <div className="flex items-center gap-4">
                <CoastalOrnament3D
                  src="/images/ornament-shell-3d.webp"
                  sizeClass="w-16 h-16 sm:w-20 sm:h-20"
                />
                <div>
                  <SectionEyebrow>Daya Tarik Utama</SectionEyebrow>
                  <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">Pesona Yang Tak Terlupakan</h2>
                  <p className="text-ink/70 mt-2 max-w-md">
                    Dari pertemuan air tawar muara hingga deburan ombak tenang pesisir utara.
                  </p>
                </div>
              </div>
              <Link
                to="/pesona"
                className="inline-flex items-center gap-2 self-start md:self-auto bg-white hover:bg-navy text-navy hover:text-white border border-[#0c5482]/25 hover:border-navy rounded-full px-5 py-2.5 text-sm font-medium shadow-sm transition-colors whitespace-nowrap"
              >
                <span>Lihat Semua Pesona</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </FadeIn>

          {errorPesona ? (
            <div className="bg-white rounded-2xl border border-ink/10 p-8 text-center">
              <p className="text-sm text-ink/70 mb-4">Gagal memuat daftar pesona. Periksa koneksi internet Anda.</p>
              <button
                type="button"
                onClick={fetchPesona}
                className="bg-accent hover:bg-accent-dark text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
              >
                Coba Lagi
              </button>
            </div>
          ) : (
            <BentoPesona3D items={pesona} loading={loadingPesona} />
          )}
        </div>
      </section>

      {/* ================= JELAJAHI AKTIVITAS — PANGGUNG LAUT 3D HD BIRU TOSKA ================= */}
      <section ref={aktivitasSectionRef} className="relative overflow-hidden">
        {loadOcean ? (
          <ErrorBoundary fallback={OceanFallback}>
            <Suspense fallback={OceanFallback}>
              <RealisticOcean />
            </Suspense>
          </ErrorBoundary>
        ) : (
          OceanFallback
        )}

        {/* Scrim halus di area teks atas agar keterbacaan tetap tajam di atas langit cerah */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#073b5c]/80 via-[#073b5c]/35 to-transparent z-[5]"
        />

        {/* Gelombang pembatas atas (transparan memperlihatkan langit laut 3D di bawahnya) */}
        <div className="relative z-20">
          <WaveDivider
            color="#F5F7FB"
            layerColor="rgba(255, 255, 255, 0.22)"
            backColor="rgba(25, 188, 196, 0.18)"
            flip
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-14 md:py-20">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
              <div className="flex items-center gap-4">
                <CoastalOrnament3D
                  src="/images/ornament-lighthouse-3d.webp"
                  sizeClass="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
                />
                <div>
                  <span className="inline-block text-xs font-semibold tracking-[0.18em] uppercase text-cyan-200 mb-2">
                    Jelajahi Pengalaman
                  </span>
                  <h2 className="font-display text-3xl md:text-4xl font-semibold text-white [text-shadow:0_2px_10px_rgba(3,16,32,0.4)]">
                    Aktivitas di Pantai Moris
                  </h2>
                  <p className="text-white/85 mt-2 max-w-lg text-sm md:text-base">
                    Gerakkan kursor untuk merasakan alunan ombak biru toska Laut Jawa, lalu pilih kartu aktivitas di bawah ini.
                  </p>
                </div>
              </div>
              <Link
                to="/pesona/sejarah-geologi"
                className="self-start md:self-auto bg-[#072a45]/85 hover:bg-[#0b3b60] border border-white/25 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors whitespace-nowrap"
              >
                Jelajahi Sejarah Geologi →
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={120}>
            <ActivityStage3D items={AKTIVITAS} />
          </FadeIn>
        </div>

        {/* Gelombang pembatas bawah (ombak 3D HD mengintip di balik tepi buih semi-transparan) */}
        <div className="relative z-20">
          <WaveDivider
            color="#F5F7FB"
            layerColor="rgba(255, 255, 255, 0.34)"
            backColor="rgba(25, 188, 196, 0.25)"
          />
        </div>
      </section>

      {/* ================= PETA EKSPLORASI SPOT PESISIR ================= */}
      <section id="peta-kawasan" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-16">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <SectionEyebrow>Navigasi Kawasan</SectionEyebrow>
              <h2 className="font-display text-3xl md:text-4xl font-semibold">Peta Spot Pantai Moris</h2>
              <p className="text-ink/65 mt-2 max-w-lg">
                Kenali tata letak kawasan hilir muara Kali Kuto hingga sabuk hijau cemara laut sebelum Anda tiba di lokasi.
              </p>
            </div>
            <CoastalOrnament3D
              src="/images/ornament-compass-3d.webp"
              sizeClass="w-16 h-16 sm:w-20 sm:h-20"
            />
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <InteractiveCoastMap />
        </FadeIn>
      </section>

      {/* ================= PITA MOMEN PESISIR ================= */}
      <CoastalFilmstrip />

      {/* ================= PANDUAN KUNJUNGAN INTERAKTIF (PAGI / SIANG / SENJA) ================= */}
      <section id="panduan-kunjungan" className="bg-[#EEF1F9] border-b border-ink/5 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <FadeIn>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <SectionEyebrow>Rencanakan Perjalanan</SectionEyebrow>
                <h2 className="font-display text-3xl md:text-4xl font-semibold">Panduan Kunjungan</h2>
                <p className="text-ink/65 mt-2 max-w-lg">
                  Pilih waktu kedatangan Anda untuk melihat suasana pesisir dan rekomendasi aktivitas terbaik.
                </p>
              </div>
              <CoastalOrnament3D
                src="/images/ornament-boat-3d.webp"
                sizeClass="w-20 h-20 sm:w-24 sm:h-24"
              />
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <TimeOfDayGuide />
          </FadeIn>
        </div>
      </section>

      {/* ================= KABAR DARI PESISIR — FEATURED + LIST ================= */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <SectionEyebrow>Warta Terkini</SectionEyebrow>
              <h2 className="font-display text-3xl md:text-4xl font-semibold">Kabar Dari Pesisir</h2>
              <p className="text-ink/60 mt-2 max-w-md">
                Ikuti perkembangan terbaru dan cerita inspiratif dari Pokdarwis Tawang Laut.
              </p>
            </div>
            <Link
              to="/kabar"
              className="inline-flex items-center gap-2 border border-ink/20 rounded-full pl-2 pr-4 py-2 text-sm font-medium hover:border-accent hover:text-accent transition-colors self-start md:self-auto"
            >
              <span className="w-7 h-7 rounded-full border border-current flex items-center justify-center">→</span>
              Arsip Berita
            </Link>
          </div>
        </FadeIn>

        {loadingKabar && (
          <div className="grid md:grid-cols-12 gap-6">
            <Skeleton className="md:col-span-7 h-[320px] rounded-[26px]" />
            <div className="md:col-span-5 space-y-4">
              <Skeleton className="h-[150px] rounded-[22px]" />
              <Skeleton className="h-[150px] rounded-[22px]" />
            </div>
          </div>
        )}
        {!loadingKabar && errorKabar && (
          <div className="bg-white rounded-2xl border border-ink/10 p-8 text-center">
            <p className="text-sm text-ink/70 mb-3">Gagal memuat berita terbaru.</p>
            <button
              type="button"
              onClick={fetchKabar}
              className="bg-accent hover:bg-accent-dark text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
            >
              Coba Lagi
            </button>
          </div>
        )}
        {!loadingKabar && !errorKabar && kabar.length === 0 && (
          <p className="text-sm text-ink/50 py-6">Belum ada berita terbaru saat ini.</p>
        )}
        {!loadingKabar && !errorKabar && kabar.length > 0 && (() => {
          const [leadKabar, ...sideKabar] = kabar
          return (
            <div className="grid md:grid-cols-12 gap-6 items-stretch">
              <FadeIn className={sideKabar.length > 0 ? 'md:col-span-7' : 'md:col-span-12'}>
                <Link
                  to={`/kabar/${leadKabar.slug}`}
                  className="group block h-full rounded-[26px] p-1.5 bg-white ring-1 ring-ink/10 shadow-[0_22px_50px_-24px_rgba(16,27,49,0.2)]"
                >
                  <div className="relative h-full min-h-[300px] md:min-h-[340px] rounded-[20px] overflow-hidden bg-navy">
                    {leadKabar.gambar_url ? (
                      <img
                        src={leadKabar.gambar_url}
                        alt={leadKabar.judul}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <PhotoBlock className="absolute inset-0 rounded-none" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent" />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider bg-accent text-white px-3 py-1 rounded-full">
                        {leadKabar.kategori}
                      </span>
                      <span className="text-[11px] font-medium bg-black/65 text-white/95 px-3 py-1 rounded-full">
                        {formatTanggalID(leadKabar.tanggal)}
                      </span>
                    </div>
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <h3 className="font-display text-2xl md:text-3xl font-semibold leading-snug group-hover:text-cyan-200 transition-colors">
                        {leadKabar.judul}
                      </h3>
                      <p className="text-sm text-white/80 mt-2 line-clamp-2 max-w-xl">
                        {leadKabar.ringkasan}
                      </p>
                    </div>
                  </div>
                </Link>
              </FadeIn>

              {sideKabar.length > 0 && (
                <div className="md:col-span-5 flex flex-col gap-5">
                  {sideKabar.map((item, i) => (
                    <FadeIn key={item.id} delay={(i + 1) * 90} className="flex-1">
                      <Link
                        to={`/kabar/${item.slug}`}
                        className="group h-full flex gap-4 rounded-[22px] p-4 bg-white ring-1 ring-ink/10 shadow-[0_14px_34px_-22px_rgba(16,27,49,0.18)] hover:ring-accent/40 transition-all items-center"
                      >
                        {item.gambar_url ? (
                          <img
                            src={item.gambar_url}
                            alt={item.judul}
                            loading="lazy"
                            decoding="async"
                            className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-2xl object-cover"
                          />
                        ) : (
                          <PhotoBlock className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-2xl" />
                        )}
                        <div className="min-w-0">
                          <div className="text-xs text-accent font-semibold mb-1">
                            {item.kategori} · {formatTanggalID(item.tanggal)}
                          </div>
                          <h3 className="font-display text-base sm:text-lg font-semibold text-ink group-hover:text-accent transition-colors leading-snug line-clamp-2">
                            {item.judul}
                          </h3>
                          <p className="text-xs sm:text-sm text-ink/60 mt-1 line-clamp-2">
                            {item.ringkasan}
                          </p>
                        </div>
                      </Link>
                    </FadeIn>
                  ))}
                </div>
              )}
            </div>
          )
        })()}
      </section>
    </div>
  )
}
