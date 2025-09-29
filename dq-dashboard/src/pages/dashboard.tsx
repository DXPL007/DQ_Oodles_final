import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { initFlowbite } from 'flowbite'
import moment from 'moment'

import { useNavigate } from 'react-router-dom';

import { useGetUserProjectsQuery, useDeleteProjectMutation } from '@/redux/api'


import { routes } from '@/utils/routes'
import { useRenderLogger } from '@/utils'

import { LeftSideBar } from '@/components/left-sidebar';
import { DashboardBanner, MyWebsites } from '@/assets/images'
import {
  DeleteOpenIcon,
  EditIcon,
  PreviewIcon,
  SettingLine,
  ThreeDotsIcon
} from '@/svg'
import LinkButton from '@/components/form-inputs/link-button'
import { Button } from '@/components/form-inputs'
import FormsModal from '@/components/modal/forms-modal'

interface Item {
  id: string
  category?: string
  created_at?: string
  updated_at?: string
  name: string
  description: string
  font_style: string
  security_code: string
  user_id: string | null
  custom_domain?: string | null
  form_count?: number
  domain?: string | null
  embed_scripts_bodyend?: string | null
  embed_scripts_bodystart?: string | null
  embed_scripts_head?: string | null
  status?: string
}

interface ApiResponse {
  success: boolean
  message: string
  data: {
    items: Item[]
    pagination: {
      total_items: number
      per_page: number
      total_pages: number
      current_page: number
    }
  }
}

// Form Count Badge Component
const FormCountBadge = ({ formCount }: { formCount: number }) => {
  
  if (formCount === 0) return null
  
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded bg-blue-100 text-blue-700 font-semibold">
      <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      {formCount} {formCount === 1 ? 'form' : 'forms'}
    </span>
  )
}

