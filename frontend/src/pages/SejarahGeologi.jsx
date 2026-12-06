import { Link } from 'react-router-dom'
import SectionEyebrow from '../components/SectionEyebrow'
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

  return (
    <div>
      <section className="max-w-3xl mx-auto px-6 pt-16 pb-8">
        <Link to="/pesona" className="text-accent text-sm font-medium">← Kembali ke Pesona</Link>
        <div className="mt-6">
          <SectionEyebrow>Geowisata &amp; Peta SIG</SectionEyebrow>
          <h1 className="font-display text-4xl font-semibold leading-tight">
            Sejarah Geologi Kawasan Gempolsewu
          </h1>
          <p className="text-ink/60 mt-4 leading-relaxed">
            Sebelum menjadi pesisir yang kita kenal sekarang, kawasan Gempolsewu melewati
            perjalanan geologi selama jutaan tahun — dari dasar laut purba, letusan gunung
            api, hingga naik-turunnya muka laut yang membentuk garis pantai hari ini. Berikut
            empat fase utamanya.
          </p>
        </div>
      </section>

      {FASE.map((fase) => (
        <section key={fase.nomor} className="max-w-3xl mx-auto px-6 py-10 border-t border-ink/10">
          <img
            src={fase.gambar}
            alt={fase.judul}
            loading={fase.nomor === 1 ? 'eager' : 'lazy'}
            decoding="async"
            width="1000"
            height="540"
            className="w-full h-auto rounded-2xl border border-ink/10 mb-8"
          />
          <div className="flex items-baseline gap-3 mb-4">
            <span className="font-display text-3xl text-accent/40 font-semibold">
              {String(fase.nomor).padStart(2, '0')}
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold">{fase.judul}</h2>
              <div className="text-xs text-ink/40 uppercase tracking-wide mt-1">{fase.sub}</div>
            </div>
          </div>
          <div className="space-y-4">
            {fase.paragraf.map((p, i) => (
              <p key={i} className="text-ink/70 leading-relaxed">{p}</p>
            ))}
          </div>
        </section>
      ))}

      <section className="max-w-3xl mx-auto px-6 py-16 text-center">
        <p className="text-ink/50 text-sm mb-4">
          Sumber: kajian stratigrafi & geomorfologi kawasan Gempolsewu.
        </p>
        <Link
          to="/pesona"
          className="inline-block bg-accent hover:bg-accent-dark transition-colors text-white text-sm font-medium px-6 py-3 rounded-full"
        >
          Jelajahi Pesona Lainnya
        </Link>
      </section>
    </div>
  )
}