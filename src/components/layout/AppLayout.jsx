import { Suspense, useCallback, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { useUnifiedSearchSession } from '../../hooks/useUnifiedSearchSession'
import CartSidebar from './CartSidebar'
import Header from './Header'
import PageLoadingFallback from './PageLoadingFallback'

export default function AppLayout() {
  const [cartOpen, setCartOpen] = useState(false)
  const {
    headerSearchQuery,
    setHeaderSearchQuery,
    outletContext,
    smartLoading,
    submitSmartSearch,
    clearSearchSession,
    showHeaderClear,
  } = useUnifiedSearchSession()

  const openCart = useCallback(() => {
    setCartOpen(true)
  }, [])

  const closeCart = useCallback(() => {
    setCartOpen(false)
  }, [])

  return (
    <div className="flex min-h-dvh flex-col">
      <Header
        searchQuery={headerSearchQuery}
        onSearchChange={setHeaderSearchQuery}
        onSmartSubmit={submitSmartSearch}
        onSearchClear={clearSearchSession}
        smartLoading={smartLoading}
        showClear={showHeaderClear}
        onCartOpen={openCart}
      />
      <CartSidebar open={cartOpen} onClose={closeCart} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 pb-12 sm:px-6 sm:py-10 sm:pb-16">
        <Suspense fallback={<PageLoadingFallback />}>
          <Outlet context={outletContext} />
        </Suspense>
      </main>
    </div>
  )
}
