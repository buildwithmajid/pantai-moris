import { Link } from 'react-router-dom'
import PhotoBlock from './PhotoBlock'
import TiltCard from './TiltCard'
import Skeleton from './Skeleton'
import FadeIn from './FadeIn'
import { IconPin, IconWaves } from './Icons'

/**
 * Grid Bento 3D Asimetris bernuansa laut untuk showcase "Pesona Yang Tak Terlupakan".
 * Dilengkapi bingkai gradien toska–koral ganda, indeks editorial, kilau 3D 60fps,
 * dan tautan langsung menuju halaman Pesona.
 */
export default function BentoPesona3D({ items = [], loading = false }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <Skeleton className="md:col-span-7 md:row-span-2 h-[320px] md:h-[500px] rounded-[28px]" />
        <Skeleton className="md:col-span-5 h-[240px] rounded-[28px]" />
        <Skeleton className="md:col-span-5 h-[240px] rounded-[28px]" />
        <Skeleton className="md:col-span-12 h-[250px] rounded-[28px]" />
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      {items.map((item, i) => {
        const isHeroCard = i === 0
        const isWideBottom = i >= 3 && items.length >= 4

        const spanClass = isHeroCard
          ? 'md:col-span-7 md:row-span-2 min-h-[340px] md:min-h-[500px]'
          : isWideBottom
            ? 'md:col-span-12 min-h-[260px] md:min-h-[280px]'
            : 'md:col-span-5 min-h-[235px] md:min-h-[240px]'

        const indexLabel = String(i + 1).padStart(2, '0')

        return (
          <FadeIn key={item.id} delay={i * 80} className={spanClass}>
            <Link to="/pesona" className="block h-full group focus-visible:outline-none">
              <div className="h-full rounded-[28px] p-[2px] bg-gradient-to-br from-[#5de2e6]/55 via-white to-accent/45 shadow-[0_24px_56px_-22px_rgba(11,34,57,0.28)] group-hover:shadow-[0_28px_64px_-18px_rgba(12,84,130,0.42)] transition-shadow duration-500">
                <div className="h-full rounded-[26px] p-1.5 bg-white">
                  <TiltCard
                    maxTilt={isHeroCard ? 5 : 7}
                    className="relative w-full h-full min-h-[inherit] rounded-[20px] overflow-hidden bg-[#08223d]"
                  >
                    {item.gambar_url ? (
                      <img
                        src={item.gambar_url}
                        alt={item.judul}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <PhotoBlock className="absolute inset-0 rounded-none" />
                    )}

                    {/* Overlay kedalaman laut & pencahayaan tepi */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06182c]/95 via-[#092440]/35 to-[#06182c]/15" />
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />

                    {/* Bar lencana atas: Nomor urut + Label + Penanda Aksi */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 rounded-full bg-[#071e34]/80 border border-cyan-300/35 px-3 py-1 shadow-md">
                        <span className="font-display text-xs font-bold text-[#5de2e6]">
                          {indexLabel}
                        </span>
                        {item.label && (
                          <>
                            <span className="w-px h-3 bg-white/25" aria-hidden="true" />
                            <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-white">
                              {item.label}
                            </span>
                          </>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-full bg-white/90 text-navy text-[11px] font-semibold px-3 py-1 shadow-sm opacity-90 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                        Detail ↗
                      </span>
                    </div>

                    {/* Panel narasi bawah */}
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <div className="flex items-center gap-2 mb-2.5">
                        <span className="h-[3px] w-9 rounded-full bg-gradient-to-r from-accent to-[#5de2e6]" />
                        {isHeroCard && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-cyan-200/95">
                            <IconPin className="w-3 h-3 text-accent" />
                            Gempolsewu, Kendal
                          </span>
                        )}
                      </div>
                      <h3
                        className={
                          'font-display font-semibold leading-snug ' +
                          (isHeroCard ? 'text-2xl md:text-3xl' : 'text-xl')
                        }
                      >
                        {item.judul}
                      </h3>
                      <p
                        className={
                          'text-white/85 mt-1.5 leading-relaxed ' +
                          (isHeroCard ? 'text-sm md:text-base max-w-lg' : 'text-sm line-clamp-2 max-w-xl')
                        }
                      >
                        {item.deskripsi}
                      </p>

                      {isWideBottom && (
                        <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-cyan-200">
                          <IconWaves className="w-3.5 h-3.5" />
                          <span>Bagian dari kawasan ekowisata &amp; geowisata Pantai Moris</span>
                        </div>
                      )}
                    </div>
                  </TiltCard>
                </div>
              </div>
            </Link>
          </FadeIn>
        )
      })}
    </div>
  )
}
