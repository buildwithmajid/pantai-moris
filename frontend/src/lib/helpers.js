export const KATEGORI_KABAR = [
  'Kegiatan',
  'Budaya',
  'Layanan',
  'Konservasi',
  'Acara',
  'Pengembangan'
]

/**
 * Format tanggal ISO (YYYY-MM-DD) secara aman tanpa geser zona waktu UTC.
 */
export function formatTanggalID(dateStr) {
  if (!dateStr) return ''
  const match = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})/)
  const date = match
    ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    : new Date(dateStr)

  if (Number.isNaN(date.getTime())) return String(dateStr)
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  })
}

/**
 * Tanggal hari ini (YYYY-MM-DD) dalam zona waktu WIB (Asia/Jakarta).
 */
export function getTodayWIB() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date())
}

/**
 * Bersihkan nama file sebelum diunggah ke Supabase Storage agar bebas karakter ilegal.
 */
export function sanitizeFileName(name) {
  const cleaned = String(name || 'gambar.jpg')
    .normalize('NFKD')
    .replace(/[^\w.-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
  return cleaned || 'gambar.jpg'
}

/**
 * Ekstrak path object di dalam bucket Supabase Storage dari public URL.
 * Mengembalikan null jika URL bukan berasal dari bucket tersebut.
 */
export function extractStoragePath(publicUrl, bucket) {
  if (!publicUrl || typeof publicUrl !== 'string') return null
  const marker = `/storage/v1/object/public/${bucket}/`
  const idx = publicUrl.indexOf(marker)
  if (idx === -1) return null
  try {
    return decodeURIComponent(publicUrl.slice(idx + marker.length).split('?')[0])
  } catch {
    return publicUrl.slice(idx + marker.length).split('?')[0]
  }
}
