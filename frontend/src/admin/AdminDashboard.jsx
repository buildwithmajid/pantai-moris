import { Link } from 'react-router-dom'

export default function AdminDashboard() {
  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl font-semibold mb-2">Selamat Datang 👋</h1>
      <p className="text-ink/60 mb-10">
        Ini adalah halaman untuk mengelola isi website Pantai Moris. Pilih menu di bawah untuk mulai.
      </p>

      <div className="space-y-4">
        <Link
          to="/admin/kabar"
          className="flex items-center gap-5 bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-ink/5"
        >
          <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent text-3xl flex items-center justify-center shrink-0">📰</div>
          <div>
            <div className="font-display text-lg font-semibold">Kelola Berita</div>
            <div className="text-sm text-ink/60">Tambah, ubah, atau hapus berita yang tampil di halaman "Kabar".</div>
          </div>
        </Link>

        <Link
          to="/admin/pesona"
          className="flex items-center gap-5 bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-ink/5"
        >
          <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent text-3xl flex items-center justify-center shrink-0">🌊</div>
          <div>
            <div className="font-display text-lg font-semibold">Kelola Pesona</div>
            <div className="text-sm text-ink/60">Atur daya tarik/atraksi yang tampil di halaman "Pesona" dan Beranda.</div>
          </div>
        </Link>

        <Link
          to="/admin/galeri"
          className="flex items-center gap-5 bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-ink/5"
        >
          <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent text-3xl flex items-center justify-center shrink-0">🖼️</div>
          <div>
            <div className="font-display text-lg font-semibold">Kelola Galeri</div>
            <div className="text-sm text-ink/60">Unggah dan hapus foto dokumentasi yang tampil di halaman "Galeri".</div>
          </div>
        </Link>
      </div>
    </div>
  )
}
