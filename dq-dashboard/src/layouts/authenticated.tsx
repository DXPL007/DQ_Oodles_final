import { useAppSelector } from '@/redux/hooks'
import { routes } from '@/utils/routes'
import { Navigate } from 'react-router-dom'
import PrivateLayout from './private'

export default function Authenticated() {
  const { isUserLoggedIn } = useAppSelector((state) => state?.session)

  if (!isUserLoggedIn) return <Navigate to={`${routes.login}`} />

  return <PrivateLayout />
}
