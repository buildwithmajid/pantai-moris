import test from 'node:test'
import assert from 'node:assert/strict'
import { getYoutubeId, getYoutubeThumbnail, getYoutubeEmbedUrl } from '../src/lib/youtube.js'
import {
  KATEGORI_KABAR,
  formatTanggalID,
  getTodayWIB,
  sanitizeFileName,
  extractStoragePath
} from '../src/lib/helpers.js'

test('getYoutubeId parses standard, short, embed, shorts, live, and trailing-slash URLs', () => {
  assert.equal(getYoutubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 'dQw4w9WgXcQ')
  assert.equal(getYoutubeId('https://m.youtube.com/watch?v=dQw4w9WgXcQ&t=10s'), 'dQw4w9WgXcQ')
  assert.equal(getYoutubeId('https://youtu.be/dQw4w9WgXcQ/'), 'dQw4w9WgXcQ')
  assert.equal(getYoutubeId('https://www.youtube.com/shorts/dQw4w9WgXcQ/?feature=share'), 'dQw4w9WgXcQ')
  assert.equal(getYoutubeId('https://www.youtube.com/embed/dQw4w9WgXcQ'), 'dQw4w9WgXcQ')
  assert.equal(getYoutubeId('https://www.youtube.com/live/dQw4w9WgXcQ'), 'dQw4w9WgXcQ')
})

test('getYoutubeId rejects invalid or unsafe URLs', () => {
  assert.equal(getYoutubeId(''), null)
  assert.equal(getYoutubeId('not-a-url'), null)
  assert.equal(getYoutubeId('https://youtu.be/short'), null)
  assert.equal(getYoutubeId('https://evil.com/watch?v=dQw4w9WgXcQ'), null)
  assert.equal(getYoutubeId('javascript:alert(1)'), null)
})

test('getYoutubeThumbnail and getYoutubeEmbedUrl build nocookie URLs', () => {
  assert.equal(
    getYoutubeThumbnail('https://youtu.be/dQw4w9WgXcQ'),
    'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg'
  )
  assert.equal(
    getYoutubeEmbedUrl('https://youtu.be/dQw4w9WgXcQ', { autoplay: true }),
    'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0'
  )
  assert.equal(getYoutubeEmbedUrl('https://invalid.example.com'), null)
})

test('formatTanggalID formats YYYY-MM-DD cleanly without UTC day shift', () => {
  assert.equal(formatTanggalID('2026-08-05'), '05 Agustus 2026')
  assert.equal(formatTanggalID(''), '')
})

test('getTodayWIB returns YYYY-MM-DD format', () => {
  assert.match(getTodayWIB(), /^\d{4}-\d{2}-\d{2}$/)
})

test('sanitizeFileName removes illegal characters and spaces', () => {
  const safe = sanitizeFileName('Foto Pantai (1) #keren%.jpg')
  assert.match(safe, /^[A-Za-z0-9._-]+$/)
  assert.ok(safe.endsWith('.jpg'))
  assert.equal(sanitizeFileName(''), 'gambar.jpg')
})

test('extractStoragePath extracts object key only for matching bucket', () => {
  const url = 'https://xyz.supabase.co/storage/v1/object/public/galeri-images/1700-foto%20pantai.jpg?t=123'
  assert.equal(extractStoragePath(url, 'galeri-images'), '1700-foto pantai.jpg')
  assert.equal(extractStoragePath(url, 'kabar-images'), null)
  assert.equal(extractStoragePath('/images/pantaimoris.jpg', 'galeri-images'), null)
})

test('KATEGORI_KABAR includes Konservasi and all standard categories', () => {
  for (const cat of ['Kegiatan', 'Budaya', 'Layanan', 'Konservasi', 'Acara', 'Pengembangan']) {
    assert.ok(KATEGORI_KABAR.includes(cat), `Missing category ${cat}`)
  }
})
