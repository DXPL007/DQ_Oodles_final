import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'
import { setCurrentPage, setPages, setCurrentProject } from '../../redux/slices/project.slice'
import Tooltip from '@/tooltip'

import { useGetPagesQuery, useGetProjectDetailsQuery } from '@/redux/api'

import { getAvatarName, getQueryParam, useRenderLogger } from '@/utils'
import { type _Object } from '@/utils/interfaces'
import { routes } from '@/utils/routes'

// import AddPage from '@/pages/website-maker/components/add-page'
import { Login, Register, AvtarModel, Upgrade } from '@/components/modal'

import { AuthBanner, LoginBanner, Logo } from '@/assets/images'
import {
  DeleteIcon,
  DesktopIcon,
  DuplicateIcon,
  MobileIcon,
  ModalCloseIcon,
  RedoIcon,
  SelectIcon,
  SettingsIcon,
  TableIcon,
  UndoIcon
} from '@/svg'
import { Button } from '@/components/form-inputs'
import { setEditMode } from '@/redux/slices/builder.slice'

const HeaderDQ = () => {
  // const projectId = getQueryParam('project_id')
  const location = useLocation()
  const isPreview = location.pathname.startsWith('/app/website-maker/project') && location.pathname.endsWith('/preview')
  const isBuilder = location.pathname.startsWith('/app/website-maker/builder')

  const { loggedInUser, isUserLoggedIn } = useSelector((state: _Object) => state.session)
  const { editMode } = useSelector((state: _Object) => state.builder)
  const dispatch = useDispatch()
  // const { pages, currentPage } = useSelector((state: _Object) => state.project)
  // useRenderLogger('HeaderDQ')

  // // RTK Query hooks
  // const { data: pagesData } = useGetPagesQuery(projectId || '', { skip: !projectId })
  // const { data: projectDetails } = useGetProjectDetailsQuery(projectId || '', { skip: !projectId })

  // useEffect(() => {
  //   if (pagesData?.items) {
  //     dispatch(setCurrentPage(pagesData.items[0]))
  //     dispatch(setPages(pagesData.items))
  //   }
  // }, [pagesData, dispatch])

  // useEffect(() => {
  //   if (projectDetails) {
  //     dispatch(setCurrentProject(projectDetails))
  //   }
  // }, [projectDetails, dispatch])

  // useEffect(() => {
  //   document.body.click()
  // }, [getQueryParam('page_id')])

  return (
    <>
      <header className="sticky top-0 left-0 right-0 z-60 h-16 bg-white border-b border-slate-200 flex items-center px-4">
        <div className="flex w-full items-center gap-4">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 lg:gap-6">
            <h1 className="text-2xl font-bold">
              <Link to={routes.dashboard}>
                <img src={Logo} alt="Logo" className="w-16 sm:w-20" />
              </Link>
            </h1>

            <p className="text-sm font-medium">Pages</p>
            <div className="relative">
              {/* {currentPage?.id ? (
                <button
                  className="flex items-center rounded-full border border-gray-300 px-4 py-2 text-sm font-medium sm:px-6"
                  data-dropdown-toggle="pagelist-dropdown"
                  data-dropdown-placement="bottom-start"
                >
                  {currentPage.name && currentPage.name}
                  <SelectIcon className="ms-2 h-2.5 w-2.5 sm:ms-3" />
                </button>
              ) : (
                <div className="block w-full">
                  <div className="animate-pulse">
                    <div className="h-[39px] w-[110px] rounded-full bg-gray-300"></div>
                  </div>
                </div>
              )} */}

              <div
                id="pagelist-dropdown"
                className="z-40 mt-2 hidden w-72 divide-y divide-gray-200 rounded-md bg-white shadow-lg"
              >
                <div>
                  <div className="flex gap-3 px-4 py-3">
                    <h5 className="text-sm font-semibold">Pages</h5>
                  </div>

                  {/* <ul className="space-y-2 px-4 py-3 ">
                    {pages &&
                      pages.map((item: _Object, i: number) => {
                        return (
                          <li key={i}>
                            <div
                              className={`flex items-center justify-between rounded-md border px-4 py-1.5 pr-2 font-medium ${
                                getQueryParam('page_id') === item.id
                                  ? 'border-blue-500 bg-blue-100 text-blue-700'
                                  : 'border-gray-300 text-gray-600'
                              }`}
                            >
                              <Link
                                to={`${routes.dqBuilder}/?project_id=${getQueryParam('project_id')}&page_id=${item?.id}`}
                                onClick={() => dispatch(setCurrentPage(item))}
                                className="w-full"
                              >
                                <span className="flex items-center gap-2 font-normal">
                                  {item?.name}
                                </span>
                              </Link>
                              <span className="flex gap-1">
                                <button className="group relative rounded-md p-0.5 hover:bg-gray-100">
                                  <DuplicateIcon className="text-gray-400 transition-colors duration-200 group-hover:text-gray-800" />
                                  <Tooltip name="Duplicate" position="top" />
                                </button>

                                <button
                                  className="group relative rounded-md p-0.5 hover:bg-gray-100"
                                  onClick={() => {
                                    // formikEdit.setFieldValue('pageId', item.id)
                                  }}
                                >
                                  <SettingsIcon className="text-gray-400 transition-colors duration-200 group-hover:text-gray-800" />
                                  <Tooltip name="Settings" position="top" />
                                </button>

                                <button className="group relative rounded-md p-0.5 hover:bg-gray-100">
                                  <DeleteIcon className="text-gray-400 transition-colors duration-200 group-hover:text-gray-800" />
                                  <Tooltip name="Delete" position="top" />
                                </button>
                              </span>
                            </div>
                          </li>
                        )
                      })}
                  </ul> */}

                  <div className="px-4 py-3">
                    <Button
                      label="Add New"
                      variant="default"
                      className="w-full justify-start rounded-md"
                      data-modal-target="addnew-page-modal"
                      data-modal-toggle="addnew-page-modal"
                    />
                  </div>
                </div>
              </div>
            </div>

            <hr className="hidden h-7 border-l-2 border-gray-200 sm:block" />

            <div className="flex gap-2">
              <button className="group relative">
                <UndoIcon className="h-5 w-5 text-gray-400 transition-all" />
                <Tooltip name="Undo" position="bottom" />
              </button>

              <button className="group relative">
                <RedoIcon className="h-5 w-5 text-gray-800 transition-all hover:text-gray-600" />
                <Tooltip name="Redo" position="bottom" />
              </button>
            </div>
          </div>

          <div className="flex gap-3 sm:gap-4">
            <button className="group relative scale-110 text-xl text-black transition-transform">
              <DesktopIcon className="w-h-6 h-6" />
              <Tooltip name="Desktop" position="bottom" />
            </button>

            <button className="group relative text-xl text-gray-400 transition-all hover:text-black">
              <TableIcon className="h-6 w-6" />
              <Tooltip name="Table" position="bottom" />
            </button>

            <button className="group relative text-xl text-gray-400 transition-all hover:text-black">
              <MobileIcon className="h-6 w-6" />
              <Tooltip name="Mobile" position="bottom" />
            </button>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <p className="text-sm font-semibold text-blue-600">{isPreview ? 'Preview' : (editMode ? 'Edit Mode' : 'Preview')}</p>

            {isBuilder && (
              <Button
                label={editMode ? 'Done' : 'Edit'}
                variant={editMode ? 'default' : 'violet'}
                onClick={() => dispatch(setEditMode(!editMode))}
              />
            )}

            <Button
              label="Publish"
              data-modal-target={isUserLoggedIn === false && 'login-modal'}
              data-modal-toggle={isUserLoggedIn === false && 'login-modal'}
            />

            <Button
              variant="violet"
              label="Upgrade"
              data-modal-target="upgrade-modal"
              data-modal-toggle="upgrade-modal"
            />

            <hr className="hidden h-7 border-l-2 border-gray-200 sm:block" />
            {isUserLoggedIn === true && (
              <div className="relative">
                <button
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 font-bold text-gray-900 sm:h-12 sm:w-12"
                  data-dropdown-toggle="userDropdown"
                  data-dropdown-placement="bottom-start"
                  type="button"
                >
                  {getAvatarName(loggedInUser?.full_name)}
                </button>

                <div id="userDropdown" className="z-10 hidden w-44">
                  <AvtarModel {...loggedInUser} />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <div id="upgrade-modal" aria-hidden="true" className="modal hidden backdrop-blur-sm">
        <Upgrade />
      </div>

      <div id="login-modal" aria-hidden="true" className="modal hidden backdrop-blur-sm">
        <div className="modal-dialog modal-dialog-centered w-[90%] max-w-[58rem]">
          <div className="modal-content flex min-h-[630px] flex-col rounded-3xl md:flex-row">
            <button className="absolute right-5 top-5" data-modal-hide="login-modal">
              <ModalCloseIcon className="h-8 w-8" />
            </button>

            <div
              className="hidden w-full flex-col items-center justify-center rounded-t-3xl bg-cover bg-center bg-no-repeat md:flex md:w-[45%] md:rounded-l-3xl md:rounded-tr-none"
              style={{ backgroundImage: `url(${LoginBanner})` }}
            ></div>

            <div className="flex w-full flex-col justify-between p-6 px-8 py-8 md:w-[55%] lg:px-11">
              <Login />
              <p className="mt-6 text-center text-sm">
                Don&rsquo;t have an account?&nbsp;
                <button
                  data-modal-hide="login-modal"
                  data-modal-target="register-modal"
                  data-modal-toggle="register-modal"
                  className="font-semibold text-blue-900"
                >
                  Sign Up
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div id="register-modal" aria-hidden="true" className="modal hidden backdrop-blur-sm">
        <div className="modal-dialog modal-dialog-centered w-[90%] max-w-[58rem]">
          <div className="modal-content flex min-h-[630px] flex-col rounded-3xl md:flex-row">
            <button className="absolute right-5 top-5" data-modal-hide="register-modal">
              <ModalCloseIcon className="h-8 w-8" />
            </button>

            <div
              className="hidden w-full flex-col items-center justify-center rounded-t-3xl bg-cover bg-center bg-no-repeat md:flex md:w-[45%] md:rounded-l-3xl md:rounded-tr-none"
              style={{ backgroundImage: `url(${AuthBanner})` }}
            ></div>

            <div className="flex w-full flex-col justify-between p-6 px-8 py-8 md:w-[55%] lg:px-11">
              <Register />

              <p className="mt-6 text-center text-sm">
                Already have an account?&nbsp;
                <button
                  data-modal-hide="register-modal"
                  data-modal-target="login-modal"
                  data-modal-toggle="login-modal"
                  className="text-blue-900"
                >
                  Log In
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div id="addnew-page-modal" aria-hidden="true" className="modal hidden backdrop-blur-sm">
        {/* <AddPage /> */}
      </div>
    </>
  )
}
export default HeaderDQ