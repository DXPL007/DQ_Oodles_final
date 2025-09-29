import { useEffect } from 'react'
import { Link } from 'react-router-dom'

import { initFlowbite } from 'flowbite'

import Pagination from '@/components/pagination'

import { ModalCloseIcon } from '@/svg'

const AddSection = () => {
  useEffect(() => {
    initFlowbite()
  }, [])

  return (
    <>
      <div className="modal-content h-[90vh]">
        <div className="flex h-full">
          <div>
            <div className="w-60 border-b border-r border-gray-300 px-5 py-4">
              <h5>Categories</h5>
            </div>

            <div className="h-[calc(100%-117px)] overflow-y-auto border-r border-gray-300">
              <ul className="list-none divide-y divide-gray-200">
                <li>
                  <button className="block w-full px-5 py-3 text-start font-medium hover:bg-gray-100">
                    Populer
                  </button>
                </li>
                <li>
                  <button className="block w-full px-5 py-3 text-start font-medium hover:bg-gray-100">
                    Header
                  </button>
                </li>
                <li>
                  <button className="block w-full px-5 py-3 text-start font-medium hover:bg-gray-100">
                    Featur Box
                  </button>
                </li>
                <li>
                  <button className="block w-full px-5 py-3 text-start font-medium hover:bg-gray-100">
                    Footer
                  </button>
                </li>
              </ul>
            </div>

            <div className="w-60 border-r border-t border-gray-300 px-5 py-4 text-center">
              <button className="text-blue-600 hover:underline">Explore Templates</button>
            </div>
          </div>

          <div className="flex w-[calc(100vw-240px)] flex-col">
            <header className="flex justify-between border-b border-gray-300 px-5 py-4 shadow-[0px_6px_10px_rgba(56,125,255,0.2)]">
              <h5>Components</h5>

              <button className="absolute right-5 top-5" data-modal-hide="add-new-element-modal">
                <ModalCloseIcon className="h-6 w-6" />
              </button>
            </header>

            <div className="h-[calc(100%-65px)] overflow-y-auto p-5">
              <p className="mb-4">
                <strong>Our Features: </strong>Step forward 💃 and showcase your exceptional
                services along with their amazing benefits. 💁‍♀️
              </p>

              <div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="grid gap-4">
                    <div className="column rounded-xl border border-gray-200">
                      <Link to="#">
                        {/* <img className="w-full rounded-xl" src={ThanksGiving} alt="ThanksGiving1" /> */}
                      </Link>
                    </div>
                    <div className="column rounded-xl border border-gray-200">
                      <Link to="#">
                        <img
                          className="w-full rounded-xl"
                          // src={ThanksGiving1}
                          alt="ThanksGiving1"
                        />
                      </Link>
                    </div>
                  </div>
                  <div className="grid gap-4">
                    <div className="column rounded-xl border border-gray-200">
                      <Link to="#">
                        <img
                          className="w-full rounded-xl"
                          // src={ThanksGiving1}
                          alt="ThanksGiving1"
                        />
                      </Link>
                    </div>
                    <div className="column rounded-xl border border-gray-200">
                      <Link to="#">
                        {/* <img className="w-full rounded-xl" src={ThanksGiving} alt="ThanksGiving1" /> */}
                      </Link>
                    </div>
                  </div>
                  <div className="grid gap-4">
                    <div className="column rounded-xl border border-gray-200">
                      <Link to="#">
                        {/* <img className="w-full rounded-xl" src={ThanksGiving} alt="ThanksGiving1" /> */}
                      </Link>
                    </div>
                    <div className="column rounded-xl border border-gray-200">
                      <Link to="#">
                        <img
                          className="w-full rounded-xl"
                          // src={ThanksGiving1}z
                          alt="ThanksGiving1"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex justify-center">
                  <Pagination />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AddSection
