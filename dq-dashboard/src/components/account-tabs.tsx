import { Link, useLocation } from 'react-router-dom'

import { useRenderLogger } from '@/utils'
import { routes } from '@/utils/routes'

const AccountTabs = () => {
  const location = useLocation()
  useRenderLogger('AccountTabs')

  return (
    <div className="mb-8 mt-6 md:mb-12 md:mt-10">
      <ul className="flex justify-center space-x-8">
        <li>
          <Link
            to={routes.profile}
            className={`relative pb-1 font-medium text-black transition duration-300 hover:border-blue-900 focus:outline-none ${
              location.pathname === routes.profile
                ? 'border-b-2 border-blue-900'
                : 'border-b-2 border-transparent'
            }`}
          >
            General
          </Link>
        </li>
        <li>
          <Link
            to={routes.subscriptions}
            className={`relative pb-1 font-medium text-black transition duration-300 hover:border-blue-900 focus:outline-none ${
              location.pathname === routes.subscriptions
                ? 'border-b-2 border-blue-900'
                : 'border-b-2 border-transparent'
            }`}
          >
            Subscriptions
          </Link>
        </li>
        <li>
          <Link
            to={routes.invoices}
            className={`relative pb-1 font-medium text-black transition duration-300 hover:border-blue-900 focus:outline-none ${
              location.pathname === routes.invoices
                ? 'border-b-2 border-blue-900'
                : 'border-b-2 border-transparent'
            }`}
          >
            Invoices
          </Link>
        </li>
      </ul>
    </div>
  )
}

export default AccountTabs
