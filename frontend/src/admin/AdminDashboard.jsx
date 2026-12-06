import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    let active = true
    Promise.all([
      supabase.from('kabar').select('id, published'),
      supabase.from('pesona').select('id', { count: 'exact', head: true }),
      supabase.from('galeri').select('id', { count: 'exact', head: true })
    ]).then(([kabarRes, pesonaRes, galeriRes]) => {
      if (!active) return
      const kabarRows = kabarRes.data || []
      const draftCount = kabarRows.filter((k) => !k.published).length
      setStats({
        kabar: kabarRows.length,
        draft: draftCount,
        pesona: pesonaRes.count ?? 0,
        galeri: galeriRes.count ?? 0
      })
    })
    return () => { active = false }
  }, [])

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl font-semibold mb-2">Selamat Datang 👋</h1>
      <p className="text-ink/60 mb-8">
        Ini adalah halaman untuk mengelola isi website Pantai Moris. Pilih menu di bawah untuk mulai.
      </p>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl p-5 border border-ink/5 shadow-sm">
          <div className="text-xs font-medium text-ink/50">Total Berita</div>
          <div className="font-display text-2xl font-semibold text-ink mt-1">
            {stats ? stats.kabar : '—'}
          </div>
          {stats && stats.draft > 0 && (
            <div className="text-[11px] text-amber-700 mt-1">{stats.draft} masih draft</div>
          )}
        </div>
        <div className="bg-white rounded-2xl p-5 border border-ink/5 shadow-sm">
          <div className="text-xs font-medium text-ink/50">Item Pesona</div>
          <div className="font-display text-2xl font-semibold text-ink mt-1">
            {stats ? stats.pesona : '—'}
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-ink/5 shadow-sm">
          <div className="text-xs font-medium text-ink/50">Item Galeri</div>
          <div className="font-display text-2xl font-semibold text-ink mt-1">
            {stats ? stats.galeri : '—'}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <Link
          to="/admin/kabar"
          className="flex items-center gap-5 bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-ink/5"
        >
          <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent text-3xl flex items-center justify-center shrink-0" aria-hidden="true">📰</div>
          <div>
            <div className="font-display text-lg font-semibold">Kelola Berita</div>
            <div className="text-sm text-ink/60">Tambah, ubah, atau hapus berita yang tampil di halaman "Kabar".</div>
          </div>
        </Link>

        <Link
          to="/admin/pesona"
          className="flex items-center gap-5 bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-ink/5"
        >
          <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent text-3xl flex items-center justify-center shrink-0" aria-hidden="true">🌊</div>
          <div>
            <div className="font-display text-lg font-semibold">Kelola Pesona</div>
            <div className="text-sm text-ink/60">Atur daya tarik/atraksi yang tampil di halaman "Pesona" dan Beranda.</div>
          </div>
        </Link>

        <Link
          to="/admin/galeri"
          className="flex items-center gap-5 bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-ink/5"
        >
          <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent text-3xl flex items-center justify-center shrink-0" aria-hidden="true">🖼️</div>
          <div>
            <div className="font-display text-lg font-semibold">Kelola Galeri</div>
            <div className="text-sm text-ink/60">Unggah, ubah judul/urutan, atau hapus foto &amp; video dokumentasi di halaman "Galeri".</div>
          </div>
        </Link>
      </div>
    </div>
  )
}
