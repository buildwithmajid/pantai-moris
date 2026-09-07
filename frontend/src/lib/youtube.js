/**
 * Ambil ID video YouTube dari berbagai bentuk link:
 * - https://www.youtube.com/watch?v=XXXXXXXXXXX
 * - https://youtu.be/XXXXXXXXXXX
 * - https://www.youtube.com/embed/XXXXXXXXXXX
 * - https://www.youtube.com/shorts/XXXXXXXXXXX
 * Mengembalikan null kalau link-nya bukan link YouTube yang valid.
 */
export function getYoutubeId(url) {
  if (!url) return null
  try {
    const u = new URL(url.trim())
    const host = u.hostname.replace('www.', '')

    if (host === 'youtu.be') {
      return u.pathname.slice(1) || null
    }
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (u.pathname === '/watch') return u.searchParams.get('v')
      if (u.pathname.startsWith('/embed/')) return u.pathname.split('/embed/')[1]
      if (u.pathname.startsWith('/shorts/')) return u.pathname.split('/shorts/')[1]
    }
    return null
  } catch {
    return null
  }
}

export function getYoutubeThumbnail(url) {
  const id = getYoutubeId(url)
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null
}

export function getYoutubeEmbedUrl(url, { autoplay = false } = {}) {
  const id = getYoutubeId(url)
  if (!id) return null
  return `https://www.youtube-nocookie.com/embed/${id}${autoplay ? '?autoplay=1&rel=0' : '?rel=0'}`
}
