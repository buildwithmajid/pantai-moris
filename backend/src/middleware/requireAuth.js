import { supabaseAdmin } from '../supabaseClient.js'

// Middleware ini memastikan yang mengirim request adalah admin yang sudah
// login (lewat Supabase Auth di frontend). Token dikirim dari frontend
// sebagai header "Authorization: Bearer <token>".
export async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || ''
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null

  if (!token) {
    return res.status(401).json({ message: 'Anda belum login. Silakan masuk terlebih dahulu.' })
  }

  const { data, error } = await supabaseAdmin.auth.getUser(token)
  if (error || !data?.user) {
    return res.status(401).json({ message: 'Sesi login tidak valid. Silakan masuk kembali.' })
  }

  req.user = data.user
  next()
}
