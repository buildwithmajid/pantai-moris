/**
 * Kotak foto sementara (placeholder) dengan gradien pesisir.
 * Setelah Pokdarwis punya foto asli, cukup ganti dengan:
 *   <img src="/images/nama-file.jpg" alt="..." className="w-full h-full object-cover" />
 * di dalam pemanggilan komponen ini, atau langsung pakai tag <img>.
 */
export default function PhotoBlock({ label, className = '' }) {
  return (
    <div
      className={
        'relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-700 via-sky-700 to-amber-200 ' +
        className
      }
    >
      {label && (
        <span className="absolute bottom-4 left-4 text-[11px] tracking-wide text-white/80 bg-black/30 px-2 py-1 rounded">
          {label}
        </span>
      )}
    </div>
  )
}
