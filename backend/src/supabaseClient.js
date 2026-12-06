import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
dotenv.config()

const supabaseUrl = process.env.SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error(
    '[Pantai Moris Backend] SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY wajib diisi. ' +
    'Salin backend/.env.example menjadi backend/.env dan lengkapi nilainya.'
  )
}

// Client ini memakai SERVICE ROLE KEY -> melewati RLS.
// HANYA dipakai di server, tidak pernah dikirim ke browser.
export const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})
