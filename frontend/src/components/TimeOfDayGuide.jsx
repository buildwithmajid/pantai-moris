import { useState } from 'react'

const TIME_SLOTS = [
  {
    key: 'pagi',
    label: 'Pagi',
    jam: '06.00 – 09.00 WIB',
    suasana: 'Udara segar & laut tenang',
    grad: 'from-sky-700 via-cyan-700 to-teal-800',
    judul: 'Matahari Terbit & Aktivitas Nelayan',
    deskripsi:
      'Waktu paling tenang untuk jalan santai di pesisir yang landai sambil melihat perahu nelayan keluar-masuk muara Kali Kuto menuju TPI Tawang.',
    rekomendasi: ['Susur Pesisir Utara', 'Melihat perahu di Muara Kali Kuto', 'Sarapan kuliner pesisir sekitar TPI']
  },
  {
    key: 'siang',
    label: 'Siang',
    jam: '09.30 – 15.00 WIB',
    suasana: 'Cerah biru toska & teduh cemara',
    grad: 'from-cyan-700 via-teal-700 to-navy',
    judul: 'Warna Laut Cerah & Sabuk Cemara',
    deskripsi:
      'Saat matahari tinggi, gradasi air laut toska dan cakrawala tampak paling kontras. Area pepohonan cemara laut menjadi tempat teduh yang nyaman untuk keluarga.',
    rekomendasi: ['Berteduh di bawah Sabuk Cemara Laut', 'Wisata kuliner UMKM warga', 'Foto di ikon ecobrick "I Love MORIS"']
  },
  {
    key: 'senja',
    label: 'Senja',
    jam: '15.30 – 18.00 WIB',
    suasana: 'Langit keemasan & angin sepoi',
    grad: 'from-amber-600 via-orange-700 to-navy',
    judul: 'Jam Emas di Muara & Dua Mercusuar',
    deskripsi:
      'Momen paling populer bagi pengunjung. Cahaya sore memantul di muara Kali Kuto dengan siluet Dua Mercusuar yang menjadi penanda khas Desa Gempolsewu.',
    rekomendasi: ['Berburu foto senja di Dua Mercusuar', 'Bersantai menikmati angin sore', 'Melihat kegiatan komunitas & konservasi']
  }
]

const PRACTICAL_FACTS = [
  { label: 'Jam Operasional', value: 'Setiap hari, 06.00 – 18.00 WIB' },
  { label: 'Lokasi & Akses', value: 'Desa Gempolsewu, Kec. Rowosari, Kendal (akses motor & mobil)' },
  { label: 'Fasilitas Kawasan', value: 'Area parkir, warung UMKM pesisir, spot foto, ruang teduh cemara' },
  { label: 'Retribusi & Rombongan', value: 'Hubungi Pokdarwis Tawang Laut untuk info rombongan & konservasi' }
]

const WA_URL =
  'https://wa.me/6283109465252?text=Halo%20Pokdarwis%20Tawang%20Laut%2C%20saya%20ingin%20bertanya%20tentang%20kunjungan%20ke%20Pantai%20Moris.'

export default function TimeOfDayGuide() {
  const [slotKey, setSlotKey] = useState('senja')
  const current = TIME_SLOTS.find((s) => s.key === slotKey) || TIME_SLOTS[0]

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-stretch">
      {/* Panel interaktif pemilihan waktu kunjung (bebas nested backdrop-blur agar 60fps & tajam di semua GPU) */}
      <div className="lg:col-span-7 rounded-[26px] p-1.5 bg-white ring-1 ring-ink/10 shadow-[0_24px_50px_-24px_rgba(16,27,49,0.2)]">
        <div className={`h-full rounded-[20px] bg-gradient-to-br ${current.grad} text-white p-6 sm:p-8 flex flex-col justify-between transition-colors duration-500`}>
          <div>
            <div className="inline-flex bg-navy/35 p-1 rounded-full border border-white/20 mb-6">
              {TIME_SLOTS.map((slot) => {
                const isActive = slot.key === slotKey
                return (
                  <button
                    key={slot.key}
                    type="button"
                    onClick={() => setSlotKey(slot.key)}
                    aria-pressed={isActive}
                    className={
                      'px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ' +
                      (isActive ? 'bg-white text-navy shadow-sm' : 'text-white/90 hover:text-white')
                    }
                  >
                    {slot.label}
                  </button>
                )
              })}
            </div>

            <div className="text-xs font-medium text-white/85 tabular-nums mb-1">
              {current.jam} · {current.suasana}
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">{current.judul}</h3>
            <p className="text-sm sm:text-base text-white/90 mt-3 leading-relaxed max-w-xl">
              {current.deskripsi}
            </p>
          </div>

          <div className="mt-7 pt-5 border-t border-white/20">
            <div className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-3">
              Rekomendasi di Waktu Ini
            </div>
            <ul className="grid sm:grid-cols-3 gap-2.5">
              {current.rekomendasi.map((item) => (
                <li
                  key={item}
                  className="text-xs font-medium bg-navy/30 border border-white/20 rounded-xl px-3.5 py-3 text-white leading-snug"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Kartu Info Praktis + CTA WhatsApp & Maps */}
      <div className="lg:col-span-5 rounded-[26px] p-1.5 bg-white ring-1 ring-ink/10 shadow-[0_24px_50px_-24px_rgba(16,27,49,0.16)]">
        <div className="h-full rounded-[20px] bg-white p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-xl font-semibold text-ink mb-4">
              Informasi Praktis Pengunjung
            </h3>
            <dl className="divide-y divide-ink/10">
              {PRACTICAL_FACTS.map((fact) => (
                <div key={fact.label} className="py-3">
                  <dt className="text-xs font-semibold text-accent uppercase tracking-wider">
                    {fact.label}
                  </dt>
                  <dd className="text-sm text-ink/75 mt-1 leading-snug">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center whitespace-nowrap bg-accent hover:bg-accent-dark transition-colors text-white text-sm font-medium px-4 py-3 rounded-full"
            >
              Tanya via WhatsApp ↗
            </a>
            <a
              href="https://maps.app.goo.gl/b2gNvre7mH7ndpAb7"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center whitespace-nowrap border border-ink/20 hover:border-accent hover:text-accent transition-colors text-ink text-sm font-medium px-4 py-3 rounded-full"
            >
              Google Maps ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