const Dashboard = () => {

  useRenderLogger('DashboardPage')
  const navigate = useNavigate();
  // RTK Query hooks
  const { data: results, isLoading: loading, refetch } = useGetUserProjectsQuery()
  const [deleteProjectMutation, { isLoading: isDeleting }] = useDeleteProjectMutation()
  
  // Filter state
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest')
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [projectToDelete, setProjectToDelete] = useState<Item | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [deleteSuccess, setDeleteSuccess] = useState<boolean>(false)
  
  // Forms modal state
  const [showFormsModal, setShowFormsModal] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Item | null>(null)

  useEffect(() => {
    console.log("results:", results)
    console.log("loading:", loading)
  }, [results, loading])

  useEffect(() => {
    if (results?.data?.items && results.data.items.length > 0) {
      initFlowbite()
    }
  }, [results])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (openDropdown && !(event.target as Element).closest('.relative')) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openDropdown])

  const handleDeleteClick = (project: Item) => {
    setProjectToDelete(project)
    setDeleteError(null)
    setDeleteSuccess(false)
    setShowDeleteModal(true)
    setOpenDropdown(null) // Close dropdown
  }

  const handleFormsClick = (project: Item) => {
    setSelectedProject(project)
    setShowFormsModal(true)
    setOpenDropdown(null) // Close dropdown
  }

  const confirmDelete = async () => {
    if (!projectToDelete) return
    setDeleteError(null)
    setDeleteSuccess(false)
    
    try {
      await deleteProjectMutation(projectToDelete.id).unwrap()
      setDeleteSuccess(true)
      // Slight delay for success feedback, then close modal and refresh list
      setTimeout(() => {
        setShowDeleteModal(false)
        setProjectToDelete(null)
        refetch()
      }, 600)
    } catch (error) {
      console.error('Failed to delete project:', error)
      setDeleteError('Failed to delete project. Please try again.')
    }
  }

  const cancelDelete = () => {
    setShowDeleteModal(false)
    setProjectToDelete(null)
    setDeleteError(null)
    setDeleteSuccess(false)
  }

  return (
    <div className="flex min-h-screen bg-[#FAF7F3]">
      {/* Fixed Sidebar */}
      {/* <div className="fixed top-16 left-0 h-[calc(100vh-4rem)] w-24 bg-white border-r border-gray-200 z-30"> */}
      <LeftSideBar />
      {/* </div> */}
      {/* Main Content with left margin for sidebar */}
      <main className=" pt-16 max-w-screen-lg ml-36">
        {/* Hero/Welcome Section */}
        <div className="w-full max-w-7xl mx-auto px-4 pt-10 pb-8 flex flex-col md:flex-row md:items-start md:justify-between gap-8">

          <div className="flex-1 text-center md:text-left">
            <h1
              style={{
                fontSize: '1.5rem', // ~text-xl
                fontWeight: 600,    // ~font-semibold
                color: '#18181b',   // ~text-gray-900
                marginBottom: '0.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              Welcome back! <span style={{ display: 'inline-block' }}>👋</span>
            </h1>
            <p className="text-base text-gray-600 mb-4 leading-relaxed max-w-5xl md:mx-0">
              Manage your websites, explore templates, and use AI to build faster. Get started by creating a new website or editing your existing projects.
            </p>
            <button
  type="button"
  onClick={() => navigate(routes.websiteMakerSelection)}
  className="px-6 py-2.5 text-sm rounded-xl font-semibold border border-black bg-white text_black hover:bg-gray-100 transition"
>
  <span className="text-base font-bold">＋</span> Create New Website
</button>

          </div>

          {/* Right Side: Hub Card + Banner */}
          <div
            style={{ alignSelf: 'flex-end' }}
            className="flex-1 flex flex-col items-center gap-4"
          >
            <div className="w-full max-w-xs border border-black bg-gradient-to-br from-[#faf5ff] via-[#fce4ec] to-white text-black hover:brightness-105 transition rounded-2xl shadow-xl flex flex-col items-center justify-center py-8 px-6 text-center">
  <div className="text-lg font-semibold mb-1">Welcome to your Hub!</div>
  <div className="text-sm text-black">
    All your sites, templates, and AI tools in one place.
  </div>
</div>

          </div>

        </div>


        {/* Quick Stats/Actions */}
        <div className="w-full max-w-7xl mx-auto px-4 mb-10 grid grid-cols-2 md:grid-cols-4 gap-6 ">
          <div className="bg-white rounded-2xl shadow flex flex-col items-center py-6 px-4 shadow-lg">
            <span className="text-3xl font-bold text-[#e87ca2] mb-1">{results?.data?.items?.length ?? 0}</span>
            <span className="text-black text-sm">Websites</span>
          </div>
          <div className="bg-white rounded-2xl shadow flex flex-col items-center py-6 px-4 shadow-lg">
            <span className="text-3xl font-bold text-[#b48cd1] mb-1">12</span>
            <span className="text-black text-sm">Templates Used</span>
          </div>
          <div className="bg_white rounded-2xl shadow flex flex-col items-center py-6 px-4 shadow-lg">
            <span className="text-3xl font-bold text_gray-700 mb-1">∞</span>
            <span className="text-black text-sm">AI Credits</span>
          </div>
          <div className="bg-white rounded-2xl shadow flex flex-col items-center py-6 px-4 shadow-lg">
            <span className="text-3xl font-bold text-[#9a9abf] mb-1">Pro</span>
            <span className="text-black text-sm">Subscription</span>
          </div>
        </div>

        {/* My Websites Section */}
        <div className="w-full max-w-7xl mx-auto px-4 pb-24">
          <div className="flex items-center justify-between mb-3">
            <h2
              style={{
                fontSize: '1.125rem', // ~text-lg
                fontWeight: 600,      // ~font-semibold
                color: '#18181b',
                marginBottom: 0
              }}
            >
              My Websites
            </h2>
            <button
              onClick={() => setSortOrder(sortOrder === 'newest' ? 'oldest' : 'newest')}
              className="px-4 py-2 text-sm rounded-lg font-medium border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
              </svg>
              Sort by {sortOrder === 'newest' ? 'Oldest' : 'Newest'}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {loading && <Skeleton />}
            {!loading && results?.data?.items && results.data.items.length > 0 &&
              [...results.data.items]
                .sort((a, b) => {
                  const dateA = new Date(a.created_at || '').getTime()
                  const dateB = new Date(b.created_at || '').getTime()
                  return sortOrder === 'newest' ? dateB - dateA : dateA - dateB
                })
                .map((item: Item, i: number) => (
                  <div className="relative rounded-3xl border border-gray-200 bg-white shadow-lg flex flex-col transition-transform duration-200 hover:scale-[1.03] hover:z-10" key={i}>
                    {/* Browser mockup bar */}
                    <div className="flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-t-3xl border-b border-gray-200">
                      <span className="w-2 h-2 rounded-full bg-red-400 inline-block"></span>
                      <span className="w-2 h-2 rounded-full bg-yellow-400 inline-block"></span>
                      <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
                    </div>
                    <div className="aspect-[230/130] bg-[#F6F6F6] overflow-hidden">
                      <img
                        src={MyWebsites}
                        alt="Website Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between p-4">
                      <div>
                        <h3 style={{
                          fontSize: '1.2rem', // ~text-xl
                          fontWeight: 600,    // ~font-semibold
                          color: '#18181b',   // ~text-gray-900
                          marginBottom: '1rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem'
                        }} className="font-semibold text-gray-800 mb-1">{item?.name}</h3>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-block px-2 py-0.5 text-xs rounded bg-green-100 text-green-700 font-semibold">
                              Active
                            </span>
                            {/* Form Count Badge */}
                            <FormCountBadge formCount={item.form_count || 0} />
                          </div>

                          {/* Three dots menu */}
                          <div className="relative z-[100]">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenDropdown(openDropdown === item.id ? null : item.id);
                              }}
                              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                              title="More options"
                            >
                              <ThreeDotsIcon className="h-5 w-5 text-gray-600" />
                            </button>

                            {/* Dropdown menu */}
                            {openDropdown === item.id && (
                              <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-[9999]">
                                <div className="py-1">
                                  
                                  <button
                                    onClick={() => {
                                      setOpenDropdown(null);
                                      // Force reload to ensure fresh build files are loaded
                                      window.location.href = `/app/website-maker/builder/project/${item.id}`;
                                    }}
                                    className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                  >
                                    <PreviewIcon className="h-4 w-4 text-blue-600" />
                                    Preview
                                  </button>
                                  <button
                                    onClick={() => {
                                      handleFormsClick(item);
                                    }}
                                    className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                  >
                                    <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    Forms
                                  </button>
                                  <button
                                    onClick={() => {
                                      handleDeleteClick(item);
                                      setOpenDropdown(null);
                                    }}
                                    className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                    disabled={isDeleting}
                                  >
                                    <DeleteOpenIcon className="h-4 w-4" />
                                    {isDeleting ? 'Deleting...' : 'Delete Project'}
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
            }
          </div>
          {!loading && (!results?.data?.items || results.data.items.length === 0) && (
            <div className="flex h-[150px] flex-col items-center justify-center space-y-3 rounded-md border border-gray-300 bg-white mt-8">
              <p className="text-gray-500">No projects found. Create your first website to get started!</p>
            </div>
          )}
        </div>
      </main>

      {/* Forms Modal */}
      {showFormsModal && selectedProject && (
        <FormsModal
          isOpen={showFormsModal}
          onClose={() => {
            setShowFormsModal(false)
            setSelectedProject(null)
          }}
          projectId={selectedProject.id}
          projectName={selectedProject.name}
        />
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && projectToDelete && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
          <div className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                  <DeleteOpenIcon className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Delete Project</h3>
                  <p className="text-sm text-gray-500">This action cannot be undone.</p>
                </div>
              </div>
            </div>
            <div className="px-6 py-5">
              <p className="text-sm text-gray-700">
                Are you sure you want to delete <strong>"{projectToDelete.name}"</strong>? All data associated with this project will be permanently removed.
              </p>
              {deleteError && (
                <div className="mt-3 rounded-md bg-red-50 text-red-700 text-sm px-3 py-2 border border-red-200">
                  {deleteError}
                </div>
              )}
              {deleteSuccess && (
                <div className="mt-3 rounded-md bg-green-50 text-green-700 text-sm px-3 py-2 border border-green-200">
                  Project deleted successfully.
                </div>
              )}
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-3">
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
    </div>
  )
}
export default Dashboard

const Skeleton = () => {
  return (
    <>
      {Array.from({ length: 8 }).map((_, index) => (
        <div className="block w-full max-w-sm rounded-3xl bg-white shadow-lg" key={index}>
          <div className="animate-pulse space-y-4">
            <div className="aspect-[230/130] rounded-t-3xl bg-gray-200"></div>
            <div className="flex items-center justify-between p-4">
              <div className="w-full space-y-2">
                <div className="h-4 w-1/3 rounded bg-gray-200"></div>
                <div className="h-3 w-1/5 rounded bg-gray-200"></div>
              </div>
              <div className="h-8 w-8 rounded-full bg-gray-200"></div>
            </div>
          </div>
        </div>
      ))}
    </>
  )
}
