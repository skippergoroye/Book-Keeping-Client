import { apiSlice } from './apiSlice';

export interface InitializePaymentRequest {
  bookId: string;
  email: string;
  quantity?: number;
  callbackUrl?: string;
}

export interface InitializePaymentResponse {
  authorization_url: string;
  access_code: string;
  reference: string;
}

export interface VerifyPaymentRequest {
  reference: string;
}

export interface VerifyPaymentResponse {
  status: string;
  message: string;
  transaction: {
    reference: string;
    amount: number;
    status: string;
    paidAt?: string;
    metadata?: any;
  };
}

export const paymentApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    initializePayment: builder.mutation<InitializePaymentResponse, InitializePaymentRequest>({
      query: (data) => ({
        url: '/payment/initialize',
        method: 'POST',
        body: data,
      }),
    }),
    verifyPayment: builder.mutation<VerifyPaymentResponse, VerifyPaymentRequest>({
      query: (data) => ({
        url: '/payment/verify',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Book'],
    }),
    getPaymentHistory: builder.query<any, void>({
      query: () => '/payment/history',
      providesTags: ['Payment'],
    }),
  }),
});

export const {
  useInitializePaymentMutation,
  useVerifyPaymentMutation,
  useGetPaymentHistoryQuery,
} = paymentApi;

