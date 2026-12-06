-- =====================================================================
-- SKEMA DATABASE - PANTAI MORIS (dikelola Pokdarwis Tawang Laut)
-- Jalankan file ini di Supabase Dashboard > SQL Editor > New Query
-- Aman dijalankan ulang (idempotent).
-- =====================================================================

-- Pastikan extension untuk UUID tersedia
create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- HELPER KEAMANAN: pastikan hanya user dengan app_metadata.role = 'admin'
-- yang boleh menulis data atau melihat draft.
-- PENTING: Matikan juga "Allow new users to sign up" di Supabase Auth!
-- ---------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

-- ---------------------------------------------------------------------
-- TABEL: kabar  (berita / artikel di halaman "Kabar")
-- ---------------------------------------------------------------------
create table if not exists kabar (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  slug text not null unique,
  kategori text not null default 'Kegiatan',      -- Kegiatan | Budaya | Layanan | Konservasi | Acara | Pengembangan
  ringkasan text not null,                         -- teks singkat untuk kartu
  konten text not null,                            -- isi lengkap artikel
  gambar_url text,                                 -- url gambar (Supabase Storage)
  tanggal date not null default current_date,
  published boolean not null default true,         -- admin bisa sembunyikan draft
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_kabar_published_tanggal on kabar (published, tanggal desc);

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

create index if not exists idx_pesona_urutan on pesona (urutan asc);

-- ---------------------------------------------------------------------
-- TABEL: galeri  (foto & video dokumentasi di halaman "Galeri")
-- ---------------------------------------------------------------------
create table if not exists galeri (
  id uuid primary key default gen_random_uuid(),
  judul text not null default '',
  gambar_url text not null,
  tipe text not null default 'foto' check (tipe in ('foto', 'video')),
  video_url text,
  urutan int not null default 0,
  created_at timestamptz not null default now()
);

-- Migrasi aman untuk database lama yang belum memiliki kolom tipe / video_url
alter table galeri add column if not exists tipe text not null default 'foto';
alter table galeri add column if not exists video_url text;
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'galeri_tipe_check'
  ) then
    alter table galeri add constraint galeri_tipe_check check (tipe in ('foto', 'video'));
  end if;
end $$;

create index if not exists idx_galeri_urutan on galeri (urutan asc);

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
-- Pengunjung publik hanya boleh MEMBACA data yang diizinkan.
-- Hanya user dengan app_metadata.role = 'admin' (via public.is_admin())
-- yang boleh membaca draft kabar atau menulis ke pesona / galeri.
-- =====================================================================
alter table kabar enable row level security;
alter table pesona enable row level security;
alter table galeri enable row level security;

drop policy if exists "kabar_public_read" on kabar;
create policy "kabar_public_read" on kabar
  for select using (published = true);

drop policy if exists "kabar_admin_read_all" on kabar;
create policy "kabar_admin_read_all" on kabar
  for select to authenticated using (public.is_admin());

drop policy if exists "pesona_public_read" on pesona;
create policy "pesona_public_read" on pesona
  for select using (true);

drop policy if exists "pesona_admin_write" on pesona;
create policy "pesona_admin_write" on pesona
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "galeri_public_read" on galeri;
create policy "galeri_public_read" on galeri
  for select using (true);

drop policy if exists "galeri_admin_write" on galeri;
create policy "galeri_admin_write" on galeri
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- =====================================================================
-- SUPABASE STORAGE BUCKETS & POLICIES
-- Bucket publik untuk foto berita, pesona, dan galeri.
-- Baca: publik | Upload / Ubah / Hapus: admin saja (public.is_admin())
-- =====================================================================
insert into storage.buckets (id, name, public)
values
  ('kabar-images', 'kabar-images', true),
  ('pesona-images', 'pesona-images', true),
  ('galeri-images', 'galeri-images', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists "moris_storage_public_read" on storage.objects;
create policy "moris_storage_public_read" on storage.objects
  for select using (bucket_id in ('kabar-images', 'pesona-images', 'galeri-images'));

drop policy if exists "moris_storage_admin_insert" on storage.objects;
create policy "moris_storage_admin_insert" on storage.objects
  for insert to authenticated
  with check (
    bucket_id in ('kabar-images', 'pesona-images', 'galeri-images')
    and public.is_admin()
  );

drop policy if exists "moris_storage_admin_update" on storage.objects;
create policy "moris_storage_admin_update" on storage.objects
  for update to authenticated
  using (
    bucket_id in ('kabar-images', 'pesona-images', 'galeri-images')
    and public.is_admin()
  );

drop policy if exists "moris_storage_admin_delete" on storage.objects;
create policy "moris_storage_admin_delete" on storage.objects
  for delete to authenticated
  using (
    bucket_id in ('kabar-images', 'pesona-images', 'galeri-images')
    and public.is_admin()
  );

-- =====================================================================
-- CONTOH DATA AWAL (idempotent — tidak menggandakan data jika dijalankan ulang)
-- =====================================================================
insert into galeri (judul, gambar_url, tipe, urutan)
select 'Muara Kali Kuto', '/images/pantaimoris.jfif', 'foto', 1
where not exists (select 1 from galeri where judul = 'Muara Kali Kuto');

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

insert into pesona (judul, deskripsi, label, urutan)
select v.judul, v.deskripsi, v.label, v.urutan
from (values
  ('Muara Kali Kuto', 'Pertemuan sakral antara sungai dan samudra yang menciptakan ekosistem pesisir yang unik.', 'IKONIK', 1),
  ('Pesisir Utara', 'Garis pantai yang landai, sempurna untuk meditasi sore hari.', null, 2),
  ('Dua Mercusuar', 'Penanda khas kawasan Pantai Moro Istimewa yang berfungsi sebagai penunjuk arah bagi nelayan.', null, 3),
  ('Budaya Gempolsewu', 'Kearifan lokal yang menyatu dengan ombak, termasuk kesenian Barongan Putro Setyo Budoyo.', null, 4)
) as v(judul, deskripsi, label, urutan)
where not exists (select 1 from pesona p where p.judul = v.judul);

-- =====================================================================
-- LANGKAH AKTIVASI ADMIN (JALANKAN SEKALI SETELAH BUAT USER DI AUTH)
-- Ganti email di bawah dengan email akun admin Pokdarwis yang dibuat:
--
-- update auth.users
-- set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
-- where email = 'admin@pantaimoris.id';
-- =====================================================================
