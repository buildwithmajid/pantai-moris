import { useEffect } from 'react'
import { getYoutubeEmbedUrl } from '../lib/youtube'

export default function Lightbox({ photos, index, onClose, onPrev, onNext }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, onPrev, onNext])

  if (index === null) return null
  const photo = photos[index]
  const isVideo = photo.tipe === 'video'
  const embedUrl = isVideo ? getYoutubeEmbedUrl(photo.videoUrl, { autoplay: true }) : null

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center px-4" onClick={onClose}>
      <button
        onClick={onClose}
        className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xl transition-colors"
        aria-label="Tutup"
      >
        ✕
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onPrev() }}
        className="absolute left-3 md:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xl transition-colors"
        aria-label="Sebelumnya"
      >
        ‹
      </button>

      <div className="max-w-4xl max-h-[80vh] w-full" onClick={(e) => e.stopPropagation()}>
        {isVideo && embedUrl ? (
          <div className="w-full aspect-video rounded-lg overflow-hidden bg-black">
            <iframe
              src={embedUrl}
              title={photo.judul || 'Video Pantai Moris'}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <img
            src={photo.url}
            alt={photo.judul || 'Foto Pantai Moris'}
            loading="eager"
            decoding="async"
            className="w-full h-full max-h-[80vh] object-contain rounded-lg"
          />
        )}
        {photo.judul && <p className="text-white/70 text-center text-sm mt-3">{photo.judul}</p>}
      </div>

      <button
        onClick={(e) => { e.stopPropagation(); onNext() }}
        className="absolute right-3 md:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xl transition-colors"
        aria-label="Berikutnya"
      >
        ›
      </button>
    </div>
  )
}