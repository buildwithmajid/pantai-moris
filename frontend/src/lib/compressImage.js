/**
 * Mengecilkan & mengompres gambar di browser sebelum diupload ke Supabase Storage.
 * Ini penting supaya foto dari kamera HP (biasanya 3-8MB, resolusi 4000px+)
 * tidak diupload mentah-mentah, yang bikin galeri/pesona lambat dimuat di HP pengunjung.
 *
 * @param {File} file - file gambar asli dari <input type="file">
 * @param {number} maxDimension - batas lebar/tinggi terpanjang (px)
 * @param {number} quality - kualitas JPEG 0-1
 * @returns {Promise<File>} file baru yang sudah dikompres (format JPEG)
 */
export async function compressImage(file, maxDimension = 1600, quality = 0.8) {
  // Lewati file yang bukan gambar (mis. video) atau yang sudah kecil
  if (!file.type.startsWith('image/')) return file

  const bitmap = await createImageBitmap(file)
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
  ctx.drawImage(bitmap, 0, 0, width, height)

  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, 'image/jpeg', quality)
  )

  // Kalau kompresi gagal atau malah lebih besar, pakai file asli
  if (!blob || blob.size >= file.size) return file

  const newName = file.name.replace(/\.[^.]+$/, '') + '.jpg'
  return new File([blob], newName, { type: 'image/jpeg' })
}
