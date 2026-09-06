import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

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

  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > 12) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleLinkClick() { setOpen(false) }

  return (
    <header
      className={
        'sticky top-0 z-40 bg-sand/95 backdrop-blur border-b transition-all duration-300 ' +
        (scrolled ? 'border-black/10 shadow-sm' : 'border-transparent')
      }
    >
      <div
        className={
          'max-w-6xl mx-auto px-6 flex items-center justify-between transition-all duration-300 ' +
          (scrolled ? 'h-[56px]' : 'h-[68px]')
        }
      >
        <NavLink to="/" className="font-display text-xl font-semibold tracking-tight text-ink" onClick={handleLinkClick}>
          Pantai Moris
        </NavLink>

        <nav className="hidden md:flex items-center gap-8 text-sm text-ink/80">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                'pb-1 border-b-2 transition-colors ' +
                (isActive ? 'border-accent text-ink font-medium' : 'border-transparent hover:text-ink')
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-ink/5 transition-colors"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
        >
          <span className="relative w-5 h-4 block">
            <span className={'absolute left-0 right-0 h-0.5 bg-ink transition-all duration-300 ' + (open ? 'top-[7px] rotate-45' : 'top-0')} />
            <span className={'absolute left-0 right-0 top-[7px] h-0.5 bg-ink transition-all duration-300 ' + (open ? 'opacity-0' : 'opacity-100')} />
            <span className={'absolute left-0 right-0 h-0.5 bg-ink transition-all duration-300 ' + (open ? 'top-[7px] -rotate-45' : 'top-[14px]')} />
          </span>
        </button>
      </div>

      <div
        className={
          'md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-sand border-t border-black/5 ' +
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
                'py-3.5 text-base border-b border-black/5 last:border-b-0 transition-colors ' +
                (isActive ? 'text-accent font-medium' : 'text-ink/80')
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