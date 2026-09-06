import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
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

function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      {/* ===== Halaman Pengunjung ===== */}
      <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
      <Route path="/profil" element={<PublicLayout><Profil /></PublicLayout>} />
      <Route path="/pesona" element={<PublicLayout><Pesona /></PublicLayout>} />
      <Route path="/pesona/sejarah-geologi" element={<PublicLayout><SejarahGeologi /></PublicLayout>} />
      <Route path="/kabar" element={<PublicLayout><Kabar /></PublicLayout>} />
      <Route path="/kabar/:slug" element={<PublicLayout><KabarDetail /></PublicLayout>} />
      <Route path="/galeri" element={<PublicLayout><Galeri /></PublicLayout>} />
      {/* ===== Halaman Admin ===== */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="kabar" element={<AdminKabarList />} />
        <Route path="kabar/baru" element={<AdminKabarForm />} />
        <Route path="kabar/:id" element={<AdminKabarForm />} />
      </Route>
    </Routes>
  )
}
