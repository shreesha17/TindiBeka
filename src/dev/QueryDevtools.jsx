import { lazy, Suspense } from 'react'

const TanStackQueryDevtools = lazy(() =>
  import('@tanstack/react-query-devtools').then((m) => ({
    default: m.ReactQueryDevtools,
  })),
)

export default function QueryDevtools() {
  return (
    <Suspense fallback={null}>
      <TanStackQueryDevtools
        initialIsOpen={false}
        buttonPosition="bottom-right"
      />
    </Suspense>
  )
}
