import { useState } from 'react'




import { useFormik } from 'formik'
import * as Yup from 'yup'

import { useSelector } from 'react-redux'

import { type _Object } from '@/utils/interfaces'

import { Button, InputField } from '@/components/form-inputs'

import { ModalCloseIcon } from '@/svg'

const ProfileEdit = () => {
  const { loggedInUser } = useSelector((state: _Object) => state.session)
  const [loading, setLoading] = useState(false)

  const validationSchema = Yup.object({
    first_name: Yup.string().label('First name').required(),
    last_name: Yup.string().label('Last name').min(4).required(),
    email: Yup.string().label('Email').required()
  })
  const formik = useFormik({
    initialValues: {
      first_name: loggedInUser?.first_name || '',
      last_name: loggedInUser?.last_name || '',
      email: loggedInUser?.email || '',
      password: ''
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      setLoading(true)
      // authService.register(values).then((results: any) => {
      //   setLoading(false)
      // })
    }
  })
  return (
    <>
      <div className="modal-dialog modal-dialog-centered w-full bg-cover bg-center sm:w-[30rem]">
        <div className="modal-content mx-4 p-8 md:mx-0 md:p-12">
          <button className="absolute right-5 top-5" data-modal-hide="profile-edit-modal">
            <ModalCloseIcon className="h-6 w-6" />
          </button>

          <h4>Account Settings</h4>

          <form onSubmit={formik.handleSubmit} className="mt-5 space-y-8">
            <div>
              <label className="font-semibold text-black">Name</label>
              <p className="mb-3 text-gray-700">This is the name you used when you signed up</p>

              <InputField
                name="first_name"
                type="text"
                placeholder="First name"
                onBlur={formik.handleBlur}
                value={formik.values.first_name}
                onChange={formik.handleChange}
                required={true}
                error={formik.touched.first_name && formik.errors.first_name}
              />

              <InputField
                name="last_name"
                type="text"
                placeholder="Last name"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.last_name}
                error={formik.touched.last_name && formik.errors.last_name}
                required={true}
              />
            </div>
            <InputField
              name="password"
              type="password"
              placeholder="Password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              required={true}
              error={formik.touched.password && formik.errors.password}
            />
            <div>
              <label className="font-semibold text-black">Email</label>
              <p className="mb-3 text-gray-700">
                This is the e-mail account that your link is associated to
              </p>

              <InputField
                name="email"
                type="email"
                placeholder="Email"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
                required={true}
                error={formik.touched.email && formik.errors.email}
              />
            </div>

            <Button
              label="Save Changes"
              type="submit"
              className="w-full rounded-md"
              loading={loading}
              // disabled={!formik.isValid || !formik.dirty}
            />
          </form>
        </div>
      </div>
    </>
  )
}

export default ProfileEdit
