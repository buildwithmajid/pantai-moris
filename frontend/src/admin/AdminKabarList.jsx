import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { api } from '../lib/api'

export default function AdminKabarList() {
  const [items, setItems] = useState(null)
  const [message, setMessage] = useState('')

  async function load() {
    const { data } = await supabase.from('kabar').select('*').order('tanggal', { ascending: false })
    setItems(data || [])
  }

  useEffect(() => { load() }, [])

  async function handleDelete(item) {
    const yakin = window.confirm(`Hapus berita "${item.judul}"? Tindakan ini tidak bisa dibatalkan.`)
    if (!yakin) return
    try {
      await api.del(`/api/kabar/${item.id}`)
      setMessage(`Berita "${item.judul}" berhasil dihapus.`)
      load()
    } catch (err) {
      setMessage(`Gagal menghapus: ${err.message}`)
    }
  }

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-3xl font-semibold">Kelola Berita</h1>
          <p className="text-ink/60 mt-1">Berita yang tampil di halaman "Kabar" pengunjung.</p>
        </div>
        <Link
          to="/admin/kabar/baru"
          className="bg-accent hover:bg-accent-dark transition-colors text-white font-medium rounded-xl px-6 py-3.5 text-base whitespace-nowrap"
        >
          + Tambah Berita
        </Link>
      </div>

      {message && (
        <div className="bg-white border border-ink/10 rounded-xl px-5 py-3.5 text-sm mb-6">{message}</div>
      )}

      {items === null && <p className="text-ink/50">Memuat…</p>}
      {items?.length === 0 && (
        <div className="bg-white rounded-2xl p-10 text-center border border-ink/5">
          <p className="text-ink/60 mb-4">Belum ada berita. Yuk tambahkan berita pertama.</p>
          <Link to="/admin/kabar/baru" className="text-accent font-medium">+ Tambah Berita</Link>
        </div>
      )}

      <div className="space-y-3">
        {items?.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl p-5 flex items-center gap-4 border border-ink/5">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs bg-mist px-2 py-1 rounded font-medium text-ink/70">{item.kategori}</span>
                {!item.published && (
                  <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded font-medium">Draft (belum tampil)</span>
                )}
              </div>
              <div className="font-display text-lg font-semibold mt-2 truncate">{item.judul}</div>
              <div className="text-sm text-ink/50">
                {new Date(item.tanggal).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
              </div>
            </div>
            <Link
              to={`/admin/kabar/${item.id}`}
              className="shrink-0 text-sm font-medium border border-ink/15 rounded-xl px-4 py-2.5 hover:border-accent hover:text-accent transition-colors"
            >
              Ubah
            </Link>
            <button
              onClick={() => handleDelete(item)}
              className="shrink-0 text-sm font-medium border border-red-200 text-red-600 rounded-xl px-4 py-2.5 hover:bg-red-50 transition-colors"
            >
              Hapus
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
