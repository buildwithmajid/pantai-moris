import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import SectionEyebrow from '../components/SectionEyebrow'
import PageHero from '../components/PageHero'
import FadeIn from '../components/FadeIn'
import TiltCard from '../components/TiltCard'
import Lightbox from '../components/Lightbox'
import { IconLayers, IconZoomIn } from '../components/Icons'
import { usePageMeta } from '../lib/usePageMeta'

const FASE = [
  {
    nomor: 1,
    judul: 'Fase Laut Tersier',
    sub: 'Miosen Awal – Pliosen',
    gambar: '/images/geologi-fase-1.jpg',
    paragraf: [
      'Sebelum menjadi daratan, wilayah Gempolsewu merupakan bagian dari cekungan laut Zona Kendeng yang aktif sejak Miosen Awal. Di lingkungan laut dalam hingga laut dangkal (shelf) ini terendapkan Formasi Kerek berupa perselingan batulempung, napal, dan batupasir tufaan gampingan dengan struktur graded bedding khas endapan turbidit (flysch), dengan ketebalan mencapai 1.000–3.000 meter (Putra dkk., 2017; de Genevraye & Samuel, 1972).',
      'Seiring pengangkatan tektonik akibat kompresi Lempeng Indo-Australia, cekungan ini berangsur mendangkal dari lingkungan batial ke neritik (regresi), membentuk Formasi Kalibeng berupa napal abu-abu kehijauan kaya fosil dengan sisipan tuf tipis. Pada bagian atasnya (Anggota Atasangin), formasi ini semakin didominasi pengaruh vulkanik berupa batupasir tufaan dan breksi vulkanik (Putra dkk., 2017).'
    ]
  },
  {
    nomor: 2,
    judul: 'Fase Darat Vulkanik dan Pembentukan Cekungan',
    sub: 'Pliosen – Plistosen',
    gambar: '/images/geologi-fase-2.jpg',
    paragraf: [
      'Laut akhirnya surut sepenuhnya dari wilayah ini seiring meningkatnya aktivitas vulkanisme di pegunungan selatan Kendal. Material vulkaniklastik yang terendapkan secara tidak selaras di atas Formasi Kalibeng membentuk Formasi Damar yang tersusun atas batupasir tufan, konglomerat, dan breksi vulkanik, serta mengandung mineral mafik, felspar, dan kuarsa. Sebagian endapan mengandung fosil vertebrata yang mengindikasikan lingkungan pengendapan non-marin berupa endapan kipas aluvial dan fluviatil dari perbukitan vulkanik selatan (Thanden dkk., 1996, dalam Lumbanbatu, 2009). Formasi Damar inilah yang kemudian menjadi batuan dasar (basement rock) di bawah seluruh dataran pantai Kendal, termasuk Gempolsewu. Hal ini dibuktikan melalui data pemboran berupa lempung kelabu padat hasil pelapukannya yang berada di bawah endapan Kuarter lebih muda (Lumbanbatu, 2009).',
      'Pada periode ini pula mulai terbentuk sesar-sesar tua yang memotong Formasi Damar dan kemudian tergolong sebagai sesar Kuarter. Pergerakan sesar tersebut menyebabkan penurunan (subsidence) batuan alas di sisi pesisir, membentuk cekungan fluvio-deltaic sebagai ruang akomodasi yang kemudian terisi oleh sedimen Holosen.'
    ]
  },
  {
    nomor: 3,
    judul: 'Fase Dinamika Holosen',
    sub: 'Holosen Awal – Akhir',
    gambar: '/images/geologi-fase-3.jpg',
    paragraf: [
      'Fase ini menjadi tahap paling menentukan dalam pembentukan kondisi geologi Gempolsewu saat ini. Proses berlangsung melalui tiga tahap tektonik yang saling berkaitan dengan fluktuasi muka laut.',
      'Tahap pertama (HTF-1), transgresi atau genang laut pasca-glasial berpadu dengan proses subsidence akibat sesar aktif Kuarter yang menenggelamkan cekungan baru. Kondisi ini direpresentasikan oleh endapan laut dekat pantai berupa lanau kelabu kehijauan berselang pasir halus yang kaya cangkang moluska. Endapan tersebut menindih langsung batuan lapuk Formasi Damar sekaligus membentuk alur sungai purba pertama (Ch-1 → Ch-2) sebagai bagian dari perkembangan tektoniknya (Lumbanbatu, 2009; Hidayat dkk., 2008).',
      'Tahap kedua (HTF-2), susut laut (regresi) regional mengubah lingkungan menjadi rawa pesisir dan dataran banjir yang meluas, disertai pergeseran alur sungai lanjutan (Ch-2 → Ch-3).',
      'Tahap ketiga (HTF-3), pengangkatan (uplift) di bagian baratdaya wilayah penelitian membelokkan arah pertumbuhan garis pantai. Perkembangan garis pantai yang semula bergerak ke arah utara (1864–1910) berubah menjadi lebih cepat menuju timur laut (1946–1973). Perubahan ini berkaitan dengan aktivitas sesar naik Kuto dan peningkatan pasokan sedimen dari Kali Kenceng (Bird & Ongkosongo, 1980, dalam Lumbanbatu, 2009).'
    ]
  },
  {
    nomor: 4,
    judul: 'Kondisi Modern',
    sub: 'Resen / Sekarang',
    gambar: '/images/geologi-fase-4.jpg',
    paragraf: [
      'Proses tektonik dan sedimentasi dari fase-fase sebelumnya masih berlangsung hingga saat ini, membentuk dataran aluvial landai dengan kemiringan 3–5% yang menjadi karakteristik wilayah Gempolsewu. Batuan dasar Formasi Damar tertutup oleh endapan aluvium setebal ±80 meter berupa perselingan lempung pasiran dan pasir lempungan. Sementara itu, Kali Kuto yang membelah desa terus memasok sedimen dan membentuk delta yang didominasi proses fluvial (fluvial-dominated delta) (Wahib, 1993; Reading, 1986, dalam Lumbanbatu, 2009).',
      'Di sisi lain, karena tersusun atas sedimen Kuarter muda yang belum mengalami kompaksi sempurna, wilayah ini tergolong rentan terhadap abrasi pantai. Berdasarkan Indeks Kerentanan Pesisir, Kecamatan Rowosari memiliki kategori sedang dengan nilai CVI 18,52. Selain itu, terdapat indikasi amblesan tanah (land subsidence), yaitu fenomena yang juga dilaporkan meluas di sepanjang Pantura Jawa Tengah dari Pekalongan hingga Demak (Badan Geologi ESDM, 2020).'
    ]
  }
]

