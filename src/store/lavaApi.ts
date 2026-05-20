import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { LAVA_API_KEY } from '../constants/env';

export const lavaApi = createApi({
  reducerPath: 'lavaApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.lava.top/v1', // Placeholder
    prepareHeaders: (headers) => {
      headers.set('Authorization', `Bearer ${LAVA_API_KEY}`); // Placeholder
      return headers;
    },
  }),
  endpoints: (builder) => ({
    createInvoice: builder.mutation({
      query: (data) => ({
        url: '/invoices',
        method: 'POST',
        body: data,
      }),
    }),
  }),
});

export const { useCreateInvoiceMutation } = lavaApi;
