import { useEffect, useRef } from 'react'
import { getYoutubeEmbedUrl } from '../lib/youtube'

export default function Lightbox({ photos = [], index, onClose, onPrev, onNext }) {
  const dialogRef = useRef(null)
  const touchStartXRef = useRef(null)
  const photo = index !== null ? photos[index] : null
  const isOpen = Boolean(photo)
  const hasMultiple = photos.length > 1

  // Sinkronisasi native <dialog> top-layer modal dengan prop isOpen
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  // Navigasi panah kiri/kanan HANYA aktif ketika lightbox benar-benar terbuka
  useEffect(() => {
    if (!isOpen || !hasMultiple) return

    function handleKey(e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        onPrev()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        onNext()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, hasMultiple, onPrev, onNext])

  // Fallback klik di luar dialog (light dismiss) untuk browser tanpa dialog.closedBy (mis. Safari)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !isOpen) return
    if ('closedBy' in HTMLDialogElement.prototype) return

    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect()
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
    }

    let pressedOutside = false
    function onPointerDown(e) {
      pressedOutside = isOutside(e)
    }
    function onPointerUp(e) {
      if (pressedOutside && isOutside(e)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [isOpen])

  const isVideo = photo?.tipe === 'video'
  const embedUrl = isVideo ? getYoutubeEmbedUrl(photo?.videoUrl, { autoplay: true }) : null

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: 'any' }}
      aria-label={photo?.judul || 'Pratinjau Galeri Pantai Moris'}
      onClose={() => {
        if (isOpen) onClose()
      }}
      onTouchStart={(e) => {
        if (hasMultiple) touchStartXRef.current = e.touches[0]?.clientX ?? null
      }}
      onTouchEnd={(e) => {
        if (!hasMultiple || touchStartXRef.current === null) return
        const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current
        const delta = endX - touchStartXRef.current
        touchStartXRef.current = null
        if (delta > 50) onPrev()
        else if (delta < -50) onNext()
      }}
      className="m-auto w-[min(94vw,64rem)] max-h-[92vh] bg-transparent p-0 text-white border-0"
    >
      {photo && (
        <div className="relative flex flex-col items-center md:px-14">
          <div className="w-full flex items-center justify-between gap-4 mb-3">
            <span className="text-xs text-white/70">
              {index + 1} / {photos.length}
            </span>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              autoFocus
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center text-lg transition-colors"
              aria-label="Tutup pratinjau"
            >
              ✕
            </button>
          </div>

          <div className="relative w-full flex items-center justify-center">
            {hasMultiple && (
              <button
                type="button"
                onClick={onPrev}
                className="absolute left-2 md:-left-12 z-10 w-11 h-11 rounded-full bg-black/50 md:bg-white/15 hover:bg-white/25 text-white flex items-center justify-center text-2xl transition-colors"
                aria-label="Sebelumnya"
              >
                ‹
              </button>
            )}

            <div className="w-full">
              {isVideo && embedUrl ? (
                <div className="w-full aspect-video rounded-xl overflow-hidden bg-black">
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
                  className="w-full max-h-[76vh] object-contain rounded-xl mx-auto"
                />
              )}
            </div>

            {hasMultiple && (
              <button
                type="button"
                onClick={onNext}
                className="absolute right-2 md:-right-12 z-10 w-11 h-11 rounded-full bg-black/50 md:bg-white/15 hover:bg-white/25 text-white flex items-center justify-center text-2xl transition-colors"
                aria-label="Berikutnya"
              >
                ›
              </button>
            )}
          </div>

          {photo.judul && (
            <p className="text-white/85 text-center text-sm mt-3">{photo.judul}</p>
          )}
        </div>
      )}
    </dialog>
  )
}
