import { Router } from 'express'
import { supabaseAdmin } from '../supabaseClient.js'
import { requireAuth } from '../middleware/requireAuth.js'

const router = Router()

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/
const ALLOWED_KATEGORI = ['Kegiatan', 'Budaya', 'Layanan', 'Konservasi', 'Acara', 'Pengembangan']

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next)

function sanitizeSlug(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

function isSafeImageUrl(url) {
  if (!url) return true
  const trimmed = String(url).trim()
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//')
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}

function validateKabarPayload(body, { isUpdate = false } = {}) {
  const judul = typeof body.judul === 'string' ? body.judul.trim() : ''
  const ringkasan = typeof body.ringkasan === 'string' ? body.ringkasan.trim() : ''
  const konten = typeof body.konten === 'string' ? body.konten.trim() : ''

  if (!judul || !ringkasan || !konten) {
    return { error: 'Judul, ringkasan, dan isi berita wajib diisi.' }
  }
  if (judul.length > 200) {
    return { error: 'Judul berita maksimal 200 karakter.' }
  }
  if (ringkasan.length > 500) {
    return { error: 'Ringkasan berita maksimal 500 karakter.' }
  }
  if (konten.length > 50000) {
    return { error: 'Isi berita melebihi batas panjang maksimum.' }
  }

  const rawKategori = typeof body.kategori === 'string' ? body.kategori.trim() : 'Kegiatan'
  if (!ALLOWED_KATEGORI.includes(rawKategori)) {
    return { error: `Kategori tidak valid. Pilih salah satu: ${ALLOWED_KATEGORI.join(', ')}.` }
  }

  const tanggal = typeof body.tanggal === 'string' ? body.tanggal.trim() : ''
  if (tanggal && !DATE_REGEX.test(tanggal)) {
    return { error: 'Format tanggal harus YYYY-MM-DD.' }
  }

  const gambarUrl = typeof body.gambar_url === 'string' ? body.gambar_url.trim() : ''
  if (gambarUrl && !isSafeImageUrl(gambarUrl)) {
    return { error: 'URL gambar tidak valid.' }
  }

  const slug = sanitizeSlug(body.slug || judul)
  if (!slug) {
    return { error: 'Judul harus mengandung huruf atau angka agar alamat (slug) berita dapat dibuat.' }
  }

  const payload = {
    judul,
    kategori: rawKategori,
    ringkasan,
    konten,
    gambar_url: gambarUrl || null,
    published: typeof body.published === 'boolean' ? body.published : true
  }

  if (tanggal) payload.tanggal = tanggal
  // Pada saat update, jangan timpa slug kecuali eksplisit dikirim dan valid
  if (!isUpdate || body.slug) {
    payload.slug = slug
  }

  return { payload }
}

function extractStoragePath(publicUrl, bucket) {
  if (!publicUrl || typeof publicUrl !== 'string') return null
  const marker = `/storage/v1/object/public/${bucket}/`
  const idx = publicUrl.indexOf(marker)
  if (idx === -1) return null
  return decodeURIComponent(publicUrl.slice(idx + marker.length).split('?')[0])
}

// GET /api/kabar -> daftar berita publik
router.get('/', asyncHandler(async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('kabar')
    .select('*')
    .eq('published', true)
    .order('tanggal', { ascending: false })

  if (error) {
    console.error('[GET /api/kabar]', error)
    return res.status(500).json({ message: 'Gagal memuat daftar berita.' })
  }
  return res.json(data)
}))

// POST /api/kabar -> tambah berita baru (admin saja)
router.post('/', requireAuth, asyncHandler(async (req, res) => {
  const { payload, error: validationError } = validateKabarPayload(req.body || {})
  if (validationError) {
    return res.status(400).json({ message: validationError })
  }

  const { data, error } = await supabaseAdmin
    .from('kabar')
    .insert(payload)
    .select()
    .single()

  if (error) {
    if (error.code === '23505') {
      return res.status(409).json({
        message: 'Judul berita ini sudah pernah dipakai. Coba ubah sedikit judulnya.'
      })
    }
    console.error('[POST /api/kabar]', error)
    return res.status(400).json({ message: 'Gagal menyimpan berita baru.' })
  }
  return res.status(201).json(data)
}))

// PUT /api/kabar/:id -> ubah berita (admin saja)
router.put('/:id', requireAuth, asyncHandler(async (req, res) => {
  if (!UUID_REGEX.test(req.params.id)) {
    return res.status(400).json({ message: 'ID berita tidak valid.' })
  }

  const { payload, error: validationError } = validateKabarPayload(req.body || {}, { isUpdate: true })
  if (validationError) {
    return res.status(400).json({ message: validationError })
  }

  const { data, error } = await supabaseAdmin
    .from('kabar')
    .update(payload)
    .eq('id', req.params.id)
    .select()
    .maybeSingle()

  if (error) {
    if (error.code === '23505') {
      return res.status(409).json({
        message: 'Judul/alamat berita ini sudah dipakai berita lain.'
      })
    }
    console.error('[PUT /api/kabar/:id]', error)
    return res.status(400).json({ message: 'Gagal memperbarui berita.' })
  }

  if (!data) {
    return res.status(404).json({ message: 'Berita tidak ditemukan.' })
  }
  return res.json(data)
}))

// DELETE /api/kabar/:id -> hapus berita (admin saja)
router.delete('/:id', requireAuth, asyncHandler(async (req, res) => {
  if (!UUID_REGEX.test(req.params.id)) {
    return res.status(400).json({ message: 'ID berita tidak valid.' })
  }

  const { data, error } = await supabaseAdmin
    .from('kabar')
    .delete()
    .eq('id', req.params.id)
    .select('id, gambar_url')
    .maybeSingle()

  if (error) {
    console.error('[DELETE /api/kabar/:id]', error)
    return res.status(400).json({ message: 'Gagal menghapus berita.' })
  }
  if (!data) {
    return res.status(404).json({ message: 'Berita tidak ditemukan.' })
  }

  // Bersihkan file foto di Supabase Storage (best-effort)
  const storagePath = extractStoragePath(data.gambar_url, 'kabar-images')
  if (storagePath) {
    await supabaseAdmin.storage.from('kabar-images').remove([storagePath]).catch(() => {})
  }

  return res.json({ ok: true })
}))

export default router
