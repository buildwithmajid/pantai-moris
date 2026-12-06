import { Link } from 'react-router-dom'
import WaveDivider from './WaveDivider'
import { IconArrowUp, IconChevron, IconClock, IconPhone, IconPin } from './Icons'

const NAV = [
  { to: '/', label: 'Beranda' },
  { to: '/profil', label: 'Profil' },
  { to: '/pesona', label: 'Pesona' },
  { to: '/pesona/sejarah-geologi', label: 'Sejarah Geologi' },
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

export default function Footer() {
  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-[#0B1E33] text-white/80 overflow-hidden">
      {/* Gelombang pesisir pembuka footer laut malam */}
      <div className="bg-sand">
        <WaveDivider
          color="#0B1E33"
          layerColor="rgba(25, 188, 196, 0.22)"
          backColor="rgba(11, 30, 51, 0.14)"
        />
      </div>

      {/* Cahaya horizon halus di latar belakang tanpa raster blur berat */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.14) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(227,111,44,0.12) 0%, transparent 70%)' }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-16 grid gap-10 md:grid-cols-[1.3fr_0.8fr_0.9fr_1.05fr]">
        <div>
          <div className="flex items-center gap-3.5 mb-4">
            <img
              src="/images/logo-pantai-moris.png"
              alt="Logo Resmi Pantai Moris"
              width="54"
              height="54"
              className="w-14 h-14 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)] shrink-0"
            />
            <div>
              <div className="font-display text-xl font-semibold text-white leading-tight">Pantai Moris</div>
              <div className="text-xs text-cyan-200/80">Pokdarwis Tawang Laut · Kendal</div>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-sm text-white/75 mt-4 leading-relaxed">
            <span className="mt-1 text-accent shrink-0"><IconPin /></span>
            <span>Desa Gempolsewu, Kecamatan Rowosari, Kabupaten Kendal, Jawa Tengah 51354</span>
          </div>

          <div className="flex items-center gap-3 mt-5">
            <a
              href="https://www.instagram.com/pokdarwis.tawanglaut/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-accent border border-white/15 text-xs font-medium text-white transition-colors"
            >
              <span>Instagram @pokdarwis.tawanglaut</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="border-t border-white/10 mt-6 pt-5">
            <p className="text-xs text-white/60 leading-relaxed">
              Dihasilkan melalui Program Desa Binaan Kemendiktisaintek, Universitas Diponegoro, dan Universitas Wahid Hasyim.
            </p>
            <div className="flex items-center gap-2.5 mt-4 flex-wrap">
              {INSTITUSI.map((it) => (
                <img
                  key={it.nama}
                  src={it.logo}
                  alt={it.nama}
                  title={it.nama}
                  loading="lazy"
                  decoding="async"
                  width="36"
                  height="36"
                  className="w-9 h-9 rounded-full bg-white/95 object-contain p-1 shadow-sm"
                />
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-white mb-1.5">Navigasi</div>
          <div className="w-8 h-0.5 bg-accent mb-5" />
          <ul className="space-y-3 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="flex items-center gap-1.5 text-white/75 hover:text-white transition-colors">
                  <span className="text-accent"><IconChevron /></span>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-white mb-1.5">Hubungi Kami</div>
          <div className="w-8 h-0.5 bg-accent mb-5" />
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-2.5">
              <span className="text-accent mt-0.5"><IconPhone /></span>
              <div>
                <a href="tel:+6283109465252" className="block font-medium text-white hover:text-accent transition-colors tabular-nums">
                  0831-0946-5252
                </a>
                <a
                  href="https://wa.me/6283109465252?text=Halo%20Pokdarwis%20Tawang%20Laut%2C%20saya%20ingin%20bertanya%20tentang%20Pantai%20Moris."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs font-medium text-cyan-200 hover:text-white hover:underline mt-1"
                >
                  Chat via WhatsApp ↗
                </a>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-accent mt-0.5"><IconClock /></span>
              <div>
                <div className="font-semibold text-white">Jam Operasional:</div>
                <div className="text-white/75">Setiap hari, 06.00 – 18.00 WIB</div>
              </div>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-white mb-1.5">Peta Lokasi</div>
          <div className="w-8 h-0.5 bg-accent mb-5" />
          <div className="rounded-2xl p-1 bg-white/10 border border-white/15">
            <div className="relative rounded-xl overflow-hidden h-[155px] bg-navy">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2214.035672256454!2d110.03635739190675!3d-6.906375948740219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7047ee53d0d275%3A0xe7714372b5130ee1!2sPantai%20Tawang!5e0!3m2!1sid!2sid!4v1786437489397!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Lokasi Pantai Moris"
              />
              <a
                href="https://maps.app.goo.gl/b2gNvre7mH7ndpAb7"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-2.5 left-2.5 bg-white/95 text-ink text-xs font-semibold px-3 py-1.5 rounded-full shadow flex items-center gap-1 hover:bg-accent hover:text-white transition-colors"
              >
                Maps ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-black/20">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center gap-3 justify-between text-xs text-white/60">
          <span>© {new Date().getFullYear()} Pokdarwis Tawang Laut. Semua hak dilindungi.</span>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-1.5 font-medium text-white/85 hover:text-cyan-200 transition-colors"
          >
            Ke atas <IconArrowUp />
          </button>
        </div>
      </div>
    </footer>
  )
}
