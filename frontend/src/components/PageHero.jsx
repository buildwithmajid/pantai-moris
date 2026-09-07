import { useRef } from 'react'
import { useParallax } from '../lib/useParallax'
import RevealText from './RevealText'
import SectionEyebrow from './SectionEyebrow'
import BlobDecor from './BlobDecor'

/**
 * Hero banner mewah untuk halaman dalam (Profil, Pesona, Galeri, dst).
 * Kalau `image` dikasih: full-bleed foto + parallax halus + gradient.
 * Kalau `image` tidak dikasih: background dekoratif (gradient navy + blob + tekstur titik),
 * tetap mewah tanpa perlu foto.
 */
export default function PageHero({ eyebrow, title, subtitle, image, height = 'h-[380px] md:h-[440px]' }) {
  const bgRef = useRef(null)
  useParallax(bgRef, 0.18)

  return (
    <section className={'relative overflow-hidden flex items-center ' + height}>
      {image ? (
        <>
          <div ref={bgRef} className="absolute inset-0 h-[130%] -top-[15%]">
            <img src={image} alt={title} loading="eager" decoding="async" fetchpriority="high" className="w-full h-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-navy/30" />
        </>
      ) : (
        <div ref={bgRef} className="absolute inset-0 h-[130%] -top-[15%] bg-gradient-to-br from-navy via-navy-light to-navy">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(227,111,44,0.30),_transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(56,142,196,0.22),_transparent_55%)]" />
          <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle,_white_1px,_transparent_1px)] [background-size:24px_24px]" />
          <BlobDecor variant="accent" position="top-right" size={420} />
          <BlobDecor variant="teal" position="bottom-left" size={360} />
        </div>
      )}

      <div className="relative max-w-6xl mx-auto px-6 w-full text-white">
        {eyebrow && (
          <RevealText delay={80}>
            <SectionEyebrow>{eyebrow}</SectionEyebrow>
          </RevealText>
        )}
        <RevealText delay={220} as="h1" className="font-display text-4xl md:text-5xl font-semibold leading-[1.05] max-w-2xl">
          {title}
        </RevealText>
        {subtitle && (
          <RevealText delay={380}>
            <p className="mt-4 max-w-lg text-white/80 text-sm md:text-base">{subtitle}</p>
          </RevealText>
        )}
      </div>
    </section>
  )
}