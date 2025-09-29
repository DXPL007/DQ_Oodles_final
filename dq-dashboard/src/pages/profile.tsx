import { useEffect } from 'react'

import { useSelector } from 'react-redux'
import { initFlowbite } from 'flowbite'
import { authService } from '@/services/auth.services'

import { _Object } from '@/utils/interfaces'
import { useRenderLogger } from '@/utils'

import AccountTabs from '@/components/account-tabs'
import ProfileEdit from '@/components/modal/profile-edit'
import SetPassword from '@/components/modal/set-password'

import { Placeholder } from '@/assets/images'
import { EditIcon, ModalCloseIcon } from '@/svg'

const UserProfile = () => {
  const { loggedInUser } = useSelector((state: _Object) => state.session)

  useRenderLogger('UserProfile')

  useEffect(() => {
    initFlowbite()
  }, [])

  const deleteAccount = () => {
    authService.deleteAccount().then((res: _Object) => {
      if (res?.error === false) {
        window.location.href = '/login'
      }
    })
  }
  return (
    <>
      <section className="p-8">
        <div className="account-banner flex h-[180px] items-center justify-center rounded-2xl bg-blue-100 p-8 md:h-[205px] 2xl:h-[250px]">
          <h3 className="text-2xl font-bold">My Account</h3>
        </div>

        <AccountTabs />

        <div className="mx-auto block w-fit justify-center rounded-2xl shadow-lg md:flex md:w-[44rem]">
          <div className="account-general h-[20rem] w-full rounded-t-2xl bg-cover bg-center md:h-auto md:w-3/6 md:rounded-s-2xl"></div>

          <div className="w-full rounded-e-2xl bg-white p-8 md:w-3/6">
            <div className="relative mx-auto mb-7 h-24 w-24 shrink-0">
              <img
                className="h-full w-full rounded-full border-2 border-gray-300 object-cover"
                src={Placeholder}
                alt="Profile"
              />
              <button
                data-modal-target="profile-edit-modal"
                data-modal-toggle="profile-edit-modal"
                className="absolute -bottom-2 right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-gray-200 p-0.5"
              >
                <EditIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 divide-y divide-gray-300 text-center">
              <div>
                <h2 className="mt-4 text-xl font-semibold">{loggedInUser?.full_name}</h2>
                <p className="my-1 text-sm text-gray-700">{loggedInUser?.email}</p>
                <p className="text-sm font-medium text-gray-900">ID: {loggedInUser?.id_number}</p>
              </div>

              <div className="pt-5">
                <button
                  data-modal-target="set-password-modal"
                  data-modal-toggle="set-password-modal"
                  className="font-semibold text-black"
                >
                  Set Password
                </button>
              </div>

              <div className="pt-5">
                <button
                  className="font-semibold text-red-600 underline underline-offset-4"
                  onClick={() => deleteAccount()}
                >
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </div>

        <div id="profile-edit-modal" aria-hidden="true" className="modal hidden backdrop-blur-sm">
          <ProfileEdit />
        </div>

        <div id="set-password-modal" aria-hidden="true" className="modal hidden backdrop-blur-sm">
          <div className="modal-dialog modal-dialog-centered w-full bg-cover bg-center md:w-[30rem]">
            <div className="modal-content p-8 md:mx-0 md:p-12">
              <button className="absolute right-5 top-5" data-modal-hide="set-password-modal">
                <ModalCloseIcon className="h-6 w-6" />
              </button>

              <h4>Set Password</h4>
              <SetPassword />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default UserProfile
