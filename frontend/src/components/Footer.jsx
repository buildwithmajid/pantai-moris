import { Link } from 'react-router-dom'

const NAV = [
  { to: '/', label: 'Beranda' },
  { to: '/profil', label: 'Profil' },
  { to: '/pesona', label: 'Pesona' },
  { to: '/galeri', label: 'Galeri' },
  { to: '/kabar', label: 'Kabar' }
]

const INSTITUSI = [
  { nama: 'Pendidikan', logo: '/images/logo-pendidikan.png' },
  { nama: 'Kemendiktisaintek', logo: '/images/logo-kemendiktisaintek.png' },
  { nama: 'Universitas Diponegoro', logo: '/images/logo-undip.png' },
  { nama: 'Universitas Wahid Hasyim', logo: '/images/logo-unwahas.png' },
  { nama: 'KKN Tematik Tim 133', logo: '/images/logo-kkn-133.png' }
]

const SOSMED = [
  { nama: 'Instagram', href: 'https://www.instagram.com/pokdarwis.tawanglaut/', label: 'IG' },
 
]

function IconPin() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}
function IconPhone() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  )
}
function IconClock() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  )
}
function IconChevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}
function IconArrowUp() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  )
}

export default function Footer() {
  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-white border-t border-ink/10 text-ink/70">
      <div className="max-w-6xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-[1.3fr_0.8fr_0.9fr_1fr]">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-lg bg-navy flex items-center justify-center shrink-0">
              <span className="text-white font-display font-bold text-sm">PM</span>
            </div>
            <div>
              <div className="font-display font-semibold text-ink leading-tight">Pantai Moris</div>
              <div className="text-xs text-ink/50">Kec. Rowosari, Kab. Kendal, Jawa Tengah</div>
            </div>
          </div>

          <div className="flex items-start gap-2 text-sm mt-4">
            <span className="mt-0.5 text-accent shrink-0"><IconPin /></span>
            <span>Desa Gempolsewu, Kecamatan Rowosari, Kabupaten Kendal, Jawa Tengah 51354</span>
          </div>

          <div className="flex items-center gap-3 mt-5">
            {SOSMED.map((s) => (
              <a
                key={s.nama}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.nama}
                className="w-9 h-9 rounded-full border border-ink/15 flex items-center justify-center text-xs font-semibold hover:border-accent hover:text-accent transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>

          <div className="border-t border-ink/10 mt-6 pt-5">
            <p className="text-xs text-ink/50 leading-relaxed">
             Website ini dihasilkan dari Program Desa Binaan Kemendiktisaintek, 
              Universitas Diponegoro dan Universitas Wahid Hasyim.
            </p>
            <div className="flex items-center gap-3 mt-4">
              {INSTITUSI.map((it) => (
                <img key={it.nama} src={it.logo} alt={it.nama} title={it.nama} loading="lazy" decoding="async" width="36" height="36" className="w-9 h-9 rounded-full object-contain border border-ink/10 p-1" />
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wide text-ink mb-1">Navigasi Halaman</div>
          <div className="w-8 h-0.5 bg-accent mb-4" />
          <ul className="space-y-3 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="flex items-center gap-1.5 font-medium text-ink/80 hover:text-accent transition-colors">
                  <IconChevron />
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wide text-ink mb-1">Hubungi Kami</div>
          <div className="w-8 h-0.5 bg-accent mb-4" />
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-2.5">
              <span className="text-accent mt-0.5"><IconPhone /></span>
              <div>
                <a href="tel:+6283109465252" className="block font-medium text-ink hover:text-accent transition-colors">
                  0831-0946-5252
                </a>
                <a
                  href="https://wa.me/6283109465252?text=Halo%20Pokdarwis%20Tawang%20Laut%2C%20saya%20ingin%20bertanya%20tentang%20Pantai%20Moris."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs font-medium text-accent hover:underline mt-0.5"
                >
                  Chat via WhatsApp ↗
                </a>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-accent mt-0.5"><IconClock /></span>
              <div>
                <div className="font-semibold text-ink">Jam Operasional:</div>
                <div>Setiap hari, 06.00 – 18.00 WIB</div>
              </div>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wide text-ink mb-1">Peta Lokasi</div>
          <div className="w-8 h-0.5 bg-accent mb-4" />
          <div className="relative rounded-xl overflow-hidden border border-ink/10 h-[150px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2214.035672256454!2d110.03635739190675!3d-6.906375948740219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7047ee53d0d275%3A0xe7714372b5130ee1!2sPantai%20Tawang!5e0!3m2!1sid!2sid!4v1786437489397!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Lokasi Pantai Moris"
            />
            <a href="https://maps.app.goo.gl/b2gNvre7mH7ndpAb7" target="_blank" rel="noopener noreferrer" className="absolute top-2 left-2 bg-white text-ink text-xs font-medium px-2.5 py-1.5 rounded-md shadow flex items-center gap-1 hover:text-accent transition-colors">
              Maps ↗
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-ink/10 bg-mist">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center gap-3 justify-between text-xs text-ink/50">
          <span>© {new Date().getFullYear()} Pokdarwis Tawang Laut. Semua hak dilindungi.</span>
          <div className="flex items-center gap-6">
            <button type="button" onClick={scrollTop} className="flex items-center gap-1 font-medium text-ink/70 hover:text-accent transition-colors">
              Ke atas <IconArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}