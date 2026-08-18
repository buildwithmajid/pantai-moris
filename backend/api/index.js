// Entry point khusus untuk deploy sebagai Vercel Serverless Function.
// Vercel otomatis menjalankan file di dalam folder /api sebagai function.
import serverless from 'serverless-http'
import app from '../src/app.js'

export default serverless(app)
