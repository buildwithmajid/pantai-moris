import { useEffect, useRef, useState } from 'react'

export default function FadeIn({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    if (visible) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [visible])

  return (
    <Tag
      ref={ref}
      style={visible ? undefined : { transitionDelay: `${delay}ms` }}
      className={
        'transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ' +
        (visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8') +
        ' ' + className
      }
    >
      {children}
    </Tag>
  )
}