export default function SejarahGeologi() {
  usePageMeta({
    title: 'Sejarah Geologi Kawasan Gempolsewu',
    description:
      'Empat fase geologi terbentuknya kawasan pesisir Desa Gempolsewu dan Pantai Moris dari Miosen Awal hingga kondisi modern.'
  })

  const [activeFase, setActiveFase] = useState(1)
  const [zoomIdx, setZoomIdx] = useState(null)

  const mapPhotos = useMemo(
    () => FASE.map((f) => ({
      url: f.gambar,
      judul: `Fase 0${f.nomor}: ${f.judul} (${f.sub})`,
      tipe: 'foto'
    })),
    []
  )

  function jumpToFase(nomor) {
    setActiveFase(nomor)
    const el = document.getElementById(`fase-${nomor}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="overflow-x-clip">
      <PageHero
        eyebrow="Geowisata & Peta SIG"
        title="Sejarah Geologi Kawasan Gempolsewu"
        subtitle="Sebelum menjadi pesisir yang kita kenal sekarang, kawasan Gempolsewu melewati perjalanan geologi selama jutaan tahun — dari dasar laut purba, letusan gunung api, hingga naik-turunnya muka laut yang membentuk garis pantai hari ini."
        image="/images/geologi-fase-2.jpg"
      />

      <section className="max-w-6xl mx-auto px-6 pt-10 pb-24">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/pesona"
            className="inline-flex items-center gap-2 text-xs font-semibold text-navy bg-white hover:bg-mist border border-ink/10 px-4 py-2 rounded-full shadow-sm transition-colors"
          >
            ← Kembali ke Pesona
          </Link>

          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink/55">
            <IconLayers className="w-4 h-4 text-[#0c5482]" />
            4 Fase Kronologi Pembentukan Pesisir
          </span>
        </div>

        {/* Navigasi cepat fase untuk layar kecil */}
        <div className="lg:hidden flex gap-2 overflow-x-auto no-scrollbar pb-4 mb-6">
          {FASE.map((f) => (
            <button
              key={f.nomor}
              type="button"
              onClick={() => jumpToFase(f.nomor)}
              className={
                'px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap border transition-colors ' +
                (activeFase === f.nomor
                  ? 'bg-navy text-white border-navy'
                  : 'bg-white text-ink/70 border-ink/10')
              }
            >
              0{f.nomor} · {f.sub}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Sidebar Linimasa Interaktif (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-[24px] p-1.5 bg-white ring-1 ring-ink/10 shadow-[0_18px_40px_-22px_rgba(16,27,49,0.2)]">
              <div className="rounded-[18px] bg-gradient-to-b from-[#0B2239] to-[#113554] text-white p-6">
                <SectionEyebrow>Kronologi Geologi</SectionEyebrow>
                <p className="text-xs text-white/65 mb-5 leading-relaxed">
                  Pilih fase untuk langsung menuju penjelasan dan peta SIG.
                </p>
                <div className="space-y-2.5">
                  {FASE.map((f) => {
                    const isActive = activeFase === f.nomor
                    return (
                      <button
                        key={f.nomor}
                        type="button"
                        onClick={() => jumpToFase(f.nomor)}
                        className={
                          'w-full text-left rounded-xl p-3.5 transition-all flex items-start gap-3 border ' +
                          (isActive
                            ? 'bg-white/15 border-[#5de2e6]/50 text-white'
                            : 'bg-white/[0.04] hover:bg-white/10 border-white/10 text-white/75')
                        }
                      >
                        <span className="font-display text-lg font-semibold text-[#5de2e6] leading-none mt-0.5">
                          0{f.nomor}
                        </span>
                        <div>
                          <div className="text-xs font-semibold leading-snug">{f.judul}</div>
                          <div className="text-[11px] text-white/55 mt-0.5">{f.sub}</div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* Konten 4 Fase Geologi */}
          <div className="lg:col-span-8 space-y-12">
            {FASE.map((fase, idx) => (
              <FadeIn key={fase.nomor}>
                <article
                  id={`fase-${fase.nomor}`}
                  className="scroll-mt-24 rounded-[26px] p-2 bg-white ring-1 ring-ink/10 shadow-[0_20px_50px_-24px_rgba(16,27,49,0.2)]"
                >
                  <div className="rounded-[20px] bg-sand/70 p-5 md:p-7">
                    <TiltCard maxTilt={4} className="relative rounded-2xl overflow-hidden border border-ink/10 bg-navy mb-7 group">
                      <img
                        src={fase.gambar}
                        alt={fase.judul}
                        loading={fase.nomor === 1 ? 'eager' : 'lazy'}
                        decoding="async"
                        width="1000"
                        height="540"
                        className="w-full h-auto block"
                      />
                      <button
                        type="button"
                        onClick={() => setZoomIdx(idx)}
                        className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 text-xs font-medium bg-navy/85 hover:bg-navy text-white px-3.5 py-2 rounded-full border border-white/20 shadow-md transition-colors"
                      >
                        <IconZoomIn className="w-3.5 h-3.5" />
                        Perbesar Peta SIG
                      </button>
                    </TiltCard>

                    <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-display text-3xl md:text-4xl text-accent font-semibold">
                          {String(fase.nomor).padStart(2, '0')}
                        </span>
                        <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink">
                          {fase.judul}
                        </h2>
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider bg-[#0c5482]/10 text-[#0c5482] px-3 py-1 rounded-full">
                        {fase.sub}
                      </span>
                    </div>

                    <div className="space-y-4">
                      {fase.paragraf.map((p, i) => (
                        <p key={i} className="text-ink/75 text-[15.5px] leading-[1.8]">
                          {p}
                        </p>
                      ))}
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}

            <FadeIn>
              <div className="rounded-2xl bg-gradient-to-r from-[#0B2239] to-[#123d5f] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#5de2e6] font-semibold mb-1.5">
                    Referensi Kajian
                  </div>
                  <p className="text-white/80 text-sm">
                    Sumber: kajian stratigrafi &amp; geomorfologi kawasan Gempolsewu.
                  </p>
                </div>
                <Link
                  to="/pesona"
                  className="bg-accent hover:bg-accent-dark transition-colors text-white text-sm font-medium px-6 py-3 rounded-full whitespace-nowrap shrink-0 text-center"
                >
                  Jelajahi Pesona Lainnya
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <Lightbox
        photos={mapPhotos}
        index={zoomIdx}
        onClose={() => setZoomIdx(null)}
        onPrev={() => setZoomIdx((i) => (i - 1 + mapPhotos.length) % mapPhotos.length)}
        onNext={() => setZoomIdx((i) => (i + 1) % mapPhotos.length)}
      />
    </div>
  )
}
