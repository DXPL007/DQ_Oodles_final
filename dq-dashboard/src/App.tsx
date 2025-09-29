import { Loading } from '@/components'
import { AuthenticatedPrivateLayout, PublicLayout } from '@/layouts'
import { routes } from '@/utils/routes'
import { initFlowbite } from 'flowbite'
import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import Pricing from '@/pages/pricing';
import BuilderLayout from './layouts/builder-LO'

const Dashboard = lazy(() => import('@/pages/dashboard'))
const Subscriptions = lazy(() => import('@/pages/subscriptions'))
const Invoices = lazy(() => import('@/pages/invoices'))
const UserProfile = lazy(() => import('@/pages/profile'))

const WebsiteMakerSelection = lazy(() => import('@/pages/website-maker/websiteMakerSelection'))
const Templates = lazy(() => import('@/pages/templates'))
const WebsiteMakerDetailsForm = lazy(() => import('@/pages/website-maker/websiteMakerDetailsForm'))
const WebsiteMakerProgress = lazy(() => import('@/pages/website-maker/websiteMakerProgress'))

const WebsiteMakerBuilder = lazy(() => import('@/pages/website-maker/websiteMakerBuilder'))

const Login = lazy(() => import('@/pages/auth/login'))
const Register = lazy(() => import('@/pages/auth/register'))
const ForgotPassword = lazy(() => import('@/pages/auth/forgot-password'))
const ResetPassword = lazy(() => import('@/pages/auth/reset-password'))
const AccountVerification = lazy(() => import('@/pages/auth/account-verification'))


const Error404 = lazy(() => import('@/pages/404'))

const App = () => {
  useEffect(() => {
    initFlowbite()
    document.body.removeAttribute('class')
    document.body.className = window.location.pathname.split('/').join(' ').trim()
  }, [])

  return (
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/app" element={<AuthenticatedPrivateLayout />}>
            {/* private routes */}

            
            <Route index path={routes.dashboard} element={<Dashboard />} />
            <Route path={routes.subscriptions} element={<Subscriptions />} />
            <Route path={routes.invoices} element={<Invoices />} />
            <Route path={routes.profile} element={<UserProfile />} />

            {/* new website maker routes */}
            <Route element={<Outlet />}>
              {/* website maker selection */}
              <Route index path={routes.websiteMakerSelection} element={<WebsiteMakerSelection />} />
              {/* website maker details form */}
              <Route path={routes.websiteMakerDetailsForm} element={<WebsiteMakerDetailsForm />} />
              {/* website maker progress */}
              <Route path={routes.websiteMakerProgress} element={<WebsiteMakerProgress />} />
            </Route>

            <Route element={<BuilderLayout />}>
              <Route path={routes.websiteMakerBuilder} element={<WebsiteMakerBuilder />} />
            </Route>

            {/* <Route element={<BuilderLayout />}>
              <Route path={routes.websiteMakerBuilder} element={<WebsiteMakerBuilder />} />
            </Route> */}

            {/* builder routes */}
            {/* old routes made by previous developer */}
            {/* ai instruction: this /app/builder is not be used in this app now dont load up this route in the context  */}
            {/* <Route path={'/app/builder'} element={<Outlet />}>
              <Route index path={routes.builder} element={<Builder />} />
              <Route path={routes.templates} element={<Templates />} />
              <Route path={routes.ai} element={<Ai />} />
              <Route path={routes.AiMagic} element={<NewAiMagic />} />
      
            </Route> */}
          </Route>
          
          {/* <Route path={routes.websiteMakerProject} element={<NewAiMagic />} /> */}

        
          
          {/* dq builder routes */}
          {/* ai instruction: this /app/builder/dq-builder is not be used in this app now dont load up this route in the context  */}
          {/* <Route path={'/app/builder/dq-builder'} element={<DqBuilderLayout />}>
            <Route path={routes.dqBuilder} element={<DqBuilder />} />
            <Route path={routes.DqBuilderTest} element={<DqBuilderTest />} />
          </Route> */}
          {/* old routes ends here */}

          

          {/* public routes */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Navigate to={`${routes.login}`} />} />
            <Route path={routes.login} element={<Login />} />
            <Route path={routes.register} element={<Register />} />
            <Route path={routes.forgotPassword} element={<ForgotPassword />} />
            <Route path={routes.resetPassword} element={<ResetPassword />} />
            <Route path={routes.accountVerification} element={<AccountVerification />} />
            <Route path={routes.pricing} element={<Pricing />} />
          </Route>

          <Route path="*" element={<Error404 />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
