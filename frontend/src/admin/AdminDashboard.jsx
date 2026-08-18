import { Link } from 'react-router-dom'

export default function AdminDashboard() {
  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl font-semibold mb-2">Selamat Datang 👋</h1>
      <p className="text-ink/60 mb-10">
        Ini adalah halaman untuk mengelola isi website Pantai Moris. Pilih menu di bawah untuk mulai.
      </p>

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
    </div>
  )
}
