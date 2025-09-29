import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import getAuthorizationToken from '../utils/get-authorization-token';
import { BuilderPayload, Project } from '@/utils/types';
// import { ProjectSliceType } from '@/utils/types';

export const builderApi = createApi({
  reducerPath: 'builderApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_NEW_REACT_APP_BASE_URL}`,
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
  tagTypes: ['Builder'],
  endpoints: (builder) => ({
    getProjectWithPages: builder.query<{ data: { project: Project; pages: any[] } }, string>({
      query: (projectId) => `/builder/getWholeProject/${projectId}`,
      providesTags: ['Builder'],
    }),
    getAllProjects: builder.query<Project[], void>({
      query: () => '/builder/all-projects',
      providesTags: ['Builder'],
    }),
    updateWholeProject: builder.mutation<void, { projectId: string; projectData: BuilderPayload }>({
      query: ({ projectId, projectData }) => ({
        url: `/builder/projects`,
        method: 'PUT',
        body: { projectId, ...projectData },
      }),
      invalidatesTags: ['Builder'],
    }),
    updateProjectSettings: builder.mutation<void, { projectId: string; settings: any }>({
      query: ({ projectId, settings }) => ({
        url: `/../v1/projects/${projectId}`,
        method: 'PUT',
        body: settings, // Pass the complete settings object with all required fields
      }),
      invalidatesTags: ['Builder'],
    }),
    savePageComponents: builder.mutation<{ message: string }, { projectId: string; pages: any[] }>({
      query: ({ projectId, pages }) => ({
        url: `/../v1/websites/${projectId}/pages`,
        method: 'PUT',
        body: { projectId, pages },
      }),
      invalidatesTags: ['Builder'],
    }),
  }),
  // Add more endpoints as needed
});

export const {
  useGetProjectWithPagesQuery,
  useGetAllProjectsQuery,
  useUpdateWholeProjectMutation,
  useUpdateProjectSettingsMutation,
  useSavePageComponentsMutation,
} = builderApi;
