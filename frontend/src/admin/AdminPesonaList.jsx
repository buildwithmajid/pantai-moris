import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { extractStoragePath } from '../lib/helpers'

export default function AdminPesonaList() {
  const [items, setItems] = useState(null)
  const [message, setMessage] = useState('')

  async function load() {
    const { data } = await supabase.from('pesona').select('*').order('urutan')
    setItems(data || [])
  }

  useEffect(() => { load() }, [])

  async function handleDelete(item) {
    const yakin = window.confirm(`Hapus pesona "${item.judul}"? Tindakan ini tidak bisa dibatalkan.`)
    if (!yakin) return
    const { error } = await supabase.from('pesona').delete().eq('id', item.id)
    if (error) {
      setMessage(`Gagal menghapus: ${error.message}`)
      return
    }
    const storagePath = extractStoragePath(item.gambar_url, 'pesona-images')
    if (storagePath) {
      await supabase.storage.from('pesona-images').remove([storagePath]).catch(() => {})
    }
    setMessage(`Pesona "${item.judul}" berhasil dihapus.`)
    load()
  }

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-3xl font-semibold">Kelola Pesona</h1>
          <p className="text-ink/60 mt-1">Kartu daya tarik yang tampil di halaman "Pesona" dan Beranda.</p>
        </div>
        <Link
          to="/admin/pesona/baru"
          className="bg-accent hover:bg-accent-dark transition-colors text-white font-medium rounded-xl px-6 py-3.5 text-base whitespace-nowrap"
        >
          + Tambah Pesona
        </Link>
      </div>

      {message && (
        <div className="bg-white border border-ink/10 rounded-xl px-5 py-3.5 text-sm mb-6">{message}</div>
      )}

      {items === null && <p className="text-ink/50">Memuat…</p>}
      {items?.length === 0 && (
        <div className="bg-white rounded-2xl p-10 text-center border border-ink/5">
          <p className="text-ink/60 mb-4">Belum ada pesona. Yuk tambahkan pesona pertama.</p>
          <Link to="/admin/pesona/baru" className="text-accent font-medium">+ Tambah Pesona</Link>
        </div>
      )}

      <div className="space-y-3">
        {items?.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl p-5 flex items-center gap-4 border border-ink/5">
            {item.gambar_url ? (
              <img src={item.gambar_url} alt={item.judul} loading="lazy" decoding="async" className="w-20 h-16 rounded-xl object-cover shrink-0" />
            ) : (
              <div className="w-20 h-16 rounded-xl bg-mist shrink-0 flex items-center justify-center text-ink/30 text-xs">Belum ada foto</div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs bg-mist px-2 py-1 rounded font-medium text-ink/70">Urutan #{item.urutan}</span>
                {item.label && <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded font-medium">{item.label}</span>}
              </div>
              <div className="font-display text-lg font-semibold mt-2 truncate">{item.judul}</div>
              <div className="text-sm text-ink/50 truncate">{item.deskripsi}</div>
            </div>
            <Link
              to={`/admin/pesona/${item.id}`}
              className="shrink-0 text-sm font-medium border border-ink/15 rounded-xl px-4 py-2.5 hover:border-accent hover:text-accent transition-colors"
            >
              Ubah
            </Link>
            <button
              type="button"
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
