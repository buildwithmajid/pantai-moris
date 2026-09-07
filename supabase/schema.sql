-- =====================================================================
-- SKEMA DATABASE - PANTAI MORIS (dikelola Pokdarwis Tawang Laut)
-- Jalankan file ini di Supabase Dashboard > SQL Editor > New Query
-- =====================================================================

-- Pastikan extension untuk UUID tersedia
create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- TABEL: kabar  (berita / artikel di halaman "Kabar")
-- ---------------------------------------------------------------------
create table if not exists kabar (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  slug text not null unique,
  kategori text not null default 'Kegiatan',      -- Kegiatan | Budaya | Layanan | Konservasi | Acara ...
  ringkasan text not null,                         -- teks singkat untuk kartu
  konten text not null,                            -- isi lengkap artikel
  gambar_url text,                                 -- url gambar (Supabase Storage)
  tanggal date not null default current_date,
  published boolean not null default true,         -- admin bisa sembunyikan draft
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- TABEL: pesona  (kartu "Pesona Yang Tak Terlupakan")
-- ---------------------------------------------------------------------
create table if not exists pesona (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  deskripsi text not null,
  label text,                 -- contoh: "IKONIK", "SPOT IKONIK"
  gambar_url text,
  urutan int not null default 0,   -- untuk mengatur posisi tampil
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- TRIGGER: otomatis update kolom updated_at
-- ---------------------------------------------------------------------
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_kabar_updated_at on kabar;
create trigger trg_kabar_updated_at
before update on kabar
for each row execute procedure set_updated_at();

-- =====================================================================
-- ROW LEVEL SECURITY (RLS)
-- Pengunjung (anon) hanya boleh MEMBACA data yang published.
-- Semua tulis (insert/update/delete) hanya lewat backend (service role),
-- backend akan memverifikasi admin sudah login sebelum menulis.
-- =====================================================================
alter table kabar enable row level security;
alter table pesona enable row level security;

create policy "kabar_public_read" on kabar
  for select using (published = true);

-- Admin yang sudah login (lewat Supabase Auth) boleh melihat SEMUA berita,
-- termasuk draft yang belum published, langsung dari frontend.
create policy "kabar_admin_read_all" on kabar
  for select to authenticated using (true);

create policy "pesona_public_read" on pesona
  for select using (true);

-- Catatan: untuk KABAR, tulis (insert/update/delete) tetap lewat backend
-- Express (SUPABASE_SERVICE_ROLE_KEY) seperti sebelumnya — tidak diubah.
-- Untuk PESONA & GALERI, admin panel menulis LANGSUNG lewat Supabase Auth
-- (lebih sederhana, tidak perlu endpoint backend tambahan). Makanya kedua
-- tabel ini punya policy ALL untuk role "authenticated" di bawah.

-- ---------------------------------------------------------------------
-- TABEL: galeri  (foto dokumentasi di halaman "Galeri")
-- ---------------------------------------------------------------------
create table if not exists galeri (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  gambar_url text not null,
  urutan int not null default 0,
  created_at timestamptz not null default now()
);

alter table galeri enable row level security;

create policy "galeri_public_read" on galeri
  for select using (true);

-- Admin (siapa pun yang sudah login lewat Supabase Auth) boleh
-- tambah/ubah/hapus pesona & galeri langsung dari frontend.
create policy "pesona_admin_write" on pesona
  for all to authenticated using (true) with check (true);

create policy "galeri_admin_write" on galeri
  for all to authenticated using (true) with check (true);

insert into galeri (judul, gambar_url, urutan) values
('Muara Kali Kuto', '/images/pantaimoris.jfif', 1)
on conflict do nothing;

-- =====================================================================
-- CONTOH DATA AWAL (boleh dihapus/disesuaikan)
-- Disesuaikan dengan kegiatan nyata Pokdarwis Tawang Laut — belum ada
-- program mangrove, jadi TIDAK dimasukkan sebagai contoh berita.
-- =====================================================================
insert into kabar (judul, slug, kategori, ringkasan, konten, gambar_url, tanggal)
values
(
  'Musyawarah Pembentukan Pengurus Pokdarwis Tawang Laut',
  'musyawarah-pembentukan-pengurus-pokdarwis-tawang-laut',
  'Kegiatan',
  'Warga Desa Gempolsewu menggelar musyawarah pembentukan pengurus Pokdarwis Tawang Laut di Balai Desa Gempolsewu.',
  'Pada Rabu, 5 Agustus 2026, bertempat di Balai Desa Gempolsewu, dilaksanakan Musyawarah Pembentukan Pengurus Kelompok Sadar Wisata (Pokdarwis) Tawang Laut. Musyawarah dihadiri oleh Pemerintah Desa, tokoh masyarakat, pemuda, dan pelaku usaha, dan menghasilkan susunan kepengurusan yang akan mengelola dan mengembangkan wisata Pantai Moris secara berkelanjutan.',
  null,
  '2026-08-05'
),
(
  'Penanaman Vegetasi Cemara Laut',
  'penanaman-vegetasi-cemara-laut',
  'Konservasi',
  'Pokdarwis Tawang Laut memulai penanaman bibit cemara laut sebagai vegetasi peneduh dan sabuk hijau kawasan pesisir.',
  'Sebagai bagian dari program konservasi kawasan, Pokdarwis Tawang Laut menanam bibit cemara laut di titik-titik yang disepakati bersama. Cemara laut berfungsi sebagai vegetasi peneduh sekaligus sabuk hijau (green belt) yang membantu menahan abrasi dan angin laut. Hingga saat ini sudah lebih dari 50 bibit cemara laut ditanam dan dirawat secara berkala oleh pengurus dan warga sekitar.',
  null,
  '2026-08-10'
),
(
  'Gugur Gunung Green Action Pantai Moro Istimewa',
  'gugur-gunung-green-action-pantai-moro-istimewa',
  'Konservasi',
  'Kerja bakti gotong royong membersihkan sampah kiriman dan menata lingkungan kawasan Pantai Moris.',
  'Pokdarwis Tawang Laut bersama warga dusun dan pelaku UMKM setempat rutin menggelar kegiatan kerja bakti "Gugur Gunung Green Action" untuk membersihkan sampah kiriman dari muara Kali Kuto maupun sampah pengunjung, mencabut rumput liar, serta menata lingkungan kawasan Pantai Moro Istimewa. Kegiatan ini menjadi wujud rasa memiliki bersama terhadap kawasan wisata.',
  null,
  '2026-08-15'
)
on conflict (slug) do nothing;

insert into pesona (judul, deskripsi, label, urutan) values
('Muara Kali Kuto', 'Pertemuan sakral antara sungai dan samudra yang menciptakan ekosistem pesisir yang unik.', 'IKONIK', 1),
('Pesisir Utara', 'Garis pantai yang landai, sempurna untuk meditasi sore hari.', null, 2),
('Dua Mercusuar', 'Penanda khas kawasan Pantai Moro Istimewa yang berfungsi sebagai penunjuk arah bagi nelayan.', null, 3),
('Budaya Gempolsewu', 'Kearifan lokal yang menyatu dengan ombak, termasuk kesenian Barongan Putro Setyo Budoyo.', null, 4)
on conflict do nothing;
