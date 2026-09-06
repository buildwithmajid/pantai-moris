import { useEffect, useState } from 'react'

/**
 * Animasi "reveal": teks meluncur naik dari balik tirai (bukan cuma fade),
 * muncul otomatis begitu halaman dimuat (bukan menunggu discroll — cocok
 * untuk konten di hero yang sudah kelihatan sejak awal buka halaman).
 *
 * Pakai berurutan dengan delay berbeda supaya tiap baris teks muncul
 * bergantian, bukan bareng semua.
 */
export default function RevealText({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShown(true), delay)
    return () => clearTimeout(t)
  }, [delay])

  return (
    <div className="overflow-hidden">
      <Tag
        className={
          'transition-all duration-700 ease-out ' +
          (shown ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0') +
          ' ' + className
        }
      >
        {children}
      </Tag>
    </div>
  )
}