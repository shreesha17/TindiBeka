export default function PageLoadingFallback() {
  return (
    <div
      className="flex min-h-[40vh] flex-col items-center justify-center gap-3"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Loading page</span>
      <span
        className="inline-block size-8 animate-spin rounded-full border-2 border-zinc-600 border-t-amber-400 motion-reduce:animate-none motion-reduce:border-t-transparent"
        aria-hidden
      />
      <p className="text-sm text-zinc-500">Loading…</p>
    </div>
  )
}
