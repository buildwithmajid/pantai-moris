import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
dotenv.config()

const supabaseUrl = process.env.SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !serviceRoleKey) {
  console.warn(
    '[Pantai Moris Backend] SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY belum diisi. ' +
    'Salin backend/.env.example menjadi backend/.env dan isi nilainya.'
  )
}

// Client ini pakai SERVICE ROLE KEY -> bisa menulis data (melewati RLS).
// HANYA dipakai di server, tidak pernah dikirim ke browser.
export const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey)
