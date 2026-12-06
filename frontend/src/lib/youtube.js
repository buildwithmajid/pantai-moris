const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/

/**
 * Ambil ID video YouTube (11 karakter) dari berbagai bentuk link:
 * - https://www.youtube.com/watch?v=XXXXXXXXXXX
 * - https://youtu.be/XXXXXXXXXXX
 * - https://www.youtube.com/embed/XXXXXXXXXXX
 * - https://www.youtube.com/shorts/XXXXXXXXXXX
 * - https://www.youtube.com/live/XXXXXXXXXXX
 * Mengembalikan null kalau link-nya bukan link YouTube yang valid.
 */
export function getYoutubeId(url) {
  if (!url) return null
  try {
    const u = new URL(url.trim())
    const host = u.hostname.replace(/^www\./, '')
    let candidate = null

    if (host === 'youtu.be') {
      candidate = u.pathname.split('/').filter(Boolean)[0] || null
    } else if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (u.pathname === '/watch') {
        candidate = u.searchParams.get('v')
      } else {
        const parts = u.pathname.split('/').filter(Boolean)
        if (['embed', 'shorts', 'live'].includes(parts[0])) {
          candidate = parts[1] || null
        }
      }
    }

    return candidate && YOUTUBE_ID_REGEX.test(candidate) ? candidate : null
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
