import { apiSlice } from './apiSlice';

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  userId: string;
  pdfUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBookRequest {
  title: string;
  author: string;
  isbn: string;
  description: string;
  price: number;
  category: string;
  stock: number;
}

export type UpdateBookRequest = Partial<CreateBookRequest>;

export const bookApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getBooks: builder.query<Book[], void>({
      query: () => '/books',
      providesTags: ['Book'],
    }),
    getBook: builder.query<Book, string>({
      query: (id) => `/books/${id}`,
      providesTags: (result, error, id) => [{ type: 'Book', id }],
    }),
    createBook: builder.mutation<Book, CreateBookRequest | FormData>({
      query: (data) => ({
        url: '/books',
        method: 'POST',
        body: data,
        // RTK Query automatically handles FormData and sets proper Content-Type headers
      }),
      invalidatesTags: ['Book'],
    }),
    updateBook: builder.mutation<Book, { id: string; data: UpdateBookRequest }>({
      query: ({ id, data }) => ({
        url: `/books/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Book', id }],
    }),
    deleteBook: builder.mutation<void, string>({
      query: (id) => ({
        url: `/books/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Book'],
    }),
  }),
});

export const {
  useGetBooksQuery,
  useGetBookQuery,
  useCreateBookMutation,
  useUpdateBookMutation,
  useDeleteBookMutation,
} = bookApi;

