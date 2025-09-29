import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import getAuthorizationToken from '../utils/get-authorization-token';

export const categoryApi = createApi({
  reducerPath: 'categoryApi',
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
  tagTypes: ['Category'],
  endpoints: (builder) => ({
    getCategories: builder.query({
      query: () => '/categories/?per_page=9999',
      providesTags: ['Category'],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
} = categoryApi;