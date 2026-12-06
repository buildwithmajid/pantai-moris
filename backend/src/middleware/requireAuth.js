import { supabaseAdmin } from '../supabaseClient.js'

function getAllowedAdminEmails() {
  return (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
}

function isAdminUser(user) {
  if (!user) return false
  if (user.app_metadata?.role === 'admin') return true

  const allowedEmails = getAllowedAdminEmails()
  if (allowedEmails.length > 0 && user.email) {
    return allowedEmails.includes(user.email.toLowerCase())
  }
  return false
}

// Middleware ini memastikan pengirim request adalah admin yang terautentikasi
// DAN memiliki hak akses admin (app_metadata.role === 'admin' atau terdaftar di ADMIN_EMAILS).
export async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || ''
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null

    if (!token) {
      return res.status(401).json({ message: 'Anda belum login. Silakan masuk terlebih dahulu.' })
    }

    const { data, error } = await supabaseAdmin.auth.getUser(token)
    if (error || !data?.user) {
      return res.status(401).json({ message: 'Sesi login tidak valid atau telah berakhir. Silakan masuk kembali.' })
    }

    if (!isAdminUser(data.user)) {
      return res.status(403).json({ message: 'Akses ditolak. Akun ini tidak memiliki hak admin.' })
    }

    req.user = data.user
    return next()
  } catch (err) {
    return next(err)
  }
}
