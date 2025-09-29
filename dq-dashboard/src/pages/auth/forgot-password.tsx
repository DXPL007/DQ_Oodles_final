import { useState } from 'react'

import { Link } from 'react-router-dom'

import { useFormik } from 'formik'
import * as Yup from 'yup'

import { authService } from '@/services/auth.services'

import { routes } from '@/utils/routes'
import { useRenderLogger } from '@/utils'

import InputField from '@/components/form-inputs/input-field'
import Button from '@/components/form-inputs/button'

import { AuthBanner, LogoSmall } from '@/assets/images'

const ForgotPassword = () => {
  const [loading, setLoading] = useState(false)

  useRenderLogger('ForgotPassword')

  const validationSchema = Yup.object({
    email: Yup.string().label('Email').required()
  })

  const formik = useFormik({
    initialValues: { email: '' },
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      setLoading(true)
      authService.forgotPassword(values).then(() => {
        setLoading(false)
        formik.resetForm({
          values: {
            email: ''
          }
        })
      })
    }
  })

  return (
    <>
      <section className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="m-4 flex min-h-[620px] w-full max-w-[58rem] overflow-hidden rounded-3xl bg-white shadow-lg">
          <div
            className="auth-banner hidden w-[45%] flex-col items-center justify-center bg-cover bg-center bg-no-repeat md:flex"
            style={{ backgroundImage: `url(${AuthBanner})` }}
          ></div>

          <div className="flex w-full flex-col justify-between p-6 px-8 py-8 md:w-[55%] lg:px-11">
            <div>
              <div className="mb-4">
                <Link to={routes?.dashboard} title="Digital Qcubes" className="block w-fit">
                  <img src={LogoSmall} alt="Logo" className="mb-4 w-20 lg:mb-5 lg:w-24" />
                </Link>
                <h5 className="font-semibold leading-none">Forgot your password?</h5>

                <p className="mt-3 text-sm leading-5">
                  Please, enter your email and we will send you a link to reset a password.
                </p>
              </div>

              <form onSubmit={formik.handleSubmit}>
                <InputField
                  name="email"
                  type="email"
                  placeholder="Email"
                  onChange={formik.handleChange}
                  value={formik.values.email}
                  required={true}
                  onBlur={formik.handleBlur}
                  error={formik.touched.email && formik.errors.email}
                />

                <Button
                  label="Send"
                  type="submit"
                  className="w-full rounded-md"
                  loading={loading}
                  disabled={!formik.isValid || !formik.dirty}
                />

                <p className="mt-3 text-center text-sm">
                  If you need help, contact our&nbsp;
                  <Link to="#" className="text-blue-900">
                    Support team
                  </Link>
                </p>
              </form>
            </div>

            <p className="mt-6 text-center text-sm">
              Already have an account?&nbsp;
              <Link to={routes.login} className="text-blue-900">
                Login
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
export default ForgotPassword
