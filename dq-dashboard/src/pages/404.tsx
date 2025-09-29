import { Link } from 'react-router-dom'

import { routes } from '@/utils/routes'

const Error404 = () => {
  return (
    <div className="d-flex align-items-center justify-content-center py-7">
      <div className="text-center">
        <h1 className="display-1 fw-bold">404</h1>
        <p className="fs-1">
          {' '}
          <span className="text-danger">Opps!</span> Page not found.
        </p>
        <p className="lead">The page youre looking for doesnt exist.</p>
        <Link to={routes.dashboard} className="btn btn-lg btn-primary">
          Go Home
        </Link>
      </div>
    </div>
  )
}

export default Error404
