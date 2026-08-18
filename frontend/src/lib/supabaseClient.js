import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    '[Pantai Moris] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY belum diisi. ' +
    'Salin frontend/.env.example menjadi frontend/.env dan isi nilainya.'
  )
}

// Client ini dipakai di sisi PENGUNJUNG untuk MEMBACA data publik (aman,
// karena hanya memakai anon key + dibatasi Row Level Security di Supabase),
// dan di sisi ADMIN untuk proses LOGIN (Supabase Auth).
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
