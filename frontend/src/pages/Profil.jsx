import SectionEyebrow from '../components/SectionEyebrow'
import FadeIn from '../components/FadeIn'
import AnimatedCounter from '../components/AnimatedCounter'
import BlobDecor from '../components/BlobDecor'
import PageHero from '../components/PageHero'
import { usePageMeta } from '../lib/usePageMeta'

const MISI = [
  'Membangun kelembagaan Pokdarwis yang solid, terstruktur, dan berkelanjutan.',
  'Meningkatkan kapasitas dan kompetensi pengelola dalam manajemen kepariwisataan.',
  'Mengembangkan dan menjaga kelestarian lingkungan kawasan wisata pesisir.',
  'Memperkuat kolaborasi dengan masyarakat, UMKM, dan pemangku kepentingan terkait.',
  'Menghadirkan pelayanan wisata yang berkualitas dan berdampak bagi kesejahteraan masyarakat sekitar.'
]

const NILAI = [
  { judul: 'Gotong Royong', teks: 'Pengelolaan kawasan wisata pesisir membutuhkan keterlibatan bersama antarwarga, tanpa memandang besar kecilnya kontribusi.' },
  { judul: 'Kepedulian Lingkungan', teks: 'Kesadaran menjaga kebersihan dan kelestarian ekosistem pesisir, mengingat kawasan ini rentan terhadap sampah kiriman dari muara Kali Kuto.' },
  { judul: 'Profesionalisme Pelayanan', teks: 'Keterbukaan informasi terkait fasilitas dan biaya, serta konsistensi menjaga kualitas layanan bagi wisatawan.' },
  { judul: 'Kreatif dan Adaptif', teks: 'Terus berinovasi dalam pengembangan atraksi wisata dan pemanfaatan media digital untuk promosi.' }
]

