import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { routes } from '@/utils/routes'
import HeaderDQ from './dq'
import { HeaderCommon } from './common'
import { initFlowbite } from 'flowbite'

const Header = () => {
  const location = useLocation()

  useEffect(() => {
    initFlowbite()
  }, [])

  return <HeaderCommon />
}

export default Header;