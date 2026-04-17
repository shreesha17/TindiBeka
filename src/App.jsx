import { lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'

const Home = lazy(() => import('./pages/Home'))
const RestaurantDetails = lazy(() => import('./pages/RestaurantDetails'))

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="restaurant/:id" element={<RestaurantDetails />} />
      </Route>
    </Routes>
  )
}
