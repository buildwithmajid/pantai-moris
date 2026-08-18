import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-navy text-white/70 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-16 grid gap-10 md:grid-cols-[1.1fr_0.7fr_0.7fr_1.1fr]">
        <div>
          <div className="font-display text-xl font-semibold text-white mb-4">Pantai Moris</div>
          <p className="max-w-xs text-sm leading-relaxed">
            Destinasi wisata pesisir di Desa Gempolsewu yang menawarkan harmoni alam.
          </p>
        </div>
        <div>
          <div className="eyebrow text-white/50 mb-4">Navigasi</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/profil" className="hover:text-white">Tentang</Link></li>
            <li><Link to="/pesona" className="hover:text-white">Pesona</Link></li>
            <li><Link to="/kabar" className="hover:text-white">Kabar</Link></li>
          </ul>
        </div>
        <div>
          <div className="eyebrow text-white/50 mb-4">Bantuan</div>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Kontak</a></li>
            <li><a href="#" className="hover:text-white">Privasi</a></li>
            <li><a href="#" className="hover:text-white">Syarat</a></li>
          </ul>
        </div>
        <div>
  <div className="eyebrow text-white/50 mb-4">Lokasi</div>
  <div className="rounded-xl overflow-hidden h-[160px]">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2214.035672256454!2d110.03635739190675!3d-6.906375948740219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7047ee53d0d275%3A0xe7714372b5130ee1!2sPantai%20Tawang!5e0!3m2!1sid!2sid!4v1786437489397!5m2!1sid!2sid"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      title="Lokasi Pantai Moris"
    />
  </div>
</div>
      </div>
      
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col md:flex-row gap-2 justify-between text-xs text-white/40">
          <span>© {new Date().getFullYear()} Pokdarwis Pantai Moris. Terpelihara dalam Harmoni.</span>
          <span>Desa Gempolsewu, Jawa Tengah</span>
        </div>
      </div>
    </footer>
  )
}
