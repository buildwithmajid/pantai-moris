import { useEffect } from 'react'

const DEFAULT_TITLE = 'Pantai Moris — Wisata Pesisir Desa Gempolsewu, Kendal'
const DEFAULT_DESC =
  'Destinasi wisata pesisir utara di Desa Gempolsewu, Kecamatan Rowosari, Kabupaten Kendal — dikelola Pokdarwis Tawang Laut.'
const SITE_ORIGIN = 'https://pantaimoris.site'

/**
 * Memperbarui <title>, <meta name="description">, dan <link rel="canonical"> per halaman.
 */
export function usePageMeta({ title, description } = {}) {
  useEffect(() => {
    document.title = title ? `${title} — Pantai Moris` : DEFAULT_TITLE

    const descText = description || DEFAULT_DESC
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', descText)

    const pathname = window.location.pathname || '/'
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `${SITE_ORIGIN}${pathname}`)
  }, [title, description])
}
