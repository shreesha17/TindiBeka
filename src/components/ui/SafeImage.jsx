import { memo, useCallback, useMemo, useState } from 'react'
import { buildImageFallbackUrls } from '../../utils/imageFallbacks'
import { cn } from '../../utils/cn'

function SafeImageInner({
  src,
  alt = '',
  className,
  width,
  height,
  sizes,
  loading,
  decoding,
  fetchPriority,
  extraFallbacks,
}) {
  const urls = useMemo(
    () => buildImageFallbackUrls(src, extraFallbacks),
    [src, extraFallbacks],
  )

  const [index, setIndex] = useState(0)
  const safeIndex = Math.min(index, urls.length - 1)
  const currentSrc = urls[safeIndex]

  const handleError = useCallback(() => {
    setIndex((i) => (i >= urls.length - 1 ? i : i + 1))
  }, [urls.length])

  return (
    <img
      src={currentSrc}
      alt={alt}
      width={width}
      height={height}
      className={cn(className)}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      sizes={sizes}
      onError={handleError}
    />
  )
}

/**
 * Remote image with automatic fallbacks if the primary URL fails (e.g. removed Unsplash photo).
 * Tries: primary → optional `extraFallbacks` → Picsum (seeded) → placehold.co → inline SVG.
 */
function SafeImage(props) {
  return <SafeImageInner key={props.src} {...props} />
}

export default memo(SafeImage)
