export default function WaveDivider({ color = '#EEF1F9', flip = false }) {
  return (
    <div className={'w-full overflow-hidden leading-none ' + (flip ? 'rotate-180' : '')} aria-hidden="true">
      <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="w-full h-[50px] md:h-[70px]" fill={color}>
        <path d="M0,32 C200,80 400,0 600,32 C800,64 1000,16 1200,40 L1200,80 L0,80 Z" />
      </svg>
    </div>
  )
}