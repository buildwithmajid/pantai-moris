import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageTransition from './components/PageTransition'
import WaveTransitionOverlay from './components/WaveTransitionOverlay'
import ScrollProgress from './components/ScrollProgress'
import ScrollToTop from './components/ScrollToTop'
import ErrorBoundary from './components/ErrorBoundary'
import Home from './pages/Home'
import { oceanAudio } from './lib/oceanAudio'

// Lazy-load halaman sekunder dan seluruh panel Admin agar bundle awal tetap ringan
const Profil = lazy(() => import('./pages/Profil'))
const Pesona = lazy(() => import('./pages/Pesona'))
const SejarahGeologi = lazy(() => import('./pages/SejarahGeologi'))
const Kabar = lazy(() => import('./pages/Kabar'))
const KabarDetail = lazy(() => import('./pages/KabarDetail'))
const Galeri = lazy(() => import('./pages/Galeri'))
const NotFound = lazy(() => import('./pages/NotFound'))

const AdminLogin = lazy(() => import('./admin/AdminLogin'))
const AdminLayout = lazy(() => import('./admin/AdminLayout'))
const AdminDashboard = lazy(() => import('./admin/AdminDashboard'))
const AdminKabarList = lazy(() => import('./admin/AdminKabarList'))
const AdminKabarForm = lazy(() => import('./admin/AdminKabarForm'))
const AdminPesonaList = lazy(() => import('./admin/AdminPesonaList'))
const AdminPesonaForm = lazy(() => import('./admin/AdminPesonaForm'))
const AdminGaleriList = lazy(() => import('./admin/AdminGaleriList'))

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center text-ink/50 text-sm">
      Memuat halaman…
    </div>
  )
}

function PublicLayout() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    return oceanAudio.startAutoAmbient()
  }, [])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-navy focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm"
      >
        Lewati ke konten utama
      </a>
      <ScrollProgress />
      <WaveTransitionOverlay />
      <Navbar />
      <main id="main-content" className={isHome ? '' : 'pt-[68px]'}>
        <Suspense fallback={<PageFallback />}>
          <PageTransition />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <ScrollToTop />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          {/* ===== Halaman Pengunjung ===== */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/profil" element={<Profil />} />
            <Route path="/pesona" element={<Pesona />} />
            <Route path="/pesona/sejarah-geologi" element={<SejarahGeologi />} />
            <Route path="/kabar" element={<Kabar />} />
            <Route path="/kabar/:slug" element={<KabarDetail />} />
            <Route path="/galeri" element={<Galeri />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* ===== Halaman Admin (tanpa transisi/navbar publik) ===== */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="kabar" element={<AdminKabarList />} />
            <Route path="kabar/baru" element={<AdminKabarForm />} />
            <Route path="kabar/:id" element={<AdminKabarForm />} />
            <Route path="pesona" element={<AdminPesonaList />} />
            <Route path="pesona/baru" element={<AdminPesonaForm />} />
            <Route path="pesona/:id" element={<AdminPesonaForm />} />
            <Route path="galeri" element={<AdminGaleriList />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}
