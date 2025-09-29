import Header from '@/components/header'
import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'

const PrivateLayout = () => {
  return (
    <main>
      <Suspense>
        <Header />
        <Outlet />
      </Suspense>
    </main>
  )
}

export default PrivateLayout
