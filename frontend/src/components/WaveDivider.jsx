/**
 * Pembatas gelombang pesisir berlapis dengan tepi buih tipis yang menyatu mulus
 * ke bagian di bawah/atasnya (menggantikan kurva tunggal datar).
 */
export default function WaveDivider({
  color = '#0c5482',
  layerColor = 'rgba(25, 188, 196, 0.28)',
  backColor = 'rgba(14, 134, 158, 0.16)',
  flip = false
}) {
  return (
    <div
      className={'w-full overflow-hidden leading-none select-none -my-px ' + (flip ? 'rotate-180' : '')}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="w-full h-[58px] md:h-[88px] block"
      >
        <path
          d="M0,48 C240,98 480,10 720,44 C960,78 1200,18 1440,52 L1440,110 L0,110 Z"
          fill={backColor}
        />
        <path
          d="M0,64 C280,18 520,96 800,56 C1060,18 1260,82 1440,54 L1440,110 L0,110 Z"
          fill={layerColor}
        />
        <path
          d="M0,74 C220,104 460,36 740,68 C1000,98 1220,42 1440,70 L1440,110 L0,110 Z"
          fill={color}
        />
      </svg>
    </div>
  )
}
