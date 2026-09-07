import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageTransition from './components/PageTransition'
import WaveTransitionOverlay from './components/WaveTransitionOverlay'
import Home from './pages/Home'
import Profil from './pages/Profil'
import Pesona from './pages/Pesona'
import Kabar from './pages/Kabar'
import KabarDetail from './pages/KabarDetail'
import SejarahGeologi from './pages/SejarahGeologi'
import Galeri from './pages/Galeri'
import AdminLogin from './admin/AdminLogin'
import AdminLayout from './admin/AdminLayout'
import AdminDashboard from './admin/AdminDashboard'
import AdminKabarList from './admin/AdminKabarList'
import AdminKabarForm from './admin/AdminKabarForm'
import AdminPesonaList from './admin/AdminPesonaList'
import AdminPesonaForm from './admin/AdminPesonaForm'
import AdminGaleriList from './admin/AdminGaleriList'
import ScrollProgress from './components/ScrollProgress'

// Navbar & Footer statis di sini, gak ikut animasi pas pindah halaman.
// Cuma konten di dalam <PageTransition> (lewat <Outlet/>) yang animasi.
// Navbar-nya "fixed" (bukan sticky) supaya bisa transparan menyatu dengan
// hero di Beranda. Karena fixed, dia lepas dari alur normal — jadi di
// semua halaman SELAIN Beranda kita kasih padding-top manual (pt-[68px])
// biar konten nggak ketutup navbar. Beranda tidak perlu, karena hero-nya
// memang didesain full-bleed dari atas, tepat di belakang navbar transparan.
function PublicLayout() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <>
      <ScrollProgress />
      <WaveTransitionOverlay />
      <Navbar />
      <main className={isHome ? '' : 'pt-[68px]'}>
        <PageTransition />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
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
      </Route>
    </Routes>
  )
}