import { useEffect, useState } from 'react'

import { Link, useSearchParams } from 'react-router-dom'

import { authService } from '@/services/auth.services'

import { routes } from '@/utils/routes'
import { useRenderLogger } from '@/utils'

import { LoginBanner, LogoSmall } from '@/assets/images'
import LinkButton from '@/components/form-inputs/link-button'

const AccountVerification = () => {
  const [params] = useSearchParams()
  const [results, setResults] = useState<{ error: boolean; message: string }>({
    error: false,
    message: ''
  })
  const [isLoading, setIsLoading] = useState(true)

  useRenderLogger('AccountVerification')

  useEffect(() => {
    authService
      .accountVarification({ key: params.get('key') || '', id: params.get('id') || '' })
      .then((results) => {
        setIsLoading(false)
        setResults(results)
      })
  }, [])

  return (
    <>
      <section className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="flex min-h-[calc(100vh-220px)] w-full max-w-[65rem] overflow-hidden rounded-3xl bg-white shadow-lg">
          <div
            className="auth-banner login-banner hidden w-[45%] flex-col items-center justify-center bg-cover bg-center lg:flex"
            style={{ backgroundImage: `url(${LoginBanner})` }}
          ></div>

          <div className="flex w-[55%] flex-col justify-between p-12 py-12">
            <div>
              <div className="mb-4">
                <Link to={routes.dashboard} title="Digital Qcubes" className="block w-fit">
                  <img src={LogoSmall} alt="Logo" className="mb-4 w-20 lg:mb-5 lg:w-24" />
                </Link>

                {isLoading ? (
                  <div className="animate-pulse">
                    <div className="mb-4 h-6 w-40 rounded bg-gray-300"></div>
                    <div className="mb-3 h-5 w-60 rounded bg-gray-300"></div>
                  </div>
                ) : (
                  <>
                    {results?.error === false ? (
                      <>
                        <h1 className="mb-4 text-2xl font-medium">🎉 Account Verified!</h1>
                        <p className="mb-3 text-lg">{results?.message}</p>
                      </>
                    ) : (
                      <p className="mb-3 text-lg text-red-600">{results?.message}</p>
                    )}
                  </>
                )}
              </div>

              {isLoading ? (
                <div className="h-12 w-full rounded-lg bg-gray-300"></div>
              ) : (
                results?.error === false && (
                  <LinkButton to={routes.login} className="w-full rounded-md">
                    Login
                  </LinkButton>
                )
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
export default AccountVerification
