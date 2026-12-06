const GRADIENTS = {
  accent: 'radial-gradient(circle, rgba(227,111,44,0.18) 0%, transparent 70%)',
  navy: 'radial-gradient(circle, rgba(16,27,49,0.14) 0%, transparent 70%)',
  teal: 'radial-gradient(circle, rgba(56,189,248,0.20) 0%, transparent 70%)'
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
        'absolute rounded-full pointer-events-none ' +
        (POSITIONS[position] || POSITIONS['top-right'])
      }
      style={{
        width: size,
        height: size,
        background: GRADIENTS[variant] || GRADIENTS.accent
      }}
    />
  )
}
