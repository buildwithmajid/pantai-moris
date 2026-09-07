import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { getYoutubeThumbnail, getYoutubeId } from '../lib/youtube'
import { compressImage } from '../lib/compressImage'

export default function AdminGaleriList() {
  const [items, setItems] = useState(null)
  const [message, setMessage] = useState('')
  const [tab, setTab] = useState('foto') // 'foto' | 'video'

  const [form, setForm] = useState({ judul: '', gambar_url: '', urutan: 0, video_url: '' })
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function load() {
    const { data } = await supabase.from('galeri').select('*').order('urutan')
    setItems(data || [])
    setForm((f) => ({ ...f, urutan: (data?.length || 0) + 1 }))
  }

  useEffect(() => { load() }, [])

  async function handleFile(e) {
    const rawFile = e.target.files?.[0]
    if (!rawFile) return
    setUploading(true)
    setError('')
    const file = await compressImage(rawFile)
    const path = `${Date.now()}-${file.name}`
    const { error: uploadError } = await supabase.storage.from('galeri-images').upload(path, file)
    setUploading(false)
    if (uploadError) {
      setError('Gagal mengunggah gambar. Pastikan bucket "galeri-images" (Public) sudah dibuat di Supabase Storage.')
      return
    }
    const { data } = supabase.storage.from('galeri-images').getPublicUrl(path)
    setForm((f) => ({ ...f, gambar_url: data.publicUrl }))
  }

  async function handleAdd(e) {
    e.preventDefault()
    setError('')

    let payload
    if (tab === 'video') {
      const videoId = getYoutubeId(form.video_url)
      if (!videoId) {
        setError('Link YouTube tidak valid. Contoh yang benar: https://www.youtube.com/watch?v=xxxxxxxxxxx atau https://youtu.be/xxxxxxxxxxx')
        return
      }
      payload = {
        judul: form.judul,
        gambar_url: getYoutubeThumbnail(form.video_url), // thumbnail otomatis dari YouTube, tidak makan storage
        video_url: form.video_url.trim(),
        tipe: 'video',
        urutan: Number(form.urutan) || 0
      }
    } else {
      if (!form.gambar_url) {
        setError('Unggah foto terlebih dahulu sebelum menyimpan.')
        return
      }
      payload = {
        judul: form.judul,
        gambar_url: form.gambar_url,
        video_url: null,
        tipe: 'foto',
        urutan: Number(form.urutan) || 0
      }
    }

    setSaving(true)
    const { error: saveError } = await supabase.from('galeri').insert(payload)
    setSaving(false)
    if (saveError) {
      setError(saveError.message)
      return
    }
    setForm({ judul: '', gambar_url: '', urutan: 0, video_url: '' })
    setMessage(tab === 'video' ? 'Video berhasil ditambahkan ke Galeri.' : 'Foto berhasil ditambahkan ke Galeri.')
    load()
  }

  async function handleDelete(item) {
    const yakin = window.confirm(`Hapus "${item.judul || 'item ini'}"? Tindakan ini tidak bisa dibatalkan.`)
    if (!yakin) return
    const { error } = await supabase.from('galeri').delete().eq('id', item.id)
    if (error) {
      setMessage(`Gagal menghapus: ${error.message}`)
    } else {
      setMessage('Berhasil dihapus.')
      load()
    }
  }

  const previewThumb = tab === 'video' ? getYoutubeThumbnail(form.video_url) : form.gambar_url

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold">Kelola Galeri</h1>
        <p className="text-ink/60 mt-1">Foto & video dokumentasi yang tampil di halaman "Galeri".</p>
      </div>

      {/* Form tambah cepat */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-ink/5 mb-8">
        <h2 className="font-display text-lg font-semibold mb-5">Tambah Item Baru</h2>

        {/* Tab pilih Foto / Video */}
        <div className="inline-flex bg-mist rounded-full p-1 mb-6">
          <button
            type="button"
            onClick={() => setTab('foto')}
            className={'px-5 py-2 rounded-full text-sm font-medium transition-colors ' + (tab === 'foto' ? 'bg-white shadow-sm text-ink' : 'text-ink/50')}
          >
            📷 Foto
          </button>
          <button
            type="button"
            onClick={() => setTab('video')}
            className={'px-5 py-2 rounded-full text-sm font-medium transition-colors ' + (tab === 'video' ? 'bg-white shadow-sm text-ink' : 'text-ink/50')}
          >
            🎬 Video (Link)
          </button>
        </div>

        <form onSubmit={handleAdd} className="space-y-5">
          {tab === 'foto' ? (
            <div>
              <label className="block text-sm font-medium mb-2">Unggah Foto</label>
              <input type="file" accept="image/*" onChange={handleFile} className="block text-sm" />
              {uploading && <p className="text-sm text-ink/50 mt-2">Mengunggah foto…</p>}
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium mb-2">Link Video YouTube</label>
              <input
                value={form.video_url}
                onChange={(e) => setForm((f) => ({ ...f, video_url: e.target.value }))}
                className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
                placeholder="https://www.youtube.com/watch?v=xxxxxxxxxxx"
              />
              <p className="text-xs text-ink/40 mt-2">
                Cukup tempel link video YouTube-nya (video profil, dsb). Thumbnail diambil otomatis, tidak perlu unggah file — jadi tidak membebani server.
              </p>
            </div>
          )}

          {previewThumb && (
            <img src={previewThumb} alt="" className="h-32 rounded-xl object-cover" />
          )}

          <div className="grid grid-cols-[1fr_120px] gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Judul Singkat (opsional)</label>
              <input
                value={form.judul} onChange={(e) => setForm((f) => ({ ...f, judul: e.target.value }))}
                className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
                placeholder={tab === 'video' ? 'Contoh: Video Profil Pantai Moris' : 'Contoh: Sunset di Muara'}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Urutan</label>
              <input
                type="number" value={form.urutan} onChange={(e) => setForm((f) => ({ ...f, urutan: e.target.value }))}
                className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
              />
            </div>
          </div>

          {error && <div className="bg-red-50 text-red-600 text-sm rounded-lg px-4 py-3">{error}</div>}

          <button
            type="submit" disabled={saving || uploading}
            className="bg-accent hover:bg-accent-dark transition-colors text-white font-medium rounded-xl px-6 py-3.5 text-base disabled:opacity-60"
          >
            {saving ? 'Menyimpan…' : tab === 'video' ? '+ Tambah Video' : '+ Tambah Foto'}
          </button>
        </form>
      </div>

      {message && (
        <div className="bg-white border border-ink/10 rounded-xl px-5 py-3.5 text-sm mb-6">{message}</div>
      )}

      {items === null && <p className="text-ink/50">Memuat…</p>}
      {items?.length === 0 && (
        <p className="text-ink/60 text-center py-6">Belum ada foto atau video di galeri.</p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items?.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-ink/5">
            <div className="relative">
              <img src={item.gambar_url} alt={item.judul} className="w-full h-32 object-cover" />
              {item.tipe === 'video' && (
                <span className="absolute top-2 left-2 text-[10px] font-semibold bg-black/60 text-white px-2 py-0.5 rounded">▶ VIDEO</span>
              )}
            </div>
            <div className="p-3">
              <div className="text-sm font-medium truncate">{item.judul || <span className="text-ink/40 italic">Tanpa judul</span>}</div>
              <div className="text-xs text-ink/40 mb-3">Urutan #{item.urutan}</div>
              <button
                onClick={() => handleDelete(item)}
                className="w-full text-xs font-medium border border-red-200 text-red-600 rounded-lg py-2 hover:bg-red-50 transition-colors"
              >
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
