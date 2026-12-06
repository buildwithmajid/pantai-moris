import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { compressImage } from '../lib/compressImage'
import { sanitizeFileName } from '../lib/helpers'

const MAX_RAW_FILE_BYTES = 15 * 1024 * 1024

export default function AdminPesonaForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState({
    judul: '', deskripsi: '', label: '', gambar_url: '', urutan: 0
  })
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isEdit) return
    let active = true
    supabase
      .from('pesona')
      .select('*')
      .eq('id', id)
      .maybeSingle()
      .then(({ data, error: fetchError }) => {
        if (!active) return
        if (fetchError || !data) {
          setError('Data pesona tidak ditemukan atau gagal dimuat.')
          return
        }
        setForm({
          ...data,
          label: data.label || '',
          gambar_url: data.gambar_url || ''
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
      const { error: uploadError } = await supabase.storage.from('pesona-images').upload(path, file)
      if (uploadError) {
        setError('Gagal mengunggah gambar. Pastikan bucket "pesona-images" dan hak akses admin sudah aktif di Supabase.')
        return
      }
      const { data } = supabase.storage.from('pesona-images').getPublicUrl(path)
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
    setSaving(true)
    try {
      const payload = {
        judul: form.judul.trim(),
        deskripsi: form.deskripsi.trim(),
        label: form.label?.trim() || null,
        gambar_url: form.gambar_url || null,
        urutan: Number(form.urutan) || 0
      }

      const { error: saveError } = isEdit
        ? await supabase.from('pesona').update(payload).eq('id', id)
        : await supabase.from('pesona').insert(payload)

      if (saveError) {
        setError(saveError.message)
        return
      }
      navigate('/admin/pesona')
    } catch (err) {
      setError(err?.message || 'Gagal menyimpan data pesona.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-2xl">
      <button type="button" onClick={() => navigate('/admin/pesona')} className="text-accent text-sm font-medium mb-6">
        ← Kembali ke Daftar Pesona
      </button>
      <h1 className="font-display text-3xl font-semibold mb-8">
        {isEdit ? 'Ubah Pesona' : 'Tambah Pesona Baru'}
      </h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 md:p-8 space-y-6 border border-ink/5">
        <div>
          <label htmlFor="pesona-judul" className="block text-sm font-medium mb-2">Judul</label>
          <input
            id="pesona-judul"
            required
            value={form.judul}
            onChange={(e) => update('judul', e.target.value)}
            className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
            placeholder="Contoh: Muara Kali Kuto"
          />
        </div>

        <div>
          <label htmlFor="pesona-deskripsi" className="block text-sm font-medium mb-2">Deskripsi</label>
          <textarea
            id="pesona-deskripsi"
            required
            rows={3}
            value={form.deskripsi}
            onChange={(e) => update('deskripsi', e.target.value)}
            className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
            placeholder="1-2 kalimat kenapa tempat/aktivitas ini menarik"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="pesona-label" className="block text-sm font-medium mb-2">Label (opsional)</label>
            <input
              id="pesona-label"
              value={form.label || ''}
              onChange={(e) => update('label', e.target.value)}
              className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
              placeholder="Contoh: IKONIK"
            />
          </div>
          <div>
            <label htmlFor="pesona-urutan" className="block text-sm font-medium mb-2">Urutan Tampil</label>
            <input
              id="pesona-urutan"
              type="number"
              value={form.urutan}
              onChange={(e) => update('urutan', e.target.value)}
              className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
            />
          </div>
        </div>

        <div>
          <label htmlFor="pesona-foto" className="block text-sm font-medium mb-2">Foto</label>
          <input id="pesona-foto" type="file" accept="image/*" onChange={handleFile} className="block text-sm" />
          {uploading && <p className="text-sm text-ink/50 mt-2">Mengunggah foto…</p>}
          {form.gambar_url && (
            <div className="mt-3 flex items-end gap-3">
              <img src={form.gambar_url} alt="Pratinjau foto pesona" className="h-32 rounded-xl object-cover" />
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

        {error && <div className="bg-red-50 text-red-600 text-sm rounded-lg px-4 py-3">{error}</div>}

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={saving || uploading}
            className="flex-1 bg-accent hover:bg-accent-dark transition-colors text-white font-medium rounded-xl py-3.5 text-base disabled:opacity-60"
          >
            {saving ? 'Menyimpan…' : 'Simpan Pesona'}
          </button>
        </div>
      </form>
    </div>
  )
}
