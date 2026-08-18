import { Router } from 'express'
import { supabaseAdmin } from '../supabaseClient.js'
import { requireAuth } from '../middleware/requireAuth.js'

const router = Router()

// GET /api/kabar -> daftar berita publik (dipakai jika suatu saat perlu lewat backend)
router.get('/', async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('kabar')
    .select('*')
    .eq('published', true)
    .order('tanggal', { ascending: false })

  if (error) return res.status(500).json({ message: error.message })
  res.json(data)
})

// POST /api/kabar -> tambah berita baru (admin saja)
router.post('/', requireAuth, async (req, res) => {
  const { judul, slug, kategori, ringkasan, konten, gambar_url, tanggal, published } = req.body

  if (!judul || !ringkasan || !konten) {
    return res.status(400).json({ message: 'Judul, ringkasan, dan isi berita wajib diisi.' })
  }

  const { data, error } = await supabaseAdmin
    .from('kabar')
    .insert({ judul, slug, kategori, ringkasan, konten, gambar_url, tanggal, published })
    .select()
    .single()

  if (error) {
    const pesan = error.code === '23505'
      ? 'Judul berita ini sudah pernah dipakai. Coba ubah sedikit judulnya.'
      : error.message
    return res.status(400).json({ message: pesan })
  }
  res.status(201).json(data)
})

// PUT /api/kabar/:id -> ubah berita (admin saja)
router.put('/:id', requireAuth, async (req, res) => {
  const { judul, slug, kategori, ringkasan, konten, gambar_url, tanggal, published } = req.body

  const { data, error } = await supabaseAdmin
    .from('kabar')
    .update({ judul, slug, kategori, ringkasan, konten, gambar_url, tanggal, published })
    .eq('id', req.params.id)
    .select()
    .single()

  if (error) {
    const pesan = error.code === '23505'
      ? 'Judul berita ini sudah pernah dipakai. Coba ubah sedikit judulnya.'
      : error.message
    return res.status(400).json({ message: pesan })
  }
  res.json(data)
})

// DELETE /api/kabar/:id -> hapus berita (admin saja)
router.delete('/:id', requireAuth, async (req, res) => {
  const { error } = await supabaseAdmin.from('kabar').delete().eq('id', req.params.id)
  if (error) return res.status(400).json({ message: error.message })
  res.json({ ok: true })
})

export default router
