import { useEffect, useState } from 'react'

export default function RevealText({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const [shown, setShown] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    if (shown) return
    const t = setTimeout(() => setShown(true), delay)
    return () => clearTimeout(t)
  }, [delay, shown])

  return (
    <div className="overflow-hidden">
      <Tag
        className={
          'transition-all duration-700 ease-out motion-reduce:transition-none ' +
          (shown ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0') +
          ' ' + className
        }
      >
        {children}
      </Tag>
    </div>
  )
}
