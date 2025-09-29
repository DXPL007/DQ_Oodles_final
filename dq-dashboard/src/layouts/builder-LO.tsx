import HeaderDQ from '@/components/header/dq'
import { useAppSelector } from '@/redux/hooks'
import { routes } from '@/utils/routes'
import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

export default function BuilderLayout() {
  const { isUserLoggedIn } = useAppSelector((state) => state?.session)
  if (!isUserLoggedIn) return <Navigate to={`${routes.login}`} /> 

  return (
    <>
      {/* <HeaderDQ /> */}
      <Outlet />
    </>
  )
}
