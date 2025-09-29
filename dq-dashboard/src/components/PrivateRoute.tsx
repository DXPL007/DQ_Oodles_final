import { useAppSelector } from '@/redux/hooks'
import { Navigate, Outlet } from 'react-router-dom'

interface PrivateRouteProps {
  allowedRoles?: string[]
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ allowedRoles }) => {
  const { isUserLoggedIn, loggedInUser } = useAppSelector((state) => state.session)

  if (!isUserLoggedIn) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && loggedInUser && !allowedRoles.includes(loggedInUser.role)) {
    return <Navigate to="/unauthorized" replace />
  }

  return <Outlet />
}

export default PrivateRoute
