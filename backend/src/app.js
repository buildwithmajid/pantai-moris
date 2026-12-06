import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import kabarRouter from './routes/kabar.js'

dotenv.config()

const app = express()
app.disable('x-powered-by')

// Security headers dasar
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  next()
})

// CORS: dukung satu atau banyak origin dipisahkan koma (mis. https://domain.id,https://www.domain.id)
const allowedOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean)

app.use(
  cors({
    origin(origin, callback) {
      // Request non-browser (curl/healthcheck) atau development lokal tanpa FRONTEND_URL
      if (!origin) return callback(null, true)
      if (allowedOrigins.includes('*')) return callback(null, true)
      if (allowedOrigins.length === 0) {
        const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)
        return callback(null, isLocal)
      }
      const normalized = origin.replace(/\/+$/, '')
      return callback(null, allowedOrigins.includes(normalized))
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
)

// Rate limiter ringan per IP khusus operasi tulis (mencegah spam / brute force)
const writeBuckets = new Map()
const RATE_WINDOW_MS = 15 * 60 * 1000
const RATE_MAX_WRITES = 60

function writeRateLimiter(req, res, next) {
  if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') {
    return next()
  }
  const ip = (req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown')
    .toString()
    .split(',')[0]
    .trim()
  const now = Date.now()
  const entry = writeBuckets.get(ip)

  if (!entry || now > entry.resetAt) {
    writeBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS })
    return next()
  }

  entry.count += 1
  if (entry.count > RATE_MAX_WRITES) {
    return res.status(429).json({
      message: 'Terlalu banyak permintaan dalam waktu singkat. Silakan coba beberapa saat lagi.'
    })
  }
  return next()
}

app.use(express.json({ limit: '100kb' }))
app.use(writeRateLimiter)

app.get('/', (req, res) => {
  res.json({ ok: true, name: 'Pantai Moris API' })
})

app.use('/api/kabar', kabarRouter)

app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint tidak ditemukan.' })
})

// Penangan error umum
app.use((err, req, res, next) => {
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ message: 'Ukuran data terlalu besar.' })
  }
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Format JSON tidak valid.' })
  }
  console.error('[Pantai Moris API Error]', err)
  return res.status(500).json({ message: 'Terjadi kesalahan pada server.' })
})

export default app