const BUDAYA = [
  { judul: 'Musyawarah Mufakat', teks: 'Cara pengambilan keputusan dalam menentukan arah program kerja maupun menyelesaikan persoalan internal.' },
  { judul: 'Apresiasi & Evaluasi Berkala', teks: 'Saling menghargai kontribusi anggota, sekaligus mengevaluasi kinerja program kerja secara berkala.' },
  { judul: 'Keterbukaan Informasi', teks: 'Transparansi pengelolaan keuangan hasil retribusi wisata dan keterbukaan terhadap masukan dari berbagai pihak.' }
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

  return (
    <div>
      <PageHero
        eyebrow="Profil Kelembagaan"
        title="Kelompok Sadar Wisata Tawang Laut"
        subtitle="Mengenal lebih dekat pengelola kawasan wisata Pantai Moris, Desa Gempolsewu."
        image="/images/pantaimoris.jpg"
      />
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <FadeIn>
          <SectionEyebrow>Sekilas Tentang Kami</SectionEyebrow>
          <h2 className="font-display text-3xl font-semibold leading-tight">
            Desa Pesisir Gempolsewu
          </h2>
          <div className="w-12 h-px bg-ink/20 my-6" />
          <p className="text-ink/70 leading-relaxed">
            Desa Gempolsewu adalah desa pesisir di Kecamatan Rowosari, Kabupaten Kendal, dengan
            luas wilayah 474 ha dan sekitar 13.239 jiwa penduduk. Desa ini memiliki dua kawasan
            pantai, yaitu Pantai Moro Indah (Morin) dan Pantai Moro Istimewa (Moris). Pantai Moris
            terletak di sisi hilir barat muara Sungai Kali Kuto, berdekatan dengan Tempat
            Pelelangan Ikan (TPI) Tawang, dan dikenali lewat dua mercusuar yang menjadi ciri khas
            kawasannya.
          </p>
        </FadeIn>
        <FadeIn delay={150}>
          <div className="relative">
           <img src="/images/logo.png" alt="Logo Pokdarwis Tawang Laut" className="w-full h-[380px] object-contain bg-mist rounded-2xl p-10" />
          <div className="absolute -bottom-6 left-6 right-6 bg-white rounded-xl p-5 shadow-lg border border-ink/5">
              <p className="text-sm italic text-ink/80">"Keindahan Pesisir, Kebanggaan Desa"</p>
              <p className="text-xs text-ink/50 mt-2">— Tagline Pokdarwis Tawang Laut</p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="relative overflow-hidden bg-mist">
        <BlobDecor variant="accent" position="top-right" size={360} />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-[1.4fr_1fr] gap-12">
          <FadeIn>
            <h2 className="font-display text-2xl font-semibold mb-5">Tentang Pokdarwis Tawang Laut</h2>
            <p className="text-ink/70 leading-relaxed mb-4">
              Kelompok Sadar Wisata (Pokdarwis) Tawang Laut dibentuk melalui musyawarah warga
              Desa Gempolsewu sebagai wadah bagi masyarakat dalam mengelola dan mengembangkan
              potensi wisata pesisir Pantai Moris secara mandiri dan berkelanjutan.
            </p>
            <p className="text-ink/70 leading-relaxed">
              Kepengurusan disahkan melalui Musyawarah Pembentukan Pengurus pada 5 Agustus 2026
              di Balai Desa Gempolsewu, dengan dasar hukum Surat Keputusan Kepala Desa Gempolsewu.
              Kepengurusan ini selanjutnya diusulkan kepada Dinas Kepemudaan, Olahraga, dan
              Pariwisata Kabupaten Kendal untuk mendapatkan pengesahan dan legalitas resmi.
            </p>
          </FadeIn>
          <FadeIn delay={150}>
            <SectionEyebrow>Dasar &amp; Masa Bakti</SectionEyebrow>
            <p className="font-display text-xl leading-snug mb-6">
              Masa bakti kepengurusan berlaku selama 5 tahun, dengan Kepala Desa Gempolsewu
              sebagai Penanggung Jawab.
            </p>
            <div className="flex gap-10">
              <div>
                <div className="font-display text-3xl font-semibold">
                  <AnimatedCounter value={474} suffix=" Ha" />
                </div>
                <div className="text-xs text-ink/50 mt-1">Luas Desa Gempolsewu</div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold">
                  <AnimatedCounter value={50} suffix="+" />
                </div>
                <div className="text-xs text-ink/50 mt-1">Bibit Cemara Laut Ditanam</div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <FadeIn>
          <div className="text-center mb-10">
            <SectionEyebrow>Arah &amp; Tujuan</SectionEyebrow>
            <h2 className="font-display text-3xl font-semibold">Visi &amp; Misi</h2>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="bg-navy text-white rounded-2xl p-8 md:p-10 mb-5">
            <div className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center mb-6">🌊</div>
            <h3 className="font-display text-xl font-semibold mb-3">Visi Kami</h3>
            <p className="text-white/80 leading-relaxed max-w-2xl">
              "Mewujudkan Pokdarwis Tawang Laut sebagai penggerak wisata pesisir yang berdaya,
              mandiri, dan berwawasan lingkungan."
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-5">
          {MISI.map((teks, i) => (
            <FadeIn key={i} delay={i * 80}>
              <div className="bg-mist rounded-2xl p-6 h-full">
                <div className="text-ink/30 font-display text-lg mb-2">{String(i + 1).padStart(2, '0')}</div>
                <p className="text-sm text-ink/70 leading-relaxed">{teks}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-mist">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <FadeIn>
            <div className="text-center mb-10">
              <SectionEyebrow>Pedoman Kerja</SectionEyebrow>
              <h2 className="font-display text-3xl font-semibold">Nilai &amp; Budaya Kerja</h2>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-10">
            <FadeIn>
              <h3 className="text-xs font-semibold tracking-wide uppercase text-ink/50 mb-5">Nilai</h3>
              <div className="space-y-5">
                {NILAI.map((n) => (
                  <div key={n.judul} className="flex gap-4">
                    <span className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                    <div>
                      <div className="font-display font-semibold">{n.judul}</div>
                      <p className="text-sm text-ink/60 mt-1">{n.teks}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={150}>
              <h3 className="text-xs font-semibold tracking-wide uppercase text-ink/50 mb-5">Budaya</h3>
              <div className="space-y-5">
                {BUDAYA.map((b) => (
                  <div key={b.judul} className="flex gap-4">
                    <span className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                    <div>
                      <div className="font-display font-semibold">{b.judul}</div>
                      <p className="text-sm text-ink/60 mt-1">{b.teks}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <FadeIn>
          <div className="text-center mb-10">
            <SectionEyebrow>Kelembagaan</SectionEyebrow>
            <h2 className="font-display text-3xl font-semibold">Struktur Kepengurusan</h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {PENGURUS_INTI.map((p, i) => (
            <FadeIn key={p.jabatan} delay={i * 80}>
              <div className="bg-mist rounded-2xl p-5 text-center h-full">
                <div className="text-xs text-accent font-semibold uppercase tracking-wide mb-2">{p.jabatan}</div>
                <div className="font-display font-semibold">{p.nama}</div>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {BIDANG.map((b, i) => (
            <FadeIn key={b.nama} delay={i * 60}>
              <div className="border border-ink/10 rounded-2xl p-6 h-full">
                <h3 className="font-display font-semibold mb-3">{b.nama}</h3>
                <div className="text-sm text-ink/70 mb-1">
                  <span className="font-medium">{b.koordinator}</span>
                  <span className="text-ink/40"> — Koordinator</span>
                </div>
                <p className="text-sm text-ink/50">{b.anggota.join(', ')}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <FadeIn>
          <div className="relative rounded-2xl overflow-hidden h-[380px]">
            <img
              src="/images/aktivitas-susur-pesisir.jpg"
              alt="Panorama pesisir Pantai Moris, Desa Gempolsewu"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <p className="absolute bottom-8 left-8 right-8 text-white font-display text-2xl md:text-3xl font-semibold max-w-lg">
              Keindahan Pesisir, Kebanggaan Desa.
            </p>
          </div>
        </FadeIn>
      </section>
    </div>
  )
}