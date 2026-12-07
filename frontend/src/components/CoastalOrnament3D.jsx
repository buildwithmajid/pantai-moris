/**
 * Ornamen 3D bertema laut berlatar transparan (pre-rendered WebP < 36 KB)
 * dengan animasi miring ringan murni CSS pada hover agar tetap 60fps di HP.
 */
export default function CoastalOrnament3D({ src, sizeClass = 'w-16 h-16 sm:w-20 sm:h-20', className = '' }) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      width="160"
      height="160"
      className={
        'shrink-0 select-none pointer-events-none object-contain drop-shadow-[0_12px_20px_rgba(11,34,57,0.22)] transition-transform duration-500 ease-out ' +
        sizeClass +
        ' ' +
        className
      }
    />
  )
}
