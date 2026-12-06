import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'

// Pastikan env minimal tersedia sebelum import app (untuk CI tanpa .env lokal)
process.env.SUPABASE_URL ||= 'https://example.supabase.co'
process.env.SUPABASE_SERVICE_ROLE_KEY ||= 'test-service-role-key'

const { default: app } = await import('../src/app.js')

let server
let baseUrl

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const { port } = server.address()
      baseUrl = `http://127.0.0.1:${port}`
      resolve()
    })
  })
})

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve))
  }
})

test('GET / returns ok health response with security headers', async () => {
  const res = await fetch(`${baseUrl}/`)
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('x-powered-by'), null)
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff')
  assert.equal(res.headers.get('x-frame-options'), 'DENY')
  const json = await res.json()
  assert.deepEqual(json, { ok: true, name: 'Pantai Moris API' })
})

test('GET unknown route returns 404 JSON', async () => {
  const res = await fetch(`${baseUrl}/api/tidak-ada`)
  assert.equal(res.status, 404)
  const json = await res.json()
  assert.ok(json.message)
})

test('POST /api/kabar without Authorization header returns 401', async () => {
  const res = await fetch(`${baseUrl}/api/kabar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ judul: 'Test' })
  })
  assert.equal(res.status, 401)
  const json = await res.json()
  assert.ok(json.message)
})

test('PUT /api/kabar/:id without Authorization header returns 401', async () => {
  const res = await fetch(`${baseUrl}/api/kabar/not-a-uuid`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ judul: 'Test' })
  })
  assert.equal(res.status, 401)
})

test('POST with malformed JSON returns 400 JSON instead of crashing', async () => {
  const res = await fetch(`${baseUrl}/api/kabar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{invalid-json'
  })
  assert.equal(res.status, 400)
  const json = await res.json()
  assert.ok(json.message)
})
