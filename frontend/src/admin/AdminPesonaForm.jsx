import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { compressImage } from '../lib/compressImage'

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
    supabase.from('pesona').select('*').eq('id', id).single().then(({ data }) => {
      if (data) setForm(data)
    })
  }, [id, isEdit])

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  async function handleFile(e) {
    const rawFile = e.target.files?.[0]
    if (!rawFile) return
    setUploading(true)
    setError('')
    const file = await compressImage(rawFile)
    const path = `${Date.now()}-${file.name}`
    const { error: uploadError } = await supabase.storage.from('pesona-images').upload(path, file)
    setUploading(false)
    if (uploadError) {
      setError('Gagal mengunggah gambar. Pastikan bucket "pesona-images" (Public) sudah dibuat di Supabase Storage.')
      return
    }
    const { data } = supabase.storage.from('pesona-images').getPublicUrl(path)
    update('gambar_url', data.publicUrl)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const payload = { ...form, urutan: Number(form.urutan) || 0 }
    delete payload.id
    delete payload.created_at

    const { error: saveError } = isEdit
      ? await supabase.from('pesona').update(payload).eq('id', id)
      : await supabase.from('pesona').insert(payload)

    setSaving(false)
    if (saveError) {
      setError(saveError.message)
      return
    }
    navigate('/admin/pesona')
  }

  return (
    <div className="max-w-2xl">
      <button onClick={() => navigate('/admin/pesona')} className="text-accent text-sm font-medium mb-6">
        ← Kembali ke Daftar Pesona
      </button>
      <h1 className="font-display text-3xl font-semibold mb-8">
        {isEdit ? 'Ubah Pesona' : 'Tambah Pesona Baru'}
      </h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 md:p-8 space-y-6 border border-ink/5">
        <div>
          <label className="block text-sm font-medium mb-2">Judul</label>
          <input
            required value={form.judul} onChange={(e) => update('judul', e.target.value)}
            className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
            placeholder="Contoh: Muara Kali Kuto"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Deskripsi</label>
          <textarea
            required rows={3} value={form.deskripsi} onChange={(e) => update('deskripsi', e.target.value)}
            className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
            placeholder="1-2 kalimat kenapa tempat/aktivitas ini menarik"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Label (opsional)</label>
            <input
              value={form.label || ''} onChange={(e) => update('label', e.target.value)}
              className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
              placeholder="Contoh: IKONIK"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Urutan Tampil</label>
            <input
              type="number" value={form.urutan} onChange={(e) => update('urutan', e.target.value)}
              className="w-full border border-ink/20 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Foto</label>
          <input type="file" accept="image/*" onChange={handleFile} className="block text-sm" />
          {uploading && <p className="text-sm text-ink/50 mt-2">Mengunggah foto…</p>}
          {form.gambar_url && (
            <img src={form.gambar_url} alt="" className="mt-3 h-32 rounded-xl object-cover" />
          )}
        </div>

        {error && <div className="bg-red-50 text-red-600 text-sm rounded-lg px-4 py-3">{error}</div>}

        <div className="flex gap-3 pt-2">
          <button
            type="submit" disabled={saving || uploading}
            className="flex-1 bg-accent hover:bg-accent-dark transition-colors text-white font-medium rounded-xl py-3.5 text-base disabled:opacity-60"
          >
            {saving ? 'Menyimpan…' : 'Simpan Pesona'}
          </button>
        </div>
      </form>
    </div>
  )
}
