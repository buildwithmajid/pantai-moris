/**
 * Skrip SEKALI JALAN untuk mengecilkan foto-foto LAMA yang sudah kadung
 * tersimpan di Supabase Storage (dari sebelum kompresi otomatis dipasang
 * di Admin Panel).
 *
 * Yang dilakukan skrip ini untuk tiap bucket (galeri-images, pesona-images,
 * kabar-images):
 *   1. List semua file di bucket itu
 *   2. Download tiap file, cek ukurannya
 *   3. Kalau lebih besar dari MAX_SIZE_KB atau lebih lebar dari MAX_DIMENSION,
 *      kecilkan & kompres jadi JPEG kualitas 80
 *   4. Upload ulang MENIMPA file yang sama (nama file tidak berubah,
 *      jadi semua referensi gambar_url di database tetap valid)
 *
 * File yang sudah cukup kecil dilewati saja (tidak disentuh).
 *
 * CARA PAKAI:
 *   1. cd backend
 *   2. npm install sharp   (sekali saja, kalau belum ada)
 *   3. pastikan file backend/.env sudah diisi SUPABASE_URL dan
 *      SUPABASE_SERVICE_ROLE_KEY (lihat backend/.env.example)
 *   4. node scripts/compress-storage.mjs
 *
 * Aman dijalankan berkali-kali — file yang sudah kecil akan otomatis dilewati.
 */

import { createClient } from '@supabase/supabase-js'
import sharp from 'sharp'
import dotenv from 'dotenv'

dotenv.config()

const SUPABASE_URL = process.env.SUPABASE_URL
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error(
    '❌ SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY belum diisi.\n' +
    '   Salin backend/.env.example jadi backend/.env dan isi dulu nilainya.'
  )
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY)

// Bucket yang mau dibereskan. Tambah/kurangi sesuai nama bucket asli di project kamu.
const BUCKETS = ['galeri-images', 'pesona-images', 'kabar-images']

const MAX_SIZE_KB = 300      // file di bawah ini dilewati, dianggap sudah cukup kecil
const MAX_DIMENSION = 1600   // lebar/tinggi maksimal setelah dikecilkan
const JPEG_QUALITY = 80

function formatKB(bytes) {
  return (bytes / 1024).toFixed(0) + ' KB'
}

async function processBucket(bucketName) {
  console.log(`\n📂 Bucket: ${bucketName}`)

  const { data: files, error: listError } = await supabase.storage.from(bucketName).list('', {
    limit: 1000
  })

  if (listError) {
    console.error(`   ⚠️  Gagal list file di bucket "${bucketName}": ${listError.message}`)
    console.error('       (Cek apakah nama bucket-nya benar, atau apakah bucket ini memang ada.)')
    return { processed: 0, skipped: 0, savedBytes: 0 }
  }

  if (!files || files.length === 0) {
    console.log('   (kosong, tidak ada file)')
    return { processed: 0, skipped: 0, savedBytes: 0 }
  }

  let processed = 0
  let skipped = 0
  let savedBytes = 0

  for (const file of files) {
    // Lewati "folder" placeholder yang kadang muncul di listing Supabase Storage
    if (!file.name || file.id === null) continue

    const originalSizeBytes = file.metadata?.size ?? 0

    if (originalSizeBytes > 0 && originalSizeBytes / 1024 <= MAX_SIZE_KB) {
      console.log(`   ⏭️  ${file.name} — ${formatKB(originalSizeBytes)}, sudah kecil, dilewati`)
      skipped++
      continue
    }

    try {
      const { data: blob, error: downloadError } = await supabase.storage
        .from(bucketName)
        .download(file.name)

      if (downloadError) throw downloadError

      const inputBuffer = Buffer.from(await blob.arrayBuffer())
      const originalSize = inputBuffer.length

      // Lewati file yang bukan gambar (misalnya kalau ada file lain kesasar di bucket)
      const isImage = /\.(jpe?g|png|webp|gif|jfif)$/i.test(file.name)
      if (!isImage) {
        console.log(`   ⏭️  ${file.name} — bukan file gambar, dilewati`)
        skipped++
        continue
      }

      const outputBuffer = await sharp(inputBuffer)
        .resize({ width: MAX_DIMENSION, height: MAX_DIMENSION, fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: JPEG_QUALITY, progressive: true, mozjpeg: true })
        .toBuffer()

      // Kalau hasil kompresi ternyata malah lebih besar (jarang terjadi), lewati saja.
      if (outputBuffer.length >= originalSize) {
        console.log(`   ⏭️  ${file.name} — hasil kompresi tidak lebih kecil, dilewati`)
        skipped++
        continue
      }

      const { error: uploadError } = await supabase.storage
        .from(bucketName)
        .upload(file.name, outputBuffer, {
          contentType: 'image/jpeg',
          upsert: true
        })

      if (uploadError) throw uploadError

      const saved = originalSize - outputBuffer.length
      savedBytes += saved
      processed++
      console.log(
        `   ✅ ${file.name} — ${formatKB(originalSize)} → ${formatKB(outputBuffer.length)} ` +
        `(hemat ${formatKB(saved)})`
      )
    } catch (err) {
      console.error(`   ❌ Gagal proses ${file.name}: ${err.message}`)
    }
  }

  return { processed, skipped, savedBytes }
}

async function main() {
  console.log('🌊 Mulai kompres foto lama di Supabase Storage...')
  console.log(`   Ambang batas: file > ${MAX_SIZE_KB}KB akan dikecilkan ke maks ${MAX_DIMENSION}px, kualitas ${JPEG_QUALITY}%\n`)

  let totalProcessed = 0
  let totalSkipped = 0
  let totalSavedBytes = 0

  for (const bucket of BUCKETS) {
    const result = await processBucket(bucket)
    totalProcessed += result.processed
    totalSkipped += result.skipped
    totalSavedBytes += result.savedBytes
  }

  console.log('\n—————————————————————————————')
  console.log(`✨ Selesai. ${totalProcessed} foto dikompres, ${totalSkipped} foto dilewati.`)
  console.log(`💾 Total penghematan: ${formatKB(totalSavedBytes)} (${(totalSavedBytes / 1024 / 1024).toFixed(2)} MB)`)
  console.log('—————————————————————————————\n')
}

main().catch((err) => {
  console.error('❌ Skrip berhenti karena error:', err)
  process.exit(1)
})
