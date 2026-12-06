import { Navigate, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from './useAuth'

const menu = [
  { to: '/admin', label: 'Beranda Admin', icon: '🏠', end: true },
  { to: '/admin/kabar', label: 'Kelola Berita', icon: '📰' },
  { to: '/admin/pesona', label: 'Kelola Pesona', icon: '🌊' },
  { to: '/admin/galeri', label: 'Kelola Galeri', icon: '🖼️' }
]

export default function AdminLayout() {
  const user = useAuth()
  const navigate = useNavigate()

  if (user === undefined) {
    return <div className="min-h-screen flex items-center justify-center text-ink/50">Memuat…</div>
  }
  if (user === null) {
    return <Navigate to="/admin/login" replace />
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-mist flex flex-col md:flex-row">
      <aside className="md:w-64 bg-navy text-white flex md:flex-col shrink-0">
        <div className="px-6 py-6 hidden md:block">
          <div className="font-display text-xl font-semibold">Pantai Moris</div>
          <div className="text-xs text-white/50">Panel Admin</div>
        </div>
        <nav aria-label="Menu Admin" className="flex md:flex-col flex-1 px-3 gap-1 py-2 md:py-0">
          {menu.map((m) => (
            <NavLink
              key={m.to}
              to={m.to}
              end={m.end}
              title={m.label}
              aria-label={m.label}
              className={({ isActive }) =>
                'flex items-center gap-3 px-4 py-3.5 rounded-xl text-base transition-colors ' +
                (isActive ? 'bg-accent text-white font-medium' : 'text-white/70 hover:bg-white/10')
              }
            >
              <span className="text-xl" aria-hidden="true">{m.icon}</span>
              <span className="hidden md:inline">{m.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="px-3 py-2 md:py-4 mt-auto flex md:flex-col gap-1">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            title="Lihat Website"
            aria-label="Lihat Website"
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-base text-white/70 hover:bg-white/10 transition-colors"
          >
            <span className="text-xl" aria-hidden="true">🌐</span>
            <span className="hidden md:inline">Lihat Website ↗</span>
          </a>
          <button
            type="button"
            onClick={handleLogout}
            title="Keluar"
            aria-label="Keluar"
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-base text-white/70 hover:bg-white/10 transition-colors"
          >
            <span className="text-xl" aria-hidden="true">🚪</span>
            <span className="hidden md:inline">Keluar</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 px-6 md:px-10 py-8 md:py-10">
        <Outlet />
      </main>
    </div>
  )
}
