# Pantai Moris — Website Wisata Desa Gempolsewu

Website ini punya 2 sisi:
- **Sisi Pengunjung** — Beranda, Profil, Pesona, Kabar (semua publik, sesuai desain di PDF).
- **Sisi Admin** (`/admin`) — panel super sederhana untuk Pokdarwis mengelola berita, tanpa perlu paham koding.

Struktur folder:
```
pantai-moris/
├── frontend/     React + Vite + Tailwind (yang dilihat pengunjung & admin)
├── backend/      Node.js + Express (API yang menyimpan/mengubah/menghapus data)
└── supabase/
    └── schema.sql  Skema database, tinggal dijalankan di Supabase
```

Kenapa dua bagian (frontend baca langsung ke Supabase, tulis lewat backend)?
Supaya **kunci rahasia database** (service role key) tidak pernah ada di browser —
hanya ada di server. Ini standar keamanan yang wajar untuk aplikasi seperti ini.

---

## 0. Yang perlu disiapkan dulu

- Akun [Supabase](https://supabase.com) (gratis)
- Akun [Vercel](https://vercel.com) (gratis, bisa login pakai GitHub)
- Akun [GitHub](https://github.com) — untuk menyimpan kode & menghubungkan ke Vercel
- Node.js terpasang di komputer (versi 18 ke atas) — cek dengan `node -v`
- Domain `namaproject.site` sudah dibeli (Namecheap, Niagahoster, dll)

---

## 1. Setup Database (Supabase)

1. Buka [supabase.com](https://supabase.com) → **New Project**.
   - Nama project bebas, misal `pantai-moris`.
   - Simpan **Database Password** yang dibuat, simpan baik-baik.
2. Setelah project selesai dibuat, buka menu **SQL Editor** → **New query**.
3. Copy seluruh isi file `supabase/schema.sql` dari folder proyek ini, tempel, lalu klik **Run**.
   Ini akan membuat tabel `kabar` dan `pesona`, mengatur keamanan (RLS), dan mengisi beberapa contoh data (disesuaikan dengan kegiatan nyata Pokdarwis Tawang Laut).
4. Buat tempat penyimpanan foto:
   - Buka menu **Storage** → **New bucket**.
   - Nama: `kabar-images` → centang **Public bucket** → **Create bucket**.
5. Buat akun admin (untuk login Pokdarwis):
   - Buka menu **Authentication** → **Users** → **Add user** → **Create new user**.
   - Isi email & kata sandi yang mudah diingat Pokdarwis, misal `admin@pantaimoris.id`.
   - Centang **Auto Confirm User** supaya bisa langsung dipakai login.
6. Ambil kunci API:
   - Buka menu **Settings** → **API**.
   - Catat 3 nilai ini, akan dipakai di langkah berikutnya:
     - **Project URL**
     - **anon public** key
     - **service_role** key (⚠️ ini rahasia, jangan disebar / jangan taruh di frontend)

---

## 2. Jalankan di Komputer (Development)

### Backend
```bash
cd backend
npm install
cp .env.example .env
```
Buka file `.env`, isi:
```
SUPABASE_URL=...          # Project URL dari langkah 1.6
SUPABASE_SERVICE_ROLE_KEY=...   # service_role key dari langkah 1.6
FRONTEND_URL=http://localhost:5173
PORT=4000
```
Jalankan:
```bash
npm run dev
```
Backend berjalan di `http://localhost:4000`.

### Frontend
Buka terminal baru:
```bash
cd frontend
npm install
cp .env.example .env
```
Buka file `.env`, isi:
```
VITE_SUPABASE_URL=...        # Project URL dari langkah 1.6
VITE_SUPABASE_ANON_KEY=...   # anon public key dari langkah 1.6
VITE_API_URL=http://localhost:4000
```
Jalankan:
```bash
npm run dev
```
Buka `http://localhost:5173` di browser — website pengunjung sudah bisa dilihat.
Buka `http://localhost:5173/admin/login` untuk masuk ke panel admin
(pakai email & kata sandi yang dibuat di langkah 1.5).

---

## 3. Ganti Foto Placeholder

Semua kotak foto di desain saat ini masih gradien warna sementara (`PhotoBlock`
component) karena belum ada foto asli. Setelah Pokdarwis punya foto Pantai Moris:

1. Taruh file foto di `frontend/public/images/` (misal `hero.jpg`, `muara.jpg`).
2. Di file halaman (`src/pages/Home.jsx`, dst), ganti:
   ```jsx
   <PhotoBlock className="..." />
   ```
   menjadi:
   ```jsx
   <img src="/images/hero.jpg" alt="Pantai Moris" className="w-full h-full object-cover ..." />
   ```
3. Untuk foto **berita**, tidak perlu edit kode — admin tinggal unggah lewat
   form "Tambah Berita" di panel admin, otomatis tersimpan di Supabase Storage.

---

## 4. Deploy ke Vercel

Unggah dulu folder `pantai-moris` ini ke GitHub (1 repository, berisi folder
`frontend` dan `backend`).

### A. Deploy Backend
1. Di Vercel: **Add New Project** → pilih repo GitHub tadi.
2. Saat pengaturan project, isi **Root Directory** = `backend`.
3. Framework Preset: pilih **Other**.
4. Tambahkan Environment Variables (menu Settings → Environment Variables):
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `FRONTEND_URL` (isi nanti setelah frontend punya domain, boleh isi `*` dulu sementara)
5. Deploy. Setelah selesai, catat URL-nya, misal `https://pantai-moris-api.vercel.app`.

### B. Deploy Frontend
1. **Add New Project** lagi → repo yang sama.
2. **Root Directory** = `frontend`.
3. Framework Preset: **Vite** (biasanya otomatis terdeteksi).
4. Tambahkan Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_API_URL   ` = URL backend dari langkah A.5, contoh `https://pantai-moris-api.vercel.app`
5. Deploy.
6. Kembali ke project **backend** di Vercel → update `FRONTEND_URL` dengan URL
   frontend yang baru jadi (biar CORS lebih aman), lalu **Redeploy**.

### C. Hubungkan Domain `namaproject.site`
1. Di project **frontend** Vercel → **Settings** → **Domains** → tambahkan `namaproject.site`.
2. Vercel akan menampilkan data DNS (biasanya `A record` atau `CNAME`) yang harus
   dimasukkan di panel penyedia domain (Namecheap/Niagahoster/dll).
3. Tunggu beberapa menit–jam sampai DNS aktif. Website akan bisa diakses lewat `namaproject.site`.
4. (Opsional) Untuk backend, bisa pakai subdomain seperti `api.namaproject.site`
   dengan cara yang sama di project backend.

---

## 5. Panduan Singkat untuk Admin (Pokdarwis)

Bagian ini bisa dicetak/dikirim terpisah ke Pokdarwis:

1. Buka `namaproject.site/admin/login` di HP atau komputer.
2. Masukkan email & kata sandi yang sudah diberikan.
3. Klik menu **Kelola Berita**.
4. Klik **+ Tambah Berita** untuk membuat berita baru:
   - Isi judul, kategori, tanggal, ringkasan singkat, dan isi lengkap.
   - Unggah 1 foto (klik "Pilih File").
   - Pastikan kotak "Tampilkan berita ini di website" tercentang.
   - Klik **Simpan Berita**.
5. Untuk mengubah berita lama: klik **Ubah** di daftar berita.
6. Untuk menghapus: klik **Hapus**, lalu konfirmasi.
7. Klik **Keluar** di pojok kiri bawah setelah selesai.

---

## 6. Rencana Pengembangan Lanjutan (opsional)

Saat ini panel admin baru mengelola **Kabar/Berita** (konten yang paling sering
berubah). Halaman Profil dan Pesona masih statis/semi-statis di kode, tapi
tabel `pesona` sudah disiapkan di database — bisa dibuatkan halaman admin
serupa (`AdminKabarList.jsx` bisa dijadikan contoh/pola) kalau nanti Pokdarwis
juga ingin mengubah bagian tersebut sendiri.
