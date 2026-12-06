# Pantai Moris — Website Wisata Desa Gempolsewu

Website resmi kawasan wisata pesisir **Pantai Moris (Pantai Moro Istimewa)** di Desa Gempolsewu, Kecamatan Rowosari, Kabupaten Kendal — dikelola oleh **Pokdarwis Tawang Laut**.

Website ini terdiri dari 2 sisi:
- **Sisi Pengunjung** — Beranda (video hero, pesona, aktivitas, panduan kunjungan, kabar), Profil Pokdarwis, Pesona & Sejarah Geologi, Galeri (Foto & Video YouTube), serta Kabar & Detail Berita.
- **Sisi Admin (`/admin`)** — Panel pengelolaan Berita (`Kabar`), `Pesona`, dan `Galeri` (foto + link video YouTube) dengan kompresi gambar otomatis di browser.

Struktur folder:
```text
pantai-moris/
├── frontend/     React + Vite + Tailwind (halaman pengunjung & panel admin)
├── backend/      Node.js + Express (API tulis berita + keamanan role admin)
└── supabase/
    └── schema.sql  Skema tabel, RLS berbasis role admin, Storage buckets, & seed awal
```

---

## 1. Setup Database & Keamanan (Supabase)

1. Buka [supabase.com](https://supabase.com) → **New Project** (mis. `pantai-moris`).
2. Buka **SQL Editor → New query**, salin seluruh isi `supabase/schema.sql`, lalu klik **Run**.
   Skrip ini idempotent (aman dijalankan ulang) dan otomatis membuat:
   - Tabel `kabar`, `pesona`, dan `galeri` (termasuk kolom `tipe` & `video_url`).
   - Fungsi `public.is_admin()` dan Row Level Security (RLS) yang hanya mengizinkan user ber-role `admin` untuk menulis data & membaca draft.
   - 3 bucket publik Storage: `kabar-images`, `pesona-images`, dan `galeri-images` beserta policy upload/hapus khusus admin.
3. Buat akun admin Pokdarwis:
   - Buka **Authentication → Users → Add user → Create new user**.
   - Centang **Auto Confirm User**.
4. **Berikan role `admin` ke akun tersebut** di **SQL Editor**:
   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'admin@pantaimoris.id';
   ```
5. **Matikan pendaftaran publik:**
   - Buka **Authentication → Sign In / Providers** (bagian atas **User Signups**).
   - Matikan toggle **Allow new users to sign up** → **Save**.
6. Ambil kredensial di **Settings → API**: `Project URL`, `anon public` key, dan `service_role` key (khusus backend, jangan taruh di frontend).

---

## 2. Jalankan di Komputer (Development)

### Backend
```bash
cd backend
npm install
cp .env.example .env
```
Isi `backend/.env`:
```env
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
ADMIN_EMAILS=admin@pantaimoris.id
FRONTEND_URL=http://localhost:5173
PORT=4000
```
Jalankan:
```bash
npm run dev
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
```
Isi `frontend/.env`:
```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
VITE_API_URL=http://localhost:4000
```
Jalankan:
```bash
npm run dev
```
- Pengunjung: `http://localhost:5173`
- Admin: `http://localhost:5173/admin/login`

---

## 3. Pengujian (Testing) & Build

```bash
# Tes unit & utilitas frontend
cd frontend && npm test && npm run build

# Tes API & keamanan backend
cd backend && npm test
```

---

## 4. Deploy ke Vercel

Deploy 2 project terpisah dari repository yang sama:
1. **Backend** (Root Directory = `backend`, Framework Preset = `Other`):
   - Env: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_EMAILS`, `FRONTEND_URL` (boleh dipisahkan koma, mis. `https://pantaimoris.id,https://www.pantaimoris.id`).
2. **Frontend** (Root Directory = `frontend`, Framework Preset = `Vite`):
   - Env: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_API_URL` (URL backend Vercel).

---

## 5. Panduan Singkat Admin (Pokdarwis)

1. Buka `/admin/login`, masuk dengan email & kata sandi admin.
2. **Kelola Berita** (`/admin/kabar`): tambah, ubah, atur status Draft/Tampil, atau hapus berita.
3. **Kelola Pesona** (`/admin/pesona`): atur kartu daya tarik wisata beserta urutan tampil.
4. **Kelola Galeri** (`/admin/galeri`): unggah foto (otomatis dikompres) atau tempel link YouTube, serta ubah judul/urutan langsung tanpa perlu unggah ulang.
5. Klik **Keluar** di sidebar setelah selesai.
