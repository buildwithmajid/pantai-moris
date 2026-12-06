import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { api } from '../lib/api'
import { compressImage } from '../lib/compressImage'
import { KATEGORI_KABAR, getTodayWIB, sanitizeFileName } from '../lib/helpers'

const MAX_RAW_FILE_BYTES = 15 * 1024 * 1024

function buatSlug(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export default function AdminKabarForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState({
    judul: '',
    slug: '',
    kategori: 'Kegiatan',
    ringkasan: '',
    konten: '',
    tanggal: getTodayWIB(),
    gambar_url: '',
    published: true
  })
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isEdit) return
    let active = true
    supabase
      .from('kabar')
      .select('*')
      .eq('id', id)
      .maybeSingle()
      .then(({ data, error: fetchError }) => {
        if (!active) return
        if (fetchError || !data) {
          setError('Berita tidak ditemukan atau gagal dimuat.')
          return
        }
        setForm({
          ...data,
          gambar_url: data.gambar_url || '',
          tanggal: data.tanggal?.slice(0, 10) || getTodayWIB()
        })
      })
    return () => { active = false }
  }, [id, isEdit])

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  async function handleFile(e) {
    const rawFile = e.target.files?.[0]
    if (!rawFile) return

    if (!rawFile.type.startsWith('image/')) {
      setError('File harus berupa gambar (JPG, PNG, atau WebP).')
      e.target.value = ''
      return
    }
    if (rawFile.size > MAX_RAW_FILE_BYTES) {
      setError('Ukuran file terlalu besar (maksimal 15 MB).')
      e.target.value = ''
      return
    }

    setUploading(true)
    setError('')
    try {
      const file = await compressImage(rawFile)
      const path = `${Date.now()}-${sanitizeFileName(file.name)}`
      const { error: uploadError } = await supabase.storage.from('kabar-images').upload(path, file)
      if (uploadError) {
        setError('Gagal mengunggah gambar. Pastikan bucket "kabar-images" dan hak akses admin sudah aktif di Supabase.')
        return
      }
      const { data } = supabase.storage.from('kabar-images').getPublicUrl(path)
      update('gambar_url', data.publicUrl)
    } catch (err) {
      setError(err?.message || 'Gagal memproses gambar. Coba gunakan file JPG atau PNG.')
      e.target.value = ''
    } finally {
      setUploading(false)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const slug = isEdit && form.slug ? form.slug : buatSlug(form.judul)
    if (!slug) {
      setError('Judul harus mengandung huruf atau angka agar alamat berita dapat dibuat.')
      return
    }

    setSaving(true)
    try {
      const payload = {
        judul: form.judul.trim(),
        slug,
        kategori: form.kategori,
        ringkasan: form.ringkasan.trim(),
        konten: form.konten.trim(),
        tanggal: form.tanggal,
        gambar_url: form.gambar_url || null,
        published: Boolean(form.published)
      }
      if (isEdit) {
        await api.put(`/api/kabar/${id}`, payload)
      } else {
        await api.post('/api/kabar', payload)
      }
      navigate('/admin/kabar')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-2xl">
      <button type="button" onClick={() => navigate('/admin/kabar')} className="text-accent text-sm font-medium mb-6">
        ← Kembali ke Daftar Berita
      </button>
      <h1 className="font-display text-3xl font-semibold mb-8">
        {isEdit ? 'Ubah Berita' : 'Tambah Berita Baru'}
      </h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 md:p-8 space-y-6 border border-ink/5">
        <div>
          <label htmlFor="kabar-judul" className="block text-sm font-medium mb-2">Judul Berita</label>
          <input
            id="kabar-judul"
            required
            maxLength={200}
            value={form.judul}
            onChange={(e) => update('judul', e.target.value)}
            className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
            placeholder="Contoh: Festival Senja Pesisir"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="kabar-kategori" className="block text-sm font-medium mb-2">Kategori</label>
            <select
              id="kabar-kategori"
              value={form.kategori}
              onChange={(e) => update('kategori', e.target.value)}
              className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
            >
              {KATEGORI_KABAR.map((k) => <option key={k} value={k}>{k}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="kabar-tanggal" className="block text-sm font-medium mb-2">Tanggal</label>
            <input
              id="kabar-tanggal"
              type="date"
              required
              value={form.tanggal}
              onChange={(e) => update('tanggal', e.target.value)}
              className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
            />
          </div>
        </div>

        <div>
          <label htmlFor="kabar-ringkasan" className="block text-sm font-medium mb-2">Ringkasan Singkat</label>
          <textarea
            id="kabar-ringkasan"
            required
            rows={2}
            maxLength={500}
            value={form.ringkasan}
            onChange={(e) => update('ringkasan', e.target.value)}
            className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
            placeholder="1-2 kalimat yang tampil di kartu berita"
          />
        </div>

        <div>
          <label htmlFor="kabar-konten" className="block text-sm font-medium mb-2">Isi Lengkap Berita</label>
          <textarea
            id="kabar-konten"
            required
            rows={6}
            value={form.konten}
            onChange={(e) => update('konten', e.target.value)}
            className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
          />
        </div>

        <div>
          <label htmlFor="kabar-foto" className="block text-sm font-medium mb-2">Foto Berita</label>
          <input id="kabar-foto" type="file" accept="image/*" onChange={handleFile} className="block text-sm" />
          {uploading && <p className="text-sm text-ink/50 mt-2">Mengunggah foto…</p>}
          {form.gambar_url && (
            <div className="mt-3 flex items-end gap-3">
              <img src={form.gambar_url} alt="Pratinjau foto berita" className="h-32 rounded-xl object-cover" />
              <button
                type="button"
                onClick={() => update('gambar_url', '')}
                className="text-xs text-red-600 hover:underline"
              >
                Hapus foto
              </button>
            </div>
          )}
        </div>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={form.published}
            onChange={(e) => update('published', e.target.checked)}
            className="w-5 h-5"
          />
          <span className="text-sm">Tampilkan berita ini di website (aktifkan bila sudah siap)</span>
        </label>

        {error && <div className="bg-red-50 text-red-600 text-sm rounded-lg px-4 py-3">{error}</div>}

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={saving || uploading}
            className="flex-1 bg-accent hover:bg-accent-dark transition-colors text-white font-medium rounded-xl py-3.5 text-base disabled:opacity-60"
          >
            {saving ? 'Menyimpan…' : 'Simpan Berita'}
          </button>
        </div>
      </form>
    </div>
  )
}
