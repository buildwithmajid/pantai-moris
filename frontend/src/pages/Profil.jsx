import { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionEyebrow from '../components/SectionEyebrow'
import FadeIn from '../components/FadeIn'
import AnimatedCounter from '../components/AnimatedCounter'
import BlobDecor from '../components/BlobDecor'
import PageHero from '../components/PageHero'
import WaveDivider from '../components/WaveDivider'
import TiltCard from '../components/TiltCard'
import CoastalOrnament3D from '../components/CoastalOrnament3D'
import {
  IconAward,
  IconCompass,
  IconLeaf,
  IconPin,
  IconSparkles,
  IconUsers,
  IconWaves
} from '../components/Icons'
import { usePageMeta } from '../lib/usePageMeta'

const MISI = [
  'Membangun kelembagaan Pokdarwis yang solid, terstruktur, dan berkelanjutan.',
  'Meningkatkan kapasitas dan kompetensi pengelola dalam manajemen kepariwisataan.',
  'Mengembangkan dan menjaga kelestarian lingkungan kawasan wisata pesisir.',
  'Memperkuat kolaborasi dengan masyarakat, UMKM, dan pemangku kepentingan terkait.',
  'Menghadirkan pelayanan wisata yang berkualitas dan berdampak bagi kesejahteraan masyarakat sekitar.'
]

const NILAI = [
  {
    judul: 'Gotong Royong',
    teks: 'Pengelolaan kawasan wisata pesisir membutuhkan keterlibatan bersama antarwarga, tanpa memandang besar kecilnya kontribusi.',
    Icon: IconUsers
  },
  {
    judul: 'Kepedulian Lingkungan',
    teks: 'Kesadaran menjaga kebersihan dan kelestarian ekosistem pesisir, mengingat kawasan ini rentan terhadap sampah kiriman dari muara Kali Kuto.',
    Icon: IconLeaf
  },
  {
    judul: 'Profesionalisme Pelayanan',
    teks: 'Keterbukaan informasi terkait fasilitas dan biaya, serta konsistensi menjaga kualitas layanan bagi wisatawan.',
    Icon: IconAward
  },
  {
    judul: 'Kreatif dan Adaptif',
    teks: 'Terus berinovasi dalam pengembangan atraksi wisata dan pemanfaatan media digital untuk promosi.',
    Icon: IconSparkles
  }
]

const BUDAYA = [
  {
    judul: 'Musyawarah Mufakat',
    teks: 'Cara pengambilan keputusan dalam menentukan arah program kerja maupun menyelesaikan persoalan internal.',
    Icon: IconCompass
  },
  {
    judul: 'Apresiasi & Evaluasi Berkala',
    teks: 'Saling menghargai kontribusi anggota, sekaligus mengevaluasi kinerja program kerja secara berkala.',
    Icon: IconAward
  },
  {
    judul: 'Keterbukaan Informasi',
    teks: 'Transparansi pengelolaan keuangan hasil retribusi wisata dan keterbukaan terhadap masukan dari berbagai pihak.',
    Icon: IconWaves
  }
]

const PENGURUS_INTI = [
  { jabatan: 'Penanggung Jawab', nama: 'Kepala Desa Gempolsewu' },
  { jabatan: 'Ketua', nama: 'Sofyan' },
  { jabatan: 'Sekretaris', nama: 'Siti Kunarni' },
  { jabatan: 'Bendahara', nama: 'Warto' }
]

const BIDANG = [
  { nama: 'Bidang Kebersihan dan Keindahan', koordinator: 'Slamet Rismanto', anggota: ['Turaman', 'Junarto', 'Jumarso', 'Supardi'] },
  { nama: 'Bidang Keamanan dan Ketertiban', koordinator: 'Suprayitno', anggota: ['Hartoko', 'Suhadi', 'Santo', 'Nur Alim'] },
  { nama: 'Bidang Pengembangan dan Daya Tarik Wisata', koordinator: 'Sulyati', anggota: ['Utari', 'Nunuk Mujiana', 'Sriyati'] },
  { nama: 'Bidang Hubungan Masyarakat', koordinator: 'Kundardi', anggota: ['Tumari', 'Darwanto', 'Suyatno'] },
  { nama: 'Bidang Media dan Informasi', koordinator: 'Nizar Faisal Turiqza', anggota: ['Hariyadi Wibowo', 'Unzhakiyah Warisul Ditsy'] }
]

export default function Profil() {
  usePageMeta({
    title: 'Profil Pokdarwis Tawang Laut',
    description:
      'Profil Desa Gempolsewu, visi misi, nilai budaya kerja, dan struktur kepengurusan Pokdarwis Tawang Laut pengelola Pantai Moris.'
  })

  const [pedomanTab, setPedomanTab] = useState('semua')
  const [activeBidang, setActiveBidang] = useState('semua')

  const displayedBidang = activeBidang === 'semua'
    ? BIDANG
    : BIDANG.filter((b) => b.nama === activeBidang)

  return (
    <div className="overflow-x-clip">
      <PageHero
        eyebrow="Profil Kelembagaan"
        title="Kelompok Sadar Wisata Tawang Laut"
        subtitle="Mengenal lebih dekat pengelola kawasan wisata Pantai Moris, Desa Gempolsewu."
        image="/images/pantaimoris.jpg"
      />

      {/* Sekilas Desa Gempolsewu + Kartu Emblem 3D */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-12 gap-12 items-center">
        <FadeIn className="lg:col-span-6">
          <SectionEyebrow>Sekilas Tentang Kami</SectionEyebrow>
          <h2 className="font-display text-3xl md:text-4xl font-semibold leading-tight text-ink">
            Desa Pesisir Gempolsewu
          </h2>
          <div className="w-16 h-1 rounded-full bg-gradient-to-r from-accent to-[#19bcc4] my-6" />
          <p className="text-ink/75 leading-relaxed text-[15.5px]">
            Desa Gempolsewu adalah desa pesisir di Kecamatan Rowosari, Kabupaten Kendal, dengan
            luas wilayah 474 ha dan sekitar 13.239 jiwa penduduk. Desa ini memiliki dua kawasan
            pantai, yaitu Pantai Moro Indah (Morin) dan Pantai Moro Istimewa (Moris). Pantai Moris
            terletak di sisi hilir barat muara Sungai Kali Kuto, berdekatan dengan Tempat
            Pelelangan Ikan (TPI) Tawang, dan dikenali lewat dua mercusuar yang menjadi ciri khas
            kawasannya.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {['Kec. Rowosari, Kendal', 'Hilir Barat Kali Kuto', 'Kawasan TPI Tawang & Dua Mercusuar'].map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-navy/80 bg-mist border border-ink/10 px-3.5 py-1.5 rounded-full"
              >
                <IconPin className="w-3.5 h-3.5 text-accent" />
                {tag}
              </span>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={150} className="lg:col-span-6">
          <div className="relative rounded-[28px] p-2 bg-white ring-1 ring-ink/10 shadow-[0_24px_56px_-24px_rgba(16,27,49,0.28)]">
            <TiltCard maxTilt={5} className="relative rounded-[22px] overflow-hidden bg-gradient-to-br from-[#e6f3f8] via-[#f4f8fb] to-[#fdf1e8]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(25,188,196,0.2), transparent 70%)' }}
              />
              <div className="relative px-8 pt-10 pb-8 flex flex-col items-center">
                <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-white p-4 ring-4 ring-white/90 shadow-[0_18px_40px_-14px_rgba(11,34,57,0.28)] flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/logo.png"
                    alt="Logo Pokdarwis Tawang Laut"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="mt-8 w-full rounded-2xl bg-[#0B2239] text-white px-6 py-5 border border-white/10 shadow-lg">
                  <p className="font-display text-lg md:text-xl italic text-white leading-snug">
                    "Keindahan Pesisir, Kebanggaan Desa"
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#5de2e6] mt-2 font-semibold">
                    Tagline Pokdarwis Tawang Laut
                  </p>
                </div>
              </div>
            </TiltCard>
          </div>
        </FadeIn>
      </section>

      {/* Tentang Pokdarwis & Statistik Kuantitatif */}
      <section className="relative overflow-hidden bg-gradient-to-b from-mist/70 to-sand border-y border-ink/5">
        <BlobDecor variant="accent" position="top-right" size={360} />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-12 gap-12 items-center">
          <FadeIn className="lg:col-span-7">
            <SectionEyebrow>Legalitas &amp; Komitmen</SectionEyebrow>
            <h2 className="font-display text-3xl font-semibold mb-5 text-ink">
              Tentang Pokdarwis Tawang Laut
            </h2>
            <p className="text-ink/75 leading-relaxed mb-4">
              Kelompok Sadar Wisata (Pokdarwis) Tawang Laut dibentuk melalui musyawarah warga
              Desa Gempolsewu sebagai wadah bagi masyarakat dalam mengelola dan mengembangkan
              potensi wisata pesisir Pantai Moris secara mandiri dan berkelanjutan.
            </p>
            <p className="text-ink/75 leading-relaxed">
              Kepengurusan disahkan melalui Musyawarah Pembentukan Pengurus pada 5 Agustus 2026
              di Balai Desa Gempolsewu, dengan dasar hukum Surat Keputusan Kepala Desa Gempolsewu.
              Kepengurusan ini selanjutnya diusulkan kepada Dinas Kepemudaan, Olahraga, dan
              Pariwisata Kabupaten Kendal untuk mendapatkan pengesahan dan legalitas resmi.
            </p>
          </FadeIn>

          <FadeIn delay={150} className="lg:col-span-5 space-y-5">
            <div className="rounded-[24px] p-1.5 bg-white ring-1 ring-ink/10 shadow-[0_18px_40px_-20px_rgba(16,27,49,0.2)]">
              <div className="rounded-[18px] bg-gradient-to-br from-[#0B2239] to-[#133b5c] text-white p-6">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5de2e6]">
                    Dasar &amp; Masa Bakti
                  </span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/10 text-white/90 border border-white/15">
                    5 Agustus 2026
                  </span>
                </div>
                <p className="font-display text-xl leading-snug text-white/95">
                  Masa bakti kepengurusan berlaku selama 5 tahun, dengan Kepala Desa Gempolsewu
                  sebagai Penanggung Jawab.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white p-5 ring-1 ring-ink/10 shadow-sm">
                <div className="font-display text-3xl md:text-4xl font-semibold text-navy">
                  <AnimatedCounter value={474} suffix=" Ha" />
                </div>
                <div className="text-xs text-ink/60 mt-1.5 font-medium">Luas Desa Gempolsewu</div>
              </div>
              <div className="rounded-2xl bg-white p-5 ring-1 ring-ink/10 shadow-sm">
                <div className="font-display text-3xl md:text-4xl font-semibold text-accent">
                  <AnimatedCounter value={50} suffix="+" />
                </div>
                <div className="text-xs text-ink/60 mt-1.5 font-medium">Bibit Cemara Laut Ditanam</div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Panggung Laut Dalam: Visi & Misi */}
      <div>
        <WaveDivider
          color="#0A1E34"
          layerColor="rgba(25, 188, 196, 0.25)"
          backColor="rgba(12, 84, 130, 0.14)"
        />
        <section className="relative bg-[#0A1E34] text-white py-20 md:py-24 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(25,188,196,0.16), transparent 70%)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-1/5 w-[380px] h-[380px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(227,111,44,0.13), transparent 70%)' }}
          />

          <div className="relative z-10 max-w-6xl mx-auto px-6">
            <FadeIn className="text-center max-w-2xl mx-auto mb-12">
              <SectionEyebrow>Arah &amp; Tujuan</SectionEyebrow>
              <h2 className="font-display text-3xl md:text-4xl font-semibold">Visi &amp; Misi</h2>
            </FadeIn>

            <FadeIn className="mb-8">
              <div className="rounded-[26px] p-1.5 bg-white/[0.06] ring-1 ring-white/15">
                <div className="rounded-[20px] bg-gradient-to-br from-[#0e2d4a] via-[#103857] to-[#0a233b] p-8 md:p-11 flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-10">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#19bcc4]/15 border border-[#5de2e6]/30 text-[#5de2e6] flex items-center justify-center shrink-0">
                      <IconWaves className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5de2e6] mb-2">
                        Visi Pokdarwis Tawang Laut
                      </div>
                      <blockquote className="font-display text-xl md:text-2xl italic text-white leading-relaxed">
                        "Mewujudkan Pokdarwis Tawang Laut sebagai penggerak wisata pesisir yang berdaya,
                        mandiri, dan berwawasan lingkungan."
                      </blockquote>
                    </div>
                  </div>
                  <CoastalOrnament3D
                    src="/images/ornament-boat-3d.webp"
                    sizeClass="w-20 h-20 md:w-24 md:h-24 self-end md:self-center drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
                  />
                </div>
              </div>
            </FadeIn>

            <div className="grid md:grid-cols-6 gap-5">
              {MISI.map((teks, i) => (
                <FadeIn
                  key={i}
                  delay={i * 70}
                  className={i < 2 ? 'md:col-span-3' : 'md:col-span-2'}
                >
                  <div className="h-full rounded-2xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/12 p-6 transition-colors duration-300 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-display text-2xl font-semibold text-[#5de2e6]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="w-8 h-px bg-white/20" />
                    </div>
                    <p className="text-sm text-white/80 leading-relaxed">{teks}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
        <WaveDivider
          color="#0A1E34"
          layerColor="rgba(25, 188, 196, 0.25)"
          backColor="rgba(12, 84, 130, 0.14)"
          flip
        />
      </div>

      {/* Nilai & Budaya Kerja dengan Pengalih Interaktif */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <SectionEyebrow>Pedoman Kerja</SectionEyebrow>
            <h2 className="font-display text-3xl font-semibold text-ink">Nilai &amp; Budaya Kerja</h2>
          </div>

          <div className="inline-flex p-1 rounded-full bg-mist border border-ink/10 self-start md:self-auto" role="tablist" aria-label="Filter Nilai dan Budaya">
            {[
              { id: 'semua', label: 'Semua' },
              { id: 'nilai', label: 'Nilai Utama (4)' },
              { id: 'budaya', label: 'Budaya Kerja (3)' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={pedomanTab === tab.id}
                onClick={() => setPedomanTab(tab.id)}
                className={
                  'px-4 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all ' +
                  (pedomanTab === tab.id
                    ? 'bg-navy text-white shadow-sm'
                    : 'text-ink/65 hover:text-ink')
                }
              >
                {tab.label}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className={pedomanTab === 'semua' ? 'grid lg:grid-cols-2 gap-10' : 'max-w-3xl'}>
          {(pedomanTab === 'semua' || pedomanTab === 'nilai') && (
            <FadeIn>
              <div className="flex items-center gap-2.5 mb-5">
                <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-ink/60">Nilai Pokdarwis</h3>
              </div>
              <div className="grid gap-4">
                {NILAI.map(({ judul, teks, Icon }) => (
                  <div
                    key={judul}
                    className="rounded-2xl bg-white p-5 ring-1 ring-ink/10 shadow-sm hover:shadow-md transition-shadow flex gap-4 items-start"
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-display text-lg font-semibold text-ink">{judul}</div>
                      <p className="text-sm text-ink/65 mt-1 leading-relaxed">{teks}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          )}

          {(pedomanTab === 'semua' || pedomanTab === 'budaya') && (
            <FadeIn delay={100}>
              <div className="flex items-center gap-2.5 mb-5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0c5482]" />
                <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-ink/60">Budaya Kerja</h3>
              </div>
              <div className="grid gap-4">
                {BUDAYA.map(({ judul, teks, Icon }) => (
                  <div
                    key={judul}
                    className="rounded-2xl bg-white p-5 ring-1 ring-ink/10 shadow-sm hover:shadow-md transition-shadow flex gap-4 items-start"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0c5482]/10 text-[#0c5482] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-display text-lg font-semibold text-ink">{judul}</div>
                      <p className="text-sm text-ink/65 mt-1 leading-relaxed">{teks}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* Struktur Kepengurusan & Daftar Bidang Interaktif */}
      <section className="bg-mist/60 border-t border-ink/5 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="text-center max-w-2xl mx-auto mb-12">
            <SectionEyebrow>Kelembagaan</SectionEyebrow>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
              Struktur Kepengurusan
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {PENGURUS_INTI.map((p, i) => (
              <FadeIn key={p.jabatan} delay={i * 70}>
                <div className="rounded-[22px] p-1 bg-white ring-1 ring-ink/10 shadow-[0_14px_34px_-20px_rgba(16,27,49,0.22)] h-full">
                  <div className="rounded-[18px] bg-gradient-to-b from-[#f8fbfe] to-white p-6 text-center h-full flex flex-col items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-navy/5 text-navy flex items-center justify-center mb-3">
                      <IconAward className="w-5 h-5" />
                    </div>
                    <div className="text-[11px] text-accent font-semibold uppercase tracking-[0.18em] mb-1.5">
                      {p.jabatan}
                    </div>
                    <div className="font-display text-lg font-semibold text-ink">{p.nama}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="flex gap-2 flex-wrap justify-center mb-8">
            <button
              type="button"
              onClick={() => setActiveBidang('semua')}
              className={
                'px-4 py-1.5 rounded-full text-xs md:text-sm font-medium transition-colors ' +
                (activeBidang === 'semua'
                  ? 'bg-navy text-white'
                  : 'bg-white text-ink/70 border border-ink/10 hover:border-ink/25')
              }
            >
              Semua Bidang ({BIDANG.length})
            </button>
            {BIDANG.map((b) => (
              <button
                key={b.nama}
                type="button"
                onClick={() => setActiveBidang(b.nama)}
                className={
                  'px-4 py-1.5 rounded-full text-xs md:text-sm font-medium transition-colors ' +
                  (activeBidang === b.nama
                    ? 'bg-navy text-white'
                    : 'bg-white text-ink/70 border border-ink/10 hover:border-ink/25')
                }
              >
                {b.nama.replace('Bidang ', '')}
              </button>
            ))}
          </div>

          <div className={displayedBidang.length === 1 ? 'max-w-2xl mx-auto' : 'grid md:grid-cols-2 gap-5'}>
            {displayedBidang.map((b, i) => (
              <FadeIn key={b.nama} delay={i * 50}>
                <div className="rounded-2xl bg-white ring-1 ring-ink/10 p-6 shadow-sm h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <h3 className="font-display text-lg font-semibold text-ink">{b.nama}</h3>
                      <span className="text-[11px] font-semibold text-[#0c5482] bg-[#0c5482]/10 px-2.5 py-1 rounded-full shrink-0">
                        {b.anggota.length + 1} Personel
                      </span>
                    </div>
                    <div className="rounded-xl bg-mist/70 border border-ink/5 px-4 py-2.5 mb-4 text-sm">
                      <span className="text-ink/55 text-xs uppercase tracking-wider font-semibold block">
                        Koordinator
                      </span>
                      <span className="font-semibold text-ink">{b.koordinator}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-ink/45 font-semibold mb-2">
                      Anggota Bidang
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {b.anggota.map((namaAnggota) => (
                        <span
                          key={namaAnggota}
                          className="text-xs text-ink/75 bg-sand border border-ink/10 px-3 py-1 rounded-full"
                        >
                          {namaAnggota}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Banner Penutup 3D */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <FadeIn>
          <div className="rounded-[28px] p-2 bg-white ring-1 ring-ink/10 shadow-[0_24px_60px_-24px_rgba(16,27,49,0.28)]">
            <TiltCard maxTilt={4} className="relative rounded-[22px] overflow-hidden h-[360px] md:h-[420px]">
              <img
                src="/images/aktivitas-susur-pesisir.jpg"
                alt="Panorama pesisir Pantai Moris, Desa Gempolsewu"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071a2e]/85 via-[#0b2a47]/35 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#5de2e6] font-semibold">
                    Pokdarwis Tawang Laut
                  </span>
                  <p className="text-white font-display text-2xl md:text-4xl font-semibold max-w-lg mt-2 leading-tight">
                    Keindahan Pesisir, Kebanggaan Desa.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/pesona"
                    className="bg-accent hover:bg-accent-dark text-white text-sm font-medium px-6 py-3 rounded-full transition-colors"
                  >
                    Jelajahi Pesona
                  </Link>
                  <Link
                    to="/galeri"
                    className="bg-white/15 hover:bg-white/25 text-white border border-white/25 text-sm font-medium px-6 py-3 rounded-full transition-colors"
                  >
                    Lihat Galeri
                  </Link>
                </div>
              </div>
            </TiltCard>
          </div>
        </FadeIn>
      </section>
    </div>
  )
}
