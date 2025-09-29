import { Link } from 'react-router-dom'

type Variant = 'default' | 'outline' | 'violet' | 'outline-violet' | 'danger' | 'outline-danger'

interface LinkButtonProps {
  label?: string
  to: string
  children?: React.ReactNode
  type?: Variant
  className?: string
  onClick?: () => void
}

const LinkButton = ({
  label,
  to = '#',
  children,
  type = 'default',
  className = '',
  onClick,
  ...props
}: LinkButtonProps) => {
  const variants: Record<Variant, string> = {
  default:
    'bg-blue-900 border border-blue-900 hover:border-blue-900 text-white hover:text-blue-900 hover:bg-blue-100',
  outline:
    'border border-blue-300 text-blue-900 bg-white hover:bg-blue-50',
  violet:
    'bg-violet-600 border border-violet-600 hover:border-violet-600 text-white hover:text-violet-600 hover:bg-violet-100',
  'outline-violet':
    'border border-violet-300 text-violet-800 bg-white hover:bg-violet-50',
  danger:
    'border border-red-600 bg-red-600 text-white hover:bg-red-100 hover:text-red-600 hover:border-red-600',
  'outline-danger':
    'border border-red-600 bg-red-100 text-red-600 hover:bg-red-600 hover:text-white'
}

  const styles = variants[type] || variants.default

  return (
    <Link
  to={to}
  onClick={onClick}
  className={`inline-flex items-center gap-2 min-h-[36px] rounded-full border px-4 py-1.5 text-sm font-medium transition ${styles} ${className}`}
  {...props}
>
  {children || label}
</Link>
  )
}

export default LinkButton
