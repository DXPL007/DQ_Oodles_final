import { useState } from 'react'

import { Link } from 'react-router-dom'

import { useFormik } from 'formik'
import * as Yup from 'yup'

import { routes } from '@/utils/routes'
import { authService } from '@/services/auth.services'

import { useRenderLogger } from '@/utils'

import { Button, InputField } from '@/components/form-inputs'

import { Apple, FaceBook, Google } from '@/assets/icons'
import { AuthBanner, LogoSmall } from '@/assets/images'
import { _Object } from '@/utils/interfaces'

const Register = () => {
  const [loading, setLoading] = useState(false)

  useRenderLogger('Register')

  const validationSchema = Yup.object({
    first_name: Yup.string().label('First name').min(2).required(),
    last_name: Yup.string().label('Last name').min(2).required(),
    email: Yup.string().label('Email').required(),
    password: Yup.string().label('Password').min(4).required()
  })

  const formik = useFormik({
    initialValues: {
      first_name: '',
      last_name: '',
      email: '',
      password: ''
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      setLoading(true)
      authService.register(values).then((results: _Object) => {
        setLoading(false)
        if (results?.error === false) {
          formik.resetForm({ values: { first_name: '', last_name: '', email: '', password: '' } })
        }
      })
    }
  })

  return (
    <>
      <section className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="m-4 flex min-h-[620px] w-full max-w-[58rem] overflow-hidden rounded-3xl bg-white shadow-lg">
          <div
            className="auth-banner bg-top-center hidden w-[45%] flex-col items-center justify-center bg-cover bg-no-repeat md:flex"
            style={{ backgroundImage: `url(${AuthBanner})` }}
          ></div>

          <div className="flex w-full flex-col justify-between p-6 px-8 py-8 md:w-[55%] lg:px-11">
            <div>
              <div className="mb-4">
                <Link to={routes.dashboard} title="Digital Qcubes" className="block w-fit">
                  <img src={LogoSmall} alt="Logo" className="mb-4 w-20 lg:mb-5 lg:w-24" />
                </Link>
                <h5 className="font-semibold leading-none">Create New Account</h5>
              </div>

              <form onSubmit={formik.handleSubmit}>
                <InputField
                  name="first_name"
                  type="text"
                  placeholder="First Name"
                  onChange={formik.handleChange}
                  value={formik.values.first_name}
                  onBlur={formik.handleBlur}
                  required={true}
                  error={formik.touched.first_name && formik.errors.first_name}
                />

                <InputField
                  name="last_name"
                  type="last-name"
                  placeholder="Last Name"
                  onChange={formik.handleChange}
                  value={formik.values.last_name}
                  onBlur={formik.handleBlur}
                  required={true}
                  error={formik.touched.last_name && formik.errors.last_name}
                />

                <InputField
                  name="email"
                  type="email"
                  placeholder="Email"
                  onChange={formik.handleChange}
                  value={formik.values.email}
                  onBlur={formik.handleBlur}
                  required={true}
                  error={formik.touched.email && formik.errors.email}
                />

                <InputField
                  name="password"
                  type="password"
                  placeholder="Password"
                  onChange={formik.handleChange}
                  value={formik.values.password}
                  onBlur={formik.handleBlur}
                  required={true}
                  error={formik.touched.password && formik.errors.password}
                />

                <Button
                  label="Sign Up"
                  type="submit"
                  className="w-full rounded-md"
                  loading={loading}
                  disabled={!formik.isValid || !formik.dirty}
                />

                <div className="relative my-5 mb-5 border-b border-gray-300 text-center text-gray-900 lg:my-6 lg:mb-6">
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-white px-3">
                    Sign Up with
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
              Already have an account?&nbsp;
              <Link to={routes.login} className="text-blue-900">
                Log In
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
export default Register
