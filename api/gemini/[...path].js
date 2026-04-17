/**
 * Vercel serverless proxy: forwards POST /api/gemini/* to Google Generative Language API.
 * Set GEMINI_API_KEY or GOOGLE_API_KEY in Vercel Project → Settings → Environment Variables.
 * Do not use the VITE_ prefix for the key (keeps it server-only).
 */

async function readRawBody(req) {
  const chunks = []
  for await (const chunk of req) {
    chunks.push(chunk)
  }
  return Buffer.concat(chunks)
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }
  if (req.method !== 'POST') {
    res.status(405).setHeader('Allow', 'POST, OPTIONS').end('Method Not Allowed')
    return
  }

  const key = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY
  if (!key) {
    res
      .status(503)
      .setHeader('Content-Type', 'application/json')
      .end(
        JSON.stringify({
          error:
            'Gemini proxy: set GEMINI_API_KEY (or GOOGLE_API_KEY) in Vercel environment variables.',
        }),
      )
    return
  }

  const segments = req.query.path
  const pathPart = Array.isArray(segments)
    ? segments.join('/')
    : typeof segments === 'string'
      ? segments
      : ''

  if (!pathPart) {
    res.status(400).end('Missing path')
    return
  }

  const targetUrl = `https://generativelanguage.googleapis.com/${pathPart}`

  let body
  try {
    body = await readRawBody(req)
  } catch {
    res.status(400).end('Invalid body')
    return
  }

  try {
    const upstream = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': req.headers['content-type'] || 'application/json',
        'x-goog-api-key': key,
      },
      body,
    })

    const text = await upstream.text()
    const ct = upstream.headers.get('content-type') || 'application/json'
    res.status(upstream.status).setHeader('Content-Type', ct).end(text)
  } catch (err) {
    console.error('[api/gemini]', err)
    res.status(502).setHeader('Content-Type', 'application/json').end(
      JSON.stringify({
        error: 'Upstream request failed.',
      }),
    )
  }
}
