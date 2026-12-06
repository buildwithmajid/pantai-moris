import { useCallback, useEffect, useRef, useState } from 'react'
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
  const headerRef = useRef(null)
  const linkRefs = useRef({})
  const navRef = useRef(null)

  const isHome = location.pathname === '/'
  const transparent = isHome && !scrolled && !open

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const updatePill = useCallback(() => {
    const activePath = links.find((l) =>
      l.to === '/' ? location.pathname === '/' : location.pathname.startsWith(l.to)
    )?.to
    const el = linkRefs.current[activePath]
    if (el && navRef.current) {
      const navBox = navRef.current.getBoundingClientRect()
      const elBox = el.getBoundingClientRect()
      setPill({ left: elBox.left - navBox.left, width: elBox.width, opacity: 1 })
    } else {
      setPill((p) => ({ ...p, opacity: 0 }))
    }
  }, [location.pathname])

  useEffect(() => {
    updatePill()
    window.addEventListener('resize', updatePill, { passive: true })
    document.fonts?.ready?.then(updatePill)
    return () => window.removeEventListener('resize', updatePill)
  }, [updatePill])

  // Tutup menu mobile dengan tombol Escape atau klik di luar header
  useEffect(() => {
    if (!open) return

    function onKeyDown(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    function onPointerDown(e) {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  // Tutup menu mobile otomatis saat berpindah halaman
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  function handleLinkClick() {
    setOpen(false)
  }

  return (
    <header
      ref={headerRef}
      className={
        'fixed top-0 inset-x-0 z-50 border-b transition-all duration-300 ' +
        (transparent
          ? 'bg-transparent border-transparent'
          : 'bg-white/85 backdrop-blur-xl border-black/10 shadow-[0_8px_30px_-15px_rgba(0,0,0,0.25)]')
      }
    >
      <div
        className={
          'max-w-6xl mx-auto px-6 flex items-center justify-between transition-all duration-300 ' +
          (scrolled ? 'h-[56px]' : 'h-[68px]')
        }
      >
        <NavLink to="/" className="group relative" onClick={handleLinkClick}>
          {transparent ? (
            <span className="font-display text-xl font-semibold tracking-tight text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] group-hover:brightness-110 transition-[filter]">
              Pantai <span className="text-accent-dark brightness-125">Moris</span>
            </span>
          ) : (
            <span className="font-display text-xl font-semibold tracking-tight bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-move bg-gradient-to-r from-navy via-accent to-sky-500 group-hover:brightness-110 transition-[filter]">
              Pantai Moris
            </span>
          )}
        </NavLink>

        <nav
          ref={navRef}
          aria-label="Navigasi utama"
          className={'hidden md:flex items-center gap-1 text-sm relative ' + (transparent ? 'text-white/85' : 'text-ink/70')}
        >
          <span
            aria-hidden="true"
            className={
              'absolute top-1/2 -translate-y-1/2 h-8 rounded-full border transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] pointer-events-none ' +
              (transparent ? 'bg-white/15 border-white/30' : 'bg-accent/10 border-accent/20')
            }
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
                (transparent
                  ? isActive ? 'text-white font-semibold' : 'hover:text-white'
                  : isActive ? 'text-accent font-semibold' : 'hover:text-ink')
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className={
            'md:hidden w-10 h-10 flex items-center justify-center rounded-lg active:scale-90 transition-all ' +
            (transparent ? 'hover:bg-white/10' : 'hover:bg-ink/5')
          }
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          aria-controls="mobile-nav-menu"
        >
          <span className="relative w-5 h-4 block" aria-hidden="true">
            <span className={'absolute left-0 right-0 h-0.5 transition-all duration-300 ' + (open ? 'top-[7px] rotate-45 bg-accent' : 'top-0 ' + (transparent ? 'bg-white' : 'bg-ink'))} />
            <span className={'absolute left-0 right-0 top-[7px] h-0.5 transition-all duration-300 ' + (open ? 'opacity-0' : 'opacity-100 ' + (transparent ? 'bg-white' : 'bg-ink'))} />
            <span className={'absolute left-0 right-0 h-0.5 transition-all duration-300 ' + (open ? 'top-[7px] -rotate-45 bg-accent' : 'top-[14px] ' + (transparent ? 'bg-white' : 'bg-ink'))} />
          </span>
        </button>
      </div>

      <div
        id="mobile-nav-menu"
        aria-hidden={!open}
        className={
          'md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white/95 backdrop-blur-xl border-t border-black/5 ' +
          (open ? 'max-h-96 visible opacity-100' : 'max-h-0 invisible opacity-0 pointer-events-none')
        }
      >
        <nav aria-label="Navigasi seluler" className="flex flex-col px-6 py-4">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              tabIndex={open ? 0 : -1}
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
