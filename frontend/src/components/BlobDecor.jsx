const COLORS = {
  accent: 'bg-accent/20',
  navy: 'bg-navy/15',
  teal: 'bg-sky-400/20'
}

const POSITIONS = {
  'top-left': '-top-32 -left-32',
  'top-right': '-top-32 -right-32',
  'bottom-left': '-bottom-32 -left-32',
  'bottom-right': '-bottom-32 -right-32'
}

export default function BlobDecor({ variant = 'accent', position = 'top-right', size = 420 }) {
  return (
    <div
      aria-hidden="true"
      className={
        'absolute rounded-full blur-3xl pointer-events-none ' +
        (COLORS[variant] || COLORS.accent) + ' ' +
        (POSITIONS[position] || POSITIONS['top-right'])
      }
      style={{ width: size, height: size }}
    />
  )
}