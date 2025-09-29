import { useState } from 'react'

import { Link } from 'react-router-dom'

import * as Yup from 'yup'
import { useFormik } from 'formik'

import { authService } from '@/services/auth.services'

import { routes } from '@/utils/routes'

import Button from '@/components/form-inputs/button'
import InputField from '@/components/form-inputs/input-field'

import { Apple, FaceBook, Google } from '@/assets/icons'
import { LogoSmall } from '@/assets/images'

const Register = () => {
  const [loading, setLoading] = useState(false)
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
      authService.register(values).then(() => {
        setLoading(false)
        formik.resetForm({ values: { first_name: '', last_name: '', email: '', password: '' } })
      })
    }
  })

  return (
    <>
      <div className="mb-4">
        <a href={routes.dashboard} title="Digital Qcubes" className="block w-fit">
          <img src={LogoSmall} alt="Logo" className="mb-4 w-20 lg:mb-5 lg:w-24" />
        </a>
        <h5 className="font-semibold leading-none">Create New Account</h5>
      </div>

      <form onSubmit={formik.handleSubmit}>
        <InputField
          name="first_name"
          type="text"
          placeholder="First Name"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.first_name}
          required={true}
          error={formik.touched.first_name && formik.errors.first_name}
        />

        <InputField
          name="last_name"
          type="last-name"
          placeholder="Last Name"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.last_name}
          required={true}
          error={formik.touched.last_name && formik.errors.last_name}
        />

        <InputField
          name="email"
          type="email"
          placeholder="Email"
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
          value={formik.values.email}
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
    </>
  )
}
export default Register
