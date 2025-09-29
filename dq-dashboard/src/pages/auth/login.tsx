import { useState } from 'react'
import { Link } from 'react-router-dom'

import * as Yup from 'yup'
import { useFormik } from 'formik'

import { useDispatch } from 'react-redux'
import { setTokenSession } from '../../redux/slices/session.slice'

import { authService } from '@/services/auth.services'

import { routes } from '@/utils/routes'
import { useRenderLogger } from '@/utils'

import { Button, InputField } from '@/components/form-inputs'

import { Apple, FaceBook, Google } from '@/assets/icons'
import { LoginBanner, LogoSmall } from '@/assets/images'
import { _Object } from '@/utils/interfaces'
import { useLoginMutation } from '@/redux/api/auth.api.slice'
import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import Input from '@/components/form-inputs/input'


const Login = () => {
  const dispatch = useDispatch()
  // const [loading, setLoading] = useState(false)
  // const [result, setResult] = useState<_Object>({})
  // useRenderLogger('Login')

  const validationSchema = Yup.object({
    email: Yup.string().label('Email').email().required(),
    password: Yup.string().label('Password').min(4).required()
  })

  const [login, { isLoading, isError, error }] = useLoginMutation();

  console.log("isError", isError, error);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values: { email: string; password: string }) => {
    // setServerError(null);
    try {
      const results = await login(values).unwrap();
      if (results?.error) {
        // setServerError('Invalid credentials, please try again.');
        return;
      }

      if (results?.access_token) {
        dispatch(setTokenSession(results.access_token));
        setTimeout(() => {
          window.location.href = routes.dashboard;
        }, 1000);
      } else {
        // setServerError('Unexpected error. Please try again.');
      }
    } catch (err: any) {
      // setServerError(err?.data?.message || 'An error occurred. Please try again.');
    }
  };


  return (
    <>
      <section className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="m-4 flex min-h-[620px] w-full max-w-[58rem] overflow-hidden rounded-3xl bg-white shadow-lg">
          <div
            className="hidden w-[45%] flex-col items-center justify-center bg-cover bg-center bg-no-repeat md:flex"
            style={{ backgroundImage: `url(${LoginBanner})` }}
          ></div>

          <div className="flex w-full flex-col justify-between p-6 px-8 py-8 md:w-[55%] lg:px-11">
            <div>
              <div className="mb-4">
                <Link to={routes.dashboard} title="Digital Qcubes" className="block w-fit">
                  <img src={LogoSmall} alt="Logo" className="mb-4 w-20 lg:mb-5 lg:w-24" />
                </Link>

                <h5 className="font-semibold leading-none">Welcome Back</h5>
              </div>

              <form onSubmit={handleSubmit(onSubmit)}>
                <Input
                  type="email"
                  placeholder="Email"
                  {...register('email')}
                  error={errors.email?.message}
                />

                <Input
                  type="password"
                  placeholder="Password"
                  {...register('password')}
                  error={errors.password?.message}
                />
                  
                <div className="my-5 flex items-center justify-end leading-none">
                  <p className="m-0">
                    <Link
                      className="text-sm text-gray-900 hover:text-blue-900 hover:underline"
                      to={routes.forgotPassword}
                    >
                      Forgot Password?
                    </Link>
                  </p>
                </div>

                <Button
                  label="Login"
                  type="submit"
                  className="w-full rounded-md"
                  loading={isLoading}
                  // disabled={!isValid || !dirty}
                  // disabled={isLoading}
                />
                {/* {result.message && (
                  <p
                    className={`mt-1 text-center text-sm ${result.error === false ? 'text-green-500' : 'text-red-500'}`}
                  >
                    {result.message}
                    {result?.pending_verification === true && (
                      <>
                        .{' '}
                        <button
                          className="text-blue-900 underline"
                          onClick={() =>
                            authService.resendVerificationEmail({ email: formik.values.email })
                          }
                        >
                          Click here to resend.
                        </button>
                      </>
                    )}
                  </p>
                )} */}
                {error && (
                  <p
                    className={`mt-1 text-center text-sm ${error ? 'text-red-500' : 'text-green-500'}`}
                  >
                    {(error as any)?.data?.message || 'An error occurred. Please try again.'}
                    {(error as any)?.data?.pending_verification === true && (
                      <>
                        .{' '}
                        <button
                          className="text-blue-900 underline"
                          onClick={() =>
                            authService.resendVerificationEmail({ email: watch('email') })
                          }
                        >
                          Click here to resend.
                        </button>
                      </>
                    )}
                  </p>
                )}

                <div className="relative my-5 mb-5 border-b border-gray-300 text-center text-gray-900 lg:my-6 lg:mb-6">
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-white px-3">
                    Log In with
                  </span>
                </div>

                <div className="flex justify-center space-x-2">
                  <button
                    type="button"
                    className="flex items-center gap-3 rounded-lg bg-gray-100 px-5 py-2 text-xs font-medium text-gray-900 hover:bg-gray-200 lg:gap-4 lg:px-7 lg:py-2.5"
                  >
                    <img src={Google} alt="Logo" className="w-4" />
                    Google
                  </button>

                  <button
                    type="button"
                    className="flex items-center gap-3 rounded-lg bg-gray-100 px-5 py-2 text-xs font-medium text-gray-900 hover:bg-gray-200 lg:gap-4 lg:px-7 lg:py-2.5"
                  >
                    <img src={FaceBook} alt="Logo" className="w-4" />
                    Facebook
                  </button>

                  <button
                    type="button"
                    className="flex items-center gap-3 rounded-lg bg-gray-100 px-5 py-2 text-xs font-medium text-gray-900 hover:bg-gray-200 lg:gap-4 lg:px-7 lg:py-2.5"
                  >
                    <img src={Apple} alt="Logo" className="w-4" />
                    Apple
                  </button>
                </div>

                <p className="mx-auto mt-4 text-center text-sm lg:mt-4">
                  By continuing, you agree to Digital Qubes
                  <br />
                  <Link to="#" className="text-blue-900">
                    Terms of Service
                  </Link>
                  &nbsp; and &nbsp;
                  <Link to="#" className="text-blue-900">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            </div>

            <p className="mt-6 text-center text-sm">
              Don&rsquo;t have an account?&nbsp;
              <Link to={routes.register} className="text-blue-900">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
export default Login
