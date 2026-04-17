/**
 * Google Gemini generateContent → structured food intent JSON (free tier).
 * Dev: Vite proxy `/api/gemini` + `GEMINI_API_KEY` (or `GOOGLE_API_KEY`) in `.env`.
 * Prod: set `VITE_GEMINI_API_URL` to your backend, or `VITE_GEMINI_API_KEY` (not recommended).
 */

const DEFAULT_MODEL = 'gemini-2.5-flash-lite'

function generateContentUrl() {
  const custom = import.meta.env.VITE_GEMINI_API_URL
  if (custom) return custom.replace(/\/?$/, '')
  const model = import.meta.env.VITE_GEMINI_MODEL || DEFAULT_MODEL
  return `/api/gemini/v1beta/models/${model}:generateContent`
}

function buildPrompt(userInput) {
  return `You are a food recommendation assistant.

Based on user input: "${userInput}"

Return JSON in this format ONLY:
{
  "cuisine": "",
  "dish": "",
  "spicy": true/false,
  "veg": true/false
}

Do not return any explanation.`
}

/**
 * @param {string} userInput
 * @returns {Promise<string>} Raw JSON string from the model
 */
export async function fetchFoodIntentRawJson(userInput) {
  const trimmed = String(userInput ?? '').trim()
  if (!trimmed) {
    throw new Error('Enter what you feel like eating.')
  }

  const url = generateContentUrl()
  const headers = { 'Content-Type': 'application/json' }
  const key = import.meta.env.VITE_GEMINI_API_KEY
  if (key && !url.startsWith('/api/gemini')) {
    headers['x-goog-api-key'] = key
  }

  const res = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      contents: [{ parts: [{ text: buildPrompt(trimmed) }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json',
      },
    }),
  })

  if (!res.ok) {
    const errText = await res.text().catch(() => '')
    const hint =
      res.status === 401 || res.status === 403
        ? ' Check GEMINI_API_KEY / Google AI Studio key and proxy.'
        : ''
    throw new Error(
      `Gemini request failed (${res.status}).${hint}${errText ? ` ${errText.slice(0, 200)}` : ''}`,
    )
  }

  const data = await res.json()
  const parts = data?.candidates?.[0]?.content?.parts
  const text = Array.isArray(parts)
    ? parts.map((p) => (typeof p?.text === 'string' ? p.text : '')).join('')
    : ''

  if (!text.trim()) {
    const block = data?.promptFeedback?.blockReason
    if (block) {
      throw new Error(`Request was blocked (${block}). Try rephrasing.`)
    }
    throw new Error('Empty response from the model.')
  }

  return text.trim()
}
