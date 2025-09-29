import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import getAuthorizationToken from '../utils/get-authorization-token';
import { httpParams } from '@/utils/interfaces';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_NEW_REACT_APP_BASE_URL || import.meta.env.VITE_REACT_APP_BASE_URL}/auth`,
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
  tagTypes: ['Auth', 'User'],
  endpoints: (builder) => ({
    // Authentication endpoints
    login: builder.mutation({
      query: (params: httpParams) => ({
        url: '/login',
        method: 'POST',
        body: params,
      }),
      invalidatesTags: ['Auth', 'User'],
    }),

    register: builder.mutation({
      query: (params: httpParams) => ({
        url: '/register',
        method: 'POST',
        body: params,
      }),
    }),

    me: builder.query<any, void>({
      query: () => '/me',
      providesTags: ['User'],
    }),

    // Account management
    accountVerification: builder.mutation({
      query: (params: httpParams) => ({
        url: '/account-verification',
        method: 'POST',
        body: params,
      }),
    }),

    resendVerification: builder.mutation({
      query: (params: httpParams) => ({
        url: '/resend-verification',
        method: 'POST',
        body: params,
      }),
    }),

    // Password management
    resetPasswordEmail: builder.mutation({
      query: (params: httpParams) => ({
        url: '/reset-password-email',
        method: 'POST',
        body: params,
      }),
    }),

    resetPassword: builder.mutation({
      query: (params: httpParams) => ({
        url: '/update-password',
        method: 'POST',
        body: params,
      }),
    }),

    changePassword: builder.mutation({
      query: (params: httpParams) => ({
        url: '/change-password',
        method: 'POST',
        body: params,
      }),
      invalidatesTags: ['User'],
    }),

    // Profile management
    updateUserProfile: builder.mutation({
      query: (params: httpParams) => ({
        url: '/profile',
        method: 'PUT',
        body: params,
      }),
      invalidatesTags: ['User'],
    }),

    // Business endpoints
    sendEnquiries: builder.mutation({
      query: (params: httpParams) => ({
        url: '/enquries',
        method: 'POST',
        body: params,
      }),
    }),

    addBusiness: builder.mutation({
      query: (params: httpParams) => ({
        url: '/add-business',
        method: 'POST',
        body: params,
      }),
    }),
  }),
})

export const {
  useLoginMutation,
  useRegisterMutation,
  useMeQuery,
  useAccountVerificationMutation,
  useResendVerificationMutation,
  useResetPasswordEmailMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useUpdateUserProfileMutation,
  useSendEnquiriesMutation,
  useAddBusinessMutation,
} = authApi;
