/** Last resort: no network; always valid. */
export const IMAGE_DATA_URI_PLACEHOLDER = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect fill="#18181b" width="800" height="600"/><g fill="none" stroke="#52525b" stroke-width="2.5"><rect x="280" y="210" width="240" height="180" rx="14"/><circle cx="400" cy="300" r="32"/><path stroke-linecap="round" d="M340 355h120"/></g></svg>',
)}`

function stableSeed(str) {
  let h = 0
  for (let i = 0; i < str.length; i += 1) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0
  }
  return Math.abs(h)
}

/**
 * @param {string} primary
 * @param {string[] | undefined} extraAfterPrimary
 * @returns {string[]}
 */
export function buildImageFallbackUrls(primary, extraAfterPrimary = []) {
  const trimmed = String(primary ?? '').trim()
  if (!trimmed) {
    return [IMAGE_DATA_URI_PLACEHOLDER]
  }
  const seed = stableSeed(trimmed)
  const extras = (extraAfterPrimary ?? []).filter(
    (u) => typeof u === 'string' && u.trim() !== '' && u.trim() !== trimmed,
  )
  return [
    trimmed,
    ...extras,
    `https://picsum.photos/seed/tindibeka-${seed}/640/480`,
    `https://placehold.co/640x480/18181b/71717a/png?text=${encodeURIComponent('TindiBeka')}`,
    IMAGE_DATA_URI_PLACEHOLDER,
  ]
}
