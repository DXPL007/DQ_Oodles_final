import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import getAuthorizationToken from '../utils/get-authorization-token';

export const projectApi = createApi({
  reducerPath: 'projectApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_NEW_REACT_APP_BASE_URL || import.meta.env.VITE_REACT_APP_BASE_URL}/builder`,
    headers: {
      'Content-Type': 'application/json',
    },
    prepareHeaders: (headers) => {
      const token = getAuthorizationToken();
      if (token) {
        headers.set('Authorization', token);
      }
      return headers;
    },
  }),
  tagTypes: ['Project', 'Website'],
  endpoints: (builder) => ({
    createProject: builder.mutation({
      query: (params) => ({
        url: '/projects',
        method: 'POST',
        body: params,
      }),
      invalidatesTags: ['Project'],
    }),

    createWebsite: builder.mutation({
      query: (params) => ({
        url: '/websites',
        method: 'POST',
        body: params,
      }),
      invalidatesTags: ['Website'],
    }),

    createBuilderProject: builder.mutation({
      query: (params) => ({
        url: `${import.meta.env.VITE_NEW_REACT_APP_BASE_URL || 'http://51.21.191.120:8000/api'}/builder/projects`,
        method: 'POST',
        body: params,
      }),
      invalidatesTags: ['Project'],
    }),

    generateWebsiteWithAI: builder.mutation({
      queryFn: async (id: string, _queryApi, _extraOptions, fetchWithBQ) => {
        try {
          const baseUrl = import.meta.env.VITE_REACT_APP_BASE_URL || 'http://51.21.191.120:8000/api';
          const token = getAuthorizationToken();
          const response = await fetch(`${baseUrl}/websites/${id}/ai`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(token && { 'Authorization': token }),
            },
          });
          
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          
          const data = await response.json();
          return { data };
        } catch (error) {
          return { error: { status: 'FETCH_ERROR', error: (error as Error).message } };
        }
      },
      invalidatesTags: ['Website'],
    }),

    getProjects: builder.query({
      query: (params = {}) => {
        const queryParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            queryParams.append(key, String(value));
          }
        });
        return `/projects?${queryParams.toString()}`;
      },
      providesTags: ['Project'],
    }),

    getUserProjects: builder.query<{
      success: boolean;
      message: string;
      data: {
        items: Array<{
          id: string;
          category?: string;
          created_at?: string;
          updated_at?: string;
          name: string;
          description: string;
          font_style: string;
          security_code: string;
          user_id: string | null;
          status?: string;
          template_id?: string;
        }>;
        pagination: {
          total_items: number;
          per_page: number;
          total_pages: number;
          current_page: number;
        };
      };
    }, void>({
      query: () => ({
        url: '/my-projects',
        method: 'GET',
      }),
      providesTags: ['Project'],
    }),

    deleteProject: builder.mutation({
      query: (id: string) => ({
        url: `/projects/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Project'],
    }),

    getPagination: builder.query({
      query: (skip: string) => `/products?limit=10&skip=${skip}`,
    }),
  }),
});

export const {
  useCreateProjectMutation,
  useCreateWebsiteMutation,
  useCreateBuilderProjectMutation,
  useGenerateWebsiteWithAIMutation,
  useGetProjectsQuery,
  useGetUserProjectsQuery,
  useDeleteProjectMutation,
  useGetPaginationQuery,
} = projectApi;