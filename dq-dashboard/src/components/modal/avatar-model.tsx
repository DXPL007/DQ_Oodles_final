import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { destroyAuthSession } from '../../redux/slices/session.slice'
import { routes } from '@/utils/routes'
import { Placeholder } from '@/assets/images'
import { Button } from '@/components/form-inputs'

const AvtarModel = ({ full_name, email, id }: { full_name: string; email: string; id: string }) => {
  const dispatch = useDispatch()

  if (!id) return null

  return (
    <div className="absolute right-0 top-full z-50 mt-4 w-80 max-h-[90vh] overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-xl">
      {/* Top Section - User Info */}
      <div className="flex items-center gap-4 px-6 py-5 border-b border-gray-200">
        <div className="h-12 w-12 overflow-hidden rounded-full border border-gray-300">
          <img src={Placeholder} alt="User Profile" className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold text-gray-900">{full_name}</h2>
          <Link to={`mailto:${email}`} className="block truncate text-sm text-gray-500">
            {email}
          </Link>
          <Link
            to={routes.profile}
            className="text-sm font-medium text-violet-600 hover:underline"
          >
            View Profile
          </Link>
        </div>
      </div>

      {/* Projects Section */}
      <Section title="Projects">
        <NavItem label="Websites" icon="W" color="bg-purple-500" to={routes.dashboard} />
        <NavItem label="Logos" icon="L" color="bg-yellow-400" to={routes.dashboard} />
        <NavItem label="Designs" icon="D" color="bg-pink-600" to={routes.dashboard} />
      </Section>

      {/* Other Section */}
      <Section title="Other">
        <NavItem label="Subscriptions" icon="S" color="bg-indigo-500" to={routes.subscriptions} />
      </Section>

      {/* Sign Out Button */}
      <div className="px-6 py-4">
        <Button
          onClick={() => dispatch(destroyAuthSession())}
          variant="danger"
          label="Sign out"
          className="w-full"
        />
      </div>
    </div>
  )
}

export default AvtarModel

// Reusable Section wrapper
const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="px-6 py-4 border-b border-gray-200">
    <h6 className="mb-3 text-sm font-semibold text-gray-700">{title}</h6>
    <ul className="space-y-3">{children}</ul>
  </div>
)

// Reusable NavItem
const NavItem = ({
  label,
  icon,
  color,
  to,
}: {
  label: string
  icon: string
  color: string
  to: string
}) => (
  <li>
    <Link to={to} className="flex items-center gap-3">
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full ${color} text-white text-sm font-semibold`}
      >
        {icon}
      </span>
      <span className="text-sm text-gray-900 font-medium">{label}</span>
    </Link>
  </li>
)
