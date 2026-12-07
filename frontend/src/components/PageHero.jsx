import { useRef } from 'react'
import { useParallax } from '../lib/useParallax'
import RevealText from './RevealText'
import SectionEyebrow from './SectionEyebrow'
import WaveDivider from './WaveDivider'

/**
 * Hero sinematik untuk halaman dalam (Profil, Pesona, Galeri, Kabar, Geologi).
 * Mendukung foto latar parallax, kilau cahaya matahari halus, dan tepi gelombang bawah.
 */
export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image = '/images/pantaimoris.jpg',
  height = 'min-h-[380px] md:min-h-[450px]',
  bottomColor = '#F5F7FB'
}) {
  const bgRef = useRef(null)
  useParallax(bgRef, 0.18)

  return (
    <section className={'relative overflow-hidden flex flex-col justify-between bg-navy ' + height}>
      <div ref={bgRef} className="absolute inset-0 h-[130%] -top-[15%]">
        <img
          src={image}
          alt={title}
          loading="eager"
          decoding="async"
          fetchpriority="high"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Overlay atmosfer laut biru-gelap agar tipografi tetap kontras */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#07223a]/85 via-[#0b3957]/60 to-[#0e5a78]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#081d33]/90 via-transparent to-[#081d33]/35" />

      <div aria-hidden="true" className="h-6" />

      <div className="relative max-w-6xl mx-auto px-6 py-12 w-full text-white">
        {eyebrow && (
          <RevealText delay={70}>
            <SectionEyebrow>{eyebrow}</SectionEyebrow>
          </RevealText>
        )}
        <RevealText delay={180} as="h1" className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.06] max-w-3xl [text-shadow:0_2px_10px_rgba(3,16,32,0.45)]">
          {title}
        </RevealText>
        {subtitle && (
          <RevealText delay={310}>
            <p className="mt-4 max-w-xl text-white/85 text-sm md:text-base leading-relaxed">{subtitle}</p>
          </RevealText>
        )}
      </div>

      <div className="relative z-10">
        <WaveDivider
          color={bottomColor}
          layerColor="rgba(255, 255, 255, 0.25)"
          backColor="rgba(25, 188, 196, 0.2)"
        />
      </div>
    </section>
  )
}
