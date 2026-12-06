/**
 * Mengecilkan & mengompres gambar di browser sebelum diupload ke Supabase Storage.
 * - Membebaskan memori ImageBitmap (bitmap.close()) setelah selesai.
 * - Mempertahankan transparansi PNG (konversi ke WebP) dan melewati GIF/SVG.
 * - Menangani kegagalan decode secara aman tanpa menggantung UI.
 *
 * @param {File} file - file gambar asli dari <input type="file">
 * @param {number} maxDimension - batas lebar/tinggi terpanjang (px)
 * @param {number} quality - kualitas kompresi 0-1
 * @returns {Promise<File>} file baru yang sudah dikompres
 */
export async function compressImage(file, maxDimension = 1600, quality = 0.8) {
  if (!file?.type?.startsWith('image/')) return file
  if (file.type === 'image/gif' || file.type === 'image/svg+xml') return file

  let bitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new Error(
      'Format gambar tidak dapat dibaca browser (mis. HEIC). Silakan gunakan foto JPG, PNG, atau WebP.'
    )
  }

  try {
    let { width, height } = bitmap

    if (Math.max(width, height) > maxDimension) {
      const ratio = maxDimension / Math.max(width, height)
      width = Math.round(width * ratio)
      height = Math.round(height * ratio)
    }

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return file

    ctx.drawImage(bitmap, 0, 0, width, height)

    const outputType = file.type === 'image/png' ? 'image/webp' : 'image/jpeg'
    const ext = outputType === 'image/webp' ? '.webp' : '.jpg'

    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, outputType, quality)
    )

    if (!blob || blob.size >= file.size) return file

    const newName = file.name.replace(/\.[^.]+$/, '') + ext
    return new File([blob], newName, { type: outputType })
  } finally {
    bitmap.close?.()
  }
}
