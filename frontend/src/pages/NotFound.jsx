import { Link } from 'react-router-dom'
import SectionEyebrow from '../components/SectionEyebrow'
import { usePageMeta } from '../lib/usePageMeta'

export default function NotFound() {
  usePageMeta({ title: 'Halaman Tidak Ditemukan' })
  return (
    <section className="max-w-3xl mx-auto px-6 py-28 text-center">
      <SectionEyebrow>404 — Tidak Ditemukan</SectionEyebrow>
      <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink mb-4">
        Halaman Tidak Tersedia
      </h1>
      <p className="text-ink/60 max-w-md mx-auto mb-8 leading-relaxed">
        Alamat yang Anda tuju tidak ditemukan atau mungkin sudah dipindahkan.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          to="/"
          className="bg-accent hover:bg-accent-dark transition-colors text-white text-sm font-medium px-6 py-3 rounded-full"
        >
          Kembali ke Beranda
        </Link>
        <Link
          to="/pesona"
          className="border border-ink/20 hover:border-accent hover:text-accent transition-colors text-sm font-medium px-6 py-3 rounded-full"
        >
          Jelajahi Pesona
        </Link>
      </div>
    </section>
  )
}
