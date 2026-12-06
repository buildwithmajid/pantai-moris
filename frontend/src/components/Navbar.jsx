import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate, NavLink } from 'react-router-dom'
import { IconCompass } from './Icons'

const links = [
  { to: '/', label: 'Beranda' },
  { to: '/profil', label: 'Profil' },
  { to: '/pesona', label: 'Pesona' },
  { to: '/galeri', label: 'Galeri' },
  { to: '/kabar', label: 'Kabar' }
]

/**
 * Logo resmi Pantai Moris yang ditampilkan di bilah navigasi.
 */
function CoastalBrandCrest() {
  return (
    <img
      src="/images/logo-pantai-moris.png"
      alt=""
      aria-hidden="true"
      width="40"
      height="40"
      className="w-10 h-10 object-contain drop-shadow-[0_2px_8px_rgba(4,20,38,0.45)] shrink-0 transition-transform duration-300 group-hover:scale-105"
    />
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [pill, setPill] = useState({ left: 0, width: 0, opacity: 0 })
  const location = useLocation()
  const navigate = useNavigate()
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

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  function handleLinkClick() {
    setOpen(false)
  }

  function handleGoToMap() {
    setOpen(false)
    if (isHome) {
      document.getElementById('peta-kawasan')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    navigate('/')
    setTimeout(() => {
      document.getElementById('peta-kawasan')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 650)
  }

  return (
    <header
      ref={headerRef}
      className={
        'fixed top-0 inset-x-0 z-50 transition-all duration-300 ' +
        (transparent
          ? 'bg-gradient-to-b from-[#041425]/65 to-transparent'
          : 'bg-gradient-to-r from-[#f3fafd]/[0.98] via-white/[0.98] to-[#fef8f2]/[0.98] md:from-[#f2fafd]/[0.94] md:via-white/[0.94] md:to-[#fef8f2]/[0.94] md:backdrop-blur-md border-b border-cyan-500/15 shadow-[0_10px_32px_-16px_rgba(12,84,130,0.3)]')
      }
    >
      <div
        className={
          'max-w-6xl mx-auto px-6 flex items-center justify-between gap-4 transition-all duration-300 ' +
          (scrolled ? 'h-[60px]' : 'h-[70px]')
        }
      >
        <NavLink to="/" className="group flex items-center gap-2.5 shrink-0" onClick={handleLinkClick}>
          <CoastalBrandCrest />
          <div className="leading-tight">
            {transparent ? (
              <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] group-hover:brightness-110 transition-[filter] block">
                Pantai <span className="text-amber-300">Moris</span>
              </span>
            ) : (
              <span className="font-display text-lg sm:text-xl font-semibold tracking-tight bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-move bg-gradient-to-r from-[#072a45] via-[#0d6280] to-[#c85a1e] group-hover:brightness-110 transition-[filter] block">
                Pantai Moris
              </span>
            )}
            <span
              className={
                'hidden sm:block text-[9.5px] font-semibold uppercase tracking-[0.2em] ' +
                (transparent ? 'text-cyan-200/85' : 'text-[#0c5482]/85')
              }
            >
              Gempolsewu · Kendal
            </span>
          </div>
        </NavLink>

        <div className="flex items-center gap-2.5">
          {/* Menu desktop di dalam dock bernuansa kaca pesisir */}
          <nav
            ref={navRef}
            aria-label="Navigasi utama"
            className={
              'hidden md:flex items-center gap-0.5 text-sm relative rounded-full px-1.5 py-1 border transition-colors ' +
              (transparent
                ? 'bg-[#071f36]/45 backdrop-blur-md border-cyan-200/25 text-white/85'
                : 'bg-white/75 border-[#0c5482]/10 text-ink/70 shadow-inner')
            }
          >
            <span
              aria-hidden="true"
              className={
                'absolute top-1/2 -translate-y-1/2 h-8 rounded-full border transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] pointer-events-none ' +
                (transparent
                  ? 'bg-gradient-to-r from-accent/85 to-[#0c5482]/85 border-cyan-200/45 shadow-sm'
                  : 'bg-gradient-to-r from-cyan-500/15 to-accent/15 border-[#0c5482]/25')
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
                    : isActive ? 'text-[#0c5482] font-semibold' : 'hover:text-ink')
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          {/* Tombol pintasan Peta Spot Pesisir bergaya kompas pantai */}
          <button
            type="button"
            onClick={handleGoToMap}
            className={
              'hidden lg:inline-flex items-center gap-1.5 rounded-full text-xs font-semibold px-3.5 py-2 transition-all ' +
              (transparent
                ? 'bg-white/15 hover:bg-accent text-white border border-white/25 hover:border-accent backdrop-blur-md'
                : 'bg-gradient-to-r from-[#0c5482] to-[#0e7490] hover:from-accent hover:to-accent-dark text-white shadow-sm')
            }
          >
            <IconCompass className="w-3.5 h-3.5" />
            <span>Peta Spot</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className={
              'md:hidden w-10 h-10 flex items-center justify-center rounded-xl active:scale-90 transition-all ' +
              (transparent
                ? 'bg-[#071f36]/45 border border-cyan-200/25 hover:bg-white/15'
                : 'bg-[#0c5482]/5 border border-[#0c5482]/15 hover:bg-[#0c5482]/10')
            }
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            aria-controls="mobile-nav-menu"
          >
            <span className="relative w-5 h-4 block" aria-hidden="true">
              <span className={'absolute left-0 right-0 h-0.5 transition-all duration-300 ' + (open ? 'top-[7px] rotate-45 bg-accent' : 'top-0 ' + (transparent ? 'bg-white' : 'bg-[#0c5482]'))} />
              <span className={'absolute left-0 right-0 top-[7px] h-0.5 transition-all duration-300 ' + (open ? 'opacity-0' : 'opacity-100 ' + (transparent ? 'bg-white' : 'bg-[#0c5482]'))} />
              <span className={'absolute left-0 right-0 h-0.5 transition-all duration-300 ' + (open ? 'top-[7px] -rotate-45 bg-accent' : 'top-[14px] ' + (transparent ? 'bg-white' : 'bg-[#0c5482]'))} />
            </span>
          </button>
        </div>
      </div>

      {/* Siluet garis pantai & buih tipis di pinggir bawah Navbar ketika di-scroll */}
      {!transparent && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[7px] inset-x-0 h-[8px] overflow-hidden"
        >
          <svg
            viewBox="0 0 1440 16"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <path
              d="M0,2 C180,14 360,0 540,8 C720,16 900,1 1080,8 C1260,15 1350,4 1440,8 L1440,0 L0,0 Z"
              fill="rgba(25, 188, 196, 0.24)"
            />
          </svg>
        </div>
      )}

      <div
        id="mobile-nav-menu"
        aria-hidden={!open}
        className={
          'md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out bg-[#f4fafd] border-t border-cyan-500/15 ' +
          (open ? 'max-h-[420px] visible opacity-100' : 'max-h-0 invisible opacity-0 pointer-events-none')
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
                'py-3.5 text-base border-b border-[#0c5482]/10 last:border-b-0 transition-all ' +
                (isActive ? 'text-accent font-semibold translate-x-1' : 'text-ink/80')
              }
            >
              {l.label}
            </NavLink>
          ))}
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={handleGoToMap}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0c5482] to-[#0e7490] text-white text-sm font-medium py-2.5"
          >
            <IconCompass className="w-4 h-4" />
            Lihat Peta Spot Pesisir
          </button>
        </nav>
      </div>
    </header>
  )
}
