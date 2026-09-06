export default function Skeleton({ className = '' }) {
  return (
    <div className={'relative overflow-hidden bg-ink/10 ' + className}>
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
    </div>
  )
}