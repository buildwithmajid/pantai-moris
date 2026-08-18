import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Beranda' },
  { to: '/profil', label: 'Profil' },
  { to: '/pesona', label: 'Pesona' },
  { to: '/kabar', label: 'Kabar' }
]

export default function Navbar() {
  return (
    <header className="border-b border-black/5 bg-sand/90 backdrop-blur sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 h-[68px] flex items-center justify-between">
        <NavLink to="/" className="font-display text-xl font-semibold tracking-tight text-ink">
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
                (isActive
                  ? 'border-accent text-ink font-medium'
                  : 'border-transparent hover:text-ink')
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
