import React, { useState } from 'react'
import { useGetFormSubmissionsByProjectQuery, useUpdateFormSubmissionStatusMutation, useDeleteFormSubmissionMutation } from '@/redux/api'
import { FormSubmission } from '@/redux/api/formSubmission.api.slice'
import moment from 'moment'

interface FormsModalProps {
  isOpen: boolean
  onClose: () => void
  projectId: string
  projectName: string
}

const FormsModal: React.FC<FormsModalProps> = ({ isOpen, onClose, projectId, projectName }) => {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  
  const { data: formsData, isLoading, refetch } = useGetFormSubmissionsByProjectQuery({
    projectId,
    page: currentPage,
    per_page: 10
  })
  
  const [updateStatus] = useUpdateFormSubmissionStatusMutation()
  const [deleteFormSubmission] = useDeleteFormSubmissionMutation()

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    try {
      await updateStatus({ id, status: newStatus }).unwrap()
      refetch()
    } catch (error) {
      console.error('Failed to update status:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this form submission?')) {
      try {
        await deleteFormSubmission(id).unwrap()
        refetch()
      } catch (error) {
        console.error('Failed to delete form submission:', error)
      }
    }
  }

  const filteredForms = (formsData?.data?.items || []).filter(form => {
    if (!searchTerm) return true
    const searchLower = searchTerm.toLowerCase()
    return (
      form.email.toLowerCase().includes(searchLower) ||
      form.form_data?.firstName?.toLowerCase().includes(searchLower) ||
      form.form_data?.lastName?.toLowerCase().includes(searchLower) ||
      form.form_data?.mobileNumber?.includes(searchTerm) ||
      form.form_data?.message?.toLowerCase().includes(searchLower)
    )
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'unsubscribed': return 'bg-yellow-100 text-yellow-800'
      case 'bounced': return 'bg-red-100 text-red-800'
      case 'spam': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-4xl max-h-[90vh] rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Form Submissions</h3>
              <p className="text-sm text-gray-500 mt-1">{projectName}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Summary and Search */}
        <div className="px-6 py-4 border-b border-gray-200 bg-white">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              {formsData?.data?.pagination?.total_items || 0} total submissions
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="Search submissions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-sm border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
              <svg 
                className="absolute left-2.5 top-2 w-4 h-4 text-gray-400" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-4 max-h-96 overflow-y-auto">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <span className="ml-2 text-gray-600">Loading form submissions...</span>
            </div>
          ) : filteredForms.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-gray-400 text-4xl mb-2">📝</div>
              <p className="text-gray-500">No form submissions found</p>
              <p className="text-sm text-gray-400 mt-1">
                Form submissions will appear here when users subscribe to your newsletter or fill out contact forms.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredForms.map((form: FormSubmission) => (
                <div key={form.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-medium text-gray-900">{form.email}</span>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(form.status)}`}>
                          {form.status}
                        </span>
                        <span className="text-xs text-gray-500">
                          {form.form_type}
                        </span>
                      </div>
                      
                      {/* Display first name if available */}
                      {form.form_data?.firstName && (
                        <div className="mb-2">
                          <span className="text-sm text-gray-600">First Name: </span>
                          <span className="text-sm font-medium text-gray-800">{form.form_data.firstName}</span>
                        </div>
                      )}

                      {/* Display last name if available */}
                      {form.form_data?.lastName && (
                        <div className="mb-2">
                          <span className="text-sm text-gray-600">Last Name: </span>
                          <span className="text-sm font-medium text-gray-800">{form.form_data.lastName}</span>
                        </div>
                      )}

                      {/* Display mobile number if available */}
                      {form.form_data?.mobileNumber && (
                        <div className="mb-2">
                          <span className="text-sm text-gray-600">Mobile Number: </span>
                          <span className="text-sm text-gray-800">{form.form_data.mobileNumber}</span>
                        </div>
                      )}
                      
                      {/* Display message if available */}
                      {form.form_data?.message && (
                        <div className="mb-2">
                          <span className="text-sm text-gray-600">Message: </span>
                          <div className="text-sm text-gray-800 mt-1 p-2 bg-gray-100 rounded border max-h-20 overflow-y-auto">
                            {form.form_data.message}
                          </div>
                        </div>
                      )}
                      
                      {/* Display submission date */}
                      <div className="text-xs text-gray-500 mt-2">
                        Submitted: {moment(form.created_at).format('MMM DD, YYYY HH:mm')}
                      </div>
                     
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        {formsData?.data?.pagination && formsData.data.pagination.total_pages > 1 && (
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Page {formsData.data.pagination.current_page} of {formsData.data.pagination.total_pages}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(formsData.data.pagination.total_pages, prev + 1))}
                  disabled={currentPage === formsData.data.pagination.total_pages}
                  className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default FormsModal
