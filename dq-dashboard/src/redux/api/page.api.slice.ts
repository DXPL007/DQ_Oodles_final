import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import getAuthorizationToken from '../utils/get-authorization-token';
import { httpParams } from '@/utils/interfaces';

export const pageApi = createApi({
  reducerPath: 'pageApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_REACT_APP_BASE_URL}`,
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
  tagTypes: ['Project', 'Page', 'Block', 'GlobalBlock'],
  endpoints: (builder) => ({
    getProjectDetails: builder.query({
      query: (projectId: string) => `/projects/${projectId}`,
      providesTags: (result, error, projectId) => [
        { type: 'Project', id: projectId },
      ],
    }),

    getPages: builder.query({
      query: (projectId: string) => 
        `/pages?project_id=${projectId}&sort=created_at&per_page=9999`,
      providesTags: (result, error, projectId) => [
        { type: 'Page', id: 'LIST' },
        ...(result?.data || []).map((page: any) => ({ type: 'Page' as const, id: page.id })),
      ],
    }),

    createPage: builder.mutation({
      query: (params: httpParams) => ({
        url: '/pages',
        method: 'POST',
        body: params,
      }),
      invalidatesTags: [{ type: 'Page', id: 'LIST' }],
    }),

    deletePage: builder.mutation({
      query: (pageId: string) => ({
        url: `/pages/${pageId}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Page', id: 'LIST' }],
    }),

    getPageBlocks: builder.query({
      query: (pageId: string) => 
        `/blocks?page_id=${pageId}&sort=display_order&per_page=9999`,
      providesTags: (result, error, pageId) => [
        { type: 'Block', id: pageId },
        ...(result?.data || []).map((block: any) => ({ type: 'Block' as const, id: block.id })),
      ],
    }),

    getGlobalBlocks: builder.query({
      query: (projectId: string) => 
        `/global-blocks?project_id=${projectId}&per_page=9999`,
      providesTags: (result, error, projectId) => [
        { type: 'GlobalBlock', id: projectId },
        ...(result?.data || []).map((block: any) => ({ type: 'GlobalBlock' as const, id: block.id })),
      ],
    }),

    getPageBlocksForTest: builder.query({
      query: (type: string) => `/sample-elements?type=${type}`,
    }),
  }),
});

export const {
  useGetProjectDetailsQuery,
  useGetPagesQuery,
  useCreatePageMutation,
  useDeletePageMutation,
  useGetPageBlocksQuery,
  useGetGlobalBlocksQuery,
  useGetPageBlocksForTestQuery,
} = pageApi;