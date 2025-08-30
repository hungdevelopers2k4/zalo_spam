import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.zaloapp.com', // Thêm base URL trực tiếp
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      headers.set('Content-Type', 'application/json');
      // Thêm headers để tránh CORS
      headers.set('Origin', 'http://localhost:5173');
      headers.set('Referer', 'http://localhost:5173');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: '/v3/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    generateQRCode: builder.mutation({
      query: () => ({
        url: '/v3/auth/qr/generate',
        method: 'POST',
      }),
    }),
    verifyQRCode: builder.mutation({
      query: (sessionData) => ({
        url: '/v3/auth/qr/verify',
        method: 'POST',
        body: sessionData,
      }),
    }),
    getUserProfile: builder.query({
      query: () => '/v3/user/profile',
    }),
  }),
});

export const { 
  useLoginMutation, 
  useGenerateQRCodeMutation,
  useVerifyQRCodeMutation,
  useGetUserProfileQuery 
} = authApi;