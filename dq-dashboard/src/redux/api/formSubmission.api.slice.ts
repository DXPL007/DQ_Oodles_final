import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import getAuthorizationToken from '../utils/get-authorization-token'

export interface FormSubmission {
  id: string
  project_id: string
  email: string
  form_type: 'newsletter' | 'contact' | 'inquiry' | 'other'
  form_data: Record<string, any>
  ip_address?: string
  user_agent?: string
  status: 'active' | 'unsubscribed' | 'bounced' | 'spam'
  created_at: string
  updated_at: string
  project?: {
    id: string
    name: string
  }
}

export interface CreateFormSubmissionRequest {
  project_id: string
  email: string
  form_type?: 'newsletter' | 'contact' | 'inquiry' | 'other'
  form_data?: Record<string, any>
}

export interface FormSubmissionsResponse {
  success: boolean
  message: string
  data: {
    items: FormSubmission[]
    pagination: {
      total_items: number
      per_page: number
      total_pages: number
      current_page: number
    }
  }
}

export const formSubmissionApiSlice = createApi({
  reducerPath: 'formSubmissionApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://103.206.101.254:3031',
    prepareHeaders: (headers) => {
      const token = getAuthorizationToken()
      if (token) {
        headers.set('authorization', token)
      }
      return headers
    },
  }),
  tagTypes: ['FormSubmission'],
  endpoints: (builder) => ({
    getFormSubmissionsByProject: builder.query<FormSubmissionsResponse, { projectId: string; page?: number; per_page?: number }>({
      query: ({ projectId, page = 1, per_page = 10 }) => ({
        url: `/api/builder/projects/${projectId}/form-submissions`,
        params: { page, per_page },
      }),
      providesTags: (result, error, { projectId }) => [
        { type: 'FormSubmission', id: projectId },
      ],
    }),
    getAllFormSubmissions: builder.query<FormSubmissionsResponse, { page?: number; per_page?: number }>({
      query: ({ page = 1, per_page = 10 } = {}) => ({
        url: '/v1/form-submissions',
        params: { page, per_page },
      }),
      providesTags: ['FormSubmission'],
    }),
    createFormSubmission: builder.mutation<{ success: boolean; data: { formSubmission: FormSubmission } }, CreateFormSubmissionRequest>({
      query: (formSubmission) => ({
        url: '/v1/form-submissions',
        method: 'POST',
        body: formSubmission,
      }),
      invalidatesTags: (result, error, { project_id }) => [
        { type: 'FormSubmission', id: project_id },
        'FormSubmission',
      ],
    }),
    updateFormSubmissionStatus: builder.mutation<{ success: boolean; data: { formSubmission: FormSubmission } }, { id: string; status: string }>({
      query: ({ id, status }) => ({
        url: `/api/builder/form-submissions/${id}/status`,
        method: 'PUT',
        body: { status },
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'FormSubmission', id },
        'FormSubmission',
      ],
    }),
    deleteFormSubmission: builder.mutation<{ success: boolean; message: string }, string>({
      query: (id) => ({
        url: `/api/builder/form-submissions/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'FormSubmission', id },
        'FormSubmission',
      ],
    }),
  }),
})

export const {
  useGetFormSubmissionsByProjectQuery,
  useGetAllFormSubmissionsQuery,
  useCreateFormSubmissionMutation,
  useUpdateFormSubmissionStatusMutation,
  useDeleteFormSubmissionMutation,
} = formSubmissionApiSlice
