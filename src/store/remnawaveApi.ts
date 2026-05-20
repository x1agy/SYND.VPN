import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { REMNAWAVE_API_KEY } from '../constants/env';

export const remnawaveApi = createApi({
  reducerPath: 'remnawaveApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.remnawave.com/v1', // Placeholder
    prepareHeaders: (headers) => {
      headers.set('Authorization', `Bearer ${REMNAWAVE_API_KEY}`); // Placeholder
      return headers;
    },
  }),
  endpoints: (builder) => ({
    createSubscription: builder.mutation({
      query: (data) => ({
        url: '/subscriptions',
        method: 'POST',
        body: data,
      }),
    }),
    getUser: builder.query({
      query: (userId) => `/users/${userId}`,
    }),
  }),
});

export const { useCreateSubscriptionMutation, useGetUserQuery } = remnawaveApi;
