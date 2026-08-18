import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import kabarRouter from './routes/kabar.js'

dotenv.config()

const app = express()

app.use(cors({ origin: process.env.FRONTEND_URL || '*' }))
app.use(express.json())

app.get('/', (req, res) => {
  res.json({ ok: true, name: 'Pantai Moris API' })
})

app.use('/api/kabar', kabarRouter)

// Penangan error umum
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ message: 'Terjadi kesalahan pada server.' })
})

export default app
