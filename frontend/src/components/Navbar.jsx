import { useEffect, useRef, useState } from 'react'
import { useLocation, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Beranda' },
  { to: '/profil', label: 'Profil' },
  { to: '/pesona', label: 'Pesona' },
  { to: '/galeri', label: 'Galeri' },
  { to: '/kabar', label: 'Kabar' }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [pill, setPill] = useState({ left: 0, width: 0, opacity: 0 })
  const location = useLocation()
  const linkRefs = useRef({})
  const navRef = useRef(null)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const activePath = links.find((l) => (l.to === '/' ? location.pathname === '/' : location.pathname.startsWith(l.to)))?.to
    const el = linkRefs.current[activePath]
    if (el && navRef.current) {
      const navBox = navRef.current.getBoundingClientRect()
      const elBox = el.getBoundingClientRect()
      setPill({ left: elBox.left - navBox.left, width: elBox.width, opacity: 1 })
    } else {
      setPill((p) => ({ ...p, opacity: 0 }))
    }
  }, [location.pathname])

  function handleLinkClick() {
    setOpen(false)
  }

  return (
    <header
      className={
        'sticky top-0 z-40 border-b transition-all duration-300 ' +
        (scrolled
          ? 'bg-white/70 backdrop-blur-xl border-black/10 shadow-[0_8px_30px_-15px_rgba(0,0,0,0.25)]'
          : 'bg-sand/80 backdrop-blur-md border-transparent')
      }
    >
      <div
        className={
          'max-w-6xl mx-auto px-6 flex items-center justify-between transition-all duration-300 ' +
          (scrolled ? 'h-[56px]' : 'h-[68px]')
        }
      >
        <NavLink to="/" className="group relative" onClick={handleLinkClick}>
          <span className="font-display text-xl font-semibold tracking-tight bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-move bg-gradient-to-r from-navy via-accent to-sky-500 group-hover:brightness-110 transition-[filter]">
            Pantai Moris
          </span>
        </NavLink>

        <nav ref={navRef} className="hidden md:flex items-center gap-1 text-sm text-ink/70 relative">
          <span
            className="absolute top-1/2 -translate-y-1/2 h-8 rounded-full bg-accent/10 border border-accent/20 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] pointer-events-none"
            style={{ left: pill.left, width: pill.width, opacity: pill.opacity }}
          />
          {links.map((l) => (
            <NavLink
              key={l.to}
              ref={(el) => (linkRefs.current[l.to] = el)}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                'relative z-10 px-4 py-1.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 ' +
                (isActive ? 'text-accent font-semibold' : 'hover:text-ink')
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-ink/5 active:scale-90 transition-all"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
        >
          <span className="relative w-5 h-4 block">
            <span className={'absolute left-0 right-0 h-0.5 bg-ink transition-all duration-300 ' + (open ? 'top-[7px] rotate-45 bg-accent' : 'top-0')} />
            <span className={'absolute left-0 right-0 top-[7px] h-0.5 bg-ink transition-all duration-300 ' + (open ? 'opacity-0' : 'opacity-100')} />
            <span className={'absolute left-0 right-0 h-0.5 bg-ink transition-all duration-300 ' + (open ? 'top-[7px] -rotate-45 bg-accent' : 'top-[14px]')} />
          </span>
        </button>
      </div>

      <div
        className={
          'md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white/90 backdrop-blur-xl border-t border-black/5 ' +
          (open ? 'max-h-96' : 'max-h-0')
        }
      >
        <nav className="flex flex-col px-6 py-4">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={handleLinkClick}
              className={({ isActive }) =>
                'py-3.5 text-base border-b border-black/5 last:border-b-0 transition-all ' +
                (isActive ? 'text-accent font-semibold translate-x-1' : 'text-ink/80')
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}