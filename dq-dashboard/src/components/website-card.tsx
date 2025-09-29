import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import moment from 'moment'

import { useDeleteProjectMutation } from '@/redux/api'

import { routes } from '@/utils/routes'
import { useRenderLogger } from '@/utils'

import { MyWebsites } from '@/assets/images'
import {
  DeleteOpenIcon,
  DuplicateIconPlus,
  EditIcon,
  HamburgerTreeLine,
  PreviewIcon,
  SettingLine
} from '@/svg'

const WebsiteCard = ({ item }: any) => {
  const navigate = useNavigate()
  const [deleteProjectMutation, { isLoading: isDeleting }] = useDeleteProjectMutation()
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  useRenderLogger('WebsiteCard')

  const DqNavigate = (id: string) => {
    navigate(`${routes.dqBuilder}?project_id=${id}`)
  }

  const handleDeleteClick = () => {
    setShowDeleteModal(true)
  }

  const confirmDelete = async () => {
    try {
      await deleteProjectMutation(item.id).unwrap()
      setShowDeleteModal(false)
      // Show success message
      alert('Project deleted successfully!')
    } catch (error) {
      console.error('Failed to delete project:', error)
      alert('Failed to delete project. Please try again.')
    }
  }

  const cancelDelete = () => {
    setShowDeleteModal(false)
  }
  return (
    <>
      <div className="relative rounded-2xl border border-gray-300 bg-white">
        <div className="aspect-[230/130] rounded-2xl bg-gray-300">
          <img
            src={MyWebsites}
            alt={`Project ${item?.id}`}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex items-center justify-between border-t border-gray-300 px-3 py-4">
          <div className="">
            <h3 className="text-base font-medium xl:text-lg">{item?.name}</h3>
            <p className="text-sm text-gray-700">
              Updated:{moment(item?.updated_at).format('DD.MM.YYYY')}
            </p>
          </div>

          <button
            id={`Project${item?.id}`}
            data-dropdown-toggle={`Project`}
            data-dropdown-placement="top-start"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 p-2.5"
            type="button"
          >
            <HamburgerTreeLine className="text-gray-700" />
          </button>

          <div
            id={`Project`}
            className="z-10 hidden w-44 divide-y divide-gray-100 rounded-lg bg-white shadow-sm"
          >
            <div className="websites-dropdown mt-2 rounded-lg bg-white p-2">
              <ul className="space-y-1 p-2">
                <li
                  className="flex cursor-pointer items-center space-x-2 rounded-md p-2 font-medium text-gray-900 hover:bg-gray-100"
                  onClick={() => DqNavigate(item?.id)}
                >
                  <EditIcon className="h-5 w-5" />
                  <span>Edit Site</span>
                </li>
                <li className="flex cursor-pointer items-center space-x-2 rounded-md p-2 font-medium text-gray-900 hover:bg-gray-100">
                  <SettingLine className="h-5 w-5" />

                  <span>Settings</span>
                </li>
                <li
                  // onClick={() => setisProjectSetting(true)}
                  className="text-gray-790 flex cursor-pointer items-center space-x-2 rounded-md p-2 font-medium hover:bg-gray-100"
                >
                  <PreviewIcon className="h-5 w-5" />

                  <span>Project Setting</span>
                </li>
                <li className="flex cursor-pointer items-center space-x-2 rounded-md p-2 font-medium text-gray-900 hover:bg-gray-100">
                  <DuplicateIconPlus className="h-5 w-5" />

                  <span>Duplicate Site</span>
                </li>
                <li
                  className="flex cursor-pointer items-center space-x-2 rounded-md p-2 font-medium text-red-600 hover:bg-red-50"
                  onClick={handleDeleteClick}
                >
                  <DeleteOpenIcon className="h-5 w-5" />
                  <span>{isDeleting ? 'Deleting...' : 'Delete'}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* <div className="relative">
                            <button
                              onClick={toggleDropdown}
                              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 p-2.5"
                            >
                              <HamburgerTreeLine className="text-gray-700" />
                            </button>
                          </div> */}

          {/* {isOpen && (
                            <div className="websites-dropdown absolute top-0 right-2 mt-2 rounded-lg bg-white p-2">
                              <ul className="space-y-1 p-2">
                                <li className="flex cursor-pointer items-center space-x-2 rounded-md p-2 font-medium text-gray-900 hover:bg-gray-100">
                                  <EditIcon className="h-5 w-5" />
                                  <span>Edit Site</span>
                                </li>
                                <li className="flex cursor-pointer items-center space-x-2 rounded-md p-2 font-medium text-gray-900 hover:bg-gray-100">
                                  <SettingLine className="h-5 w-5" />

                                  <span>Settings</span>
                                </li>
                                <li
                                  onClick={() => setisProjectSetting(true)}
                                  className="text-gray-790 flex cursor-pointer items-center space-x-2 rounded-md p-2 font-medium hover:bg-gray-100"
                                >
                                  <PreviewIcon className="h-5 w-5" />

                                  <span>Project Setting</span>
                                </li>
                                <li className="flex cursor-pointer items-center space-x-2 rounded-md p-2 font-medium text-gray-900 hover:bg-gray-100">
                                  <DuplicateIconPlus className="h-5 w-5" />

                                  <span>Duplicate Site</span>
                                </li>
                                <li className="flex cursor-pointer items-center space-x-2 rounded-md p-2 font-medium text-gray-900 hover:bg-gray-100">
                                  <DeleteOpenIcon className="h-5 w-5" />

                                  <span>Delete</span>
                                </li>
                              </ul>
                            </div>
                          )} */}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-white/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center mb-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <DeleteOpenIcon className="w-6 h-6 text-red-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium text-gray-900">Delete Project</h3>
                <p className="text-sm text-gray-500">This action cannot be undone.</p>
              </div>
            </div>
            
            <div className="mb-4">
              <p className="text-sm text-gray-700">
                Are you sure you want to delete "<strong>{item?.name}</strong>"? 
                All data associated with this project will be permanently removed.
              </p>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                onClick={cancelDelete}
                disabled={isDeleting}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={isDeleting}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isDeleting ? (
                  <div className="flex items-center">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Deleting...
                  </div>
                ) : (
                  'Delete Project'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
export default WebsiteCard
