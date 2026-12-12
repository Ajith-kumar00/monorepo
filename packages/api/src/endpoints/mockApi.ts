
import { baseApi } from '../baseApi';

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export const mockApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET all posts
    getPosts: builder.query<Post[], void>({
      query: () => ({
        url: '/posts',
        method: 'GET',
      }),
    }),

    // GET post by ID
    getPostById: builder.query<Post, number>({
      query: (id) => ({
        url: `/posts/${id}`,
        method: 'GET',
      }),
    }),

    // POST new post
    createPost: builder.mutation<Post, Partial<Post>>({
      query: (data) => ({
        url: '/posts',
        method: 'POST',
        data,
      }),
    }),

    // PUT update post
    updatePost: builder.mutation<
      Post,
      { id: number; data: Partial<Post> }
    >({
      query: ({ id, data }) => ({
        url: `/posts/${id}`,
        method: 'PUT',
        data,
      }),
    }),

    // DELETE post
    deletePost: builder.mutation<void, number>({
      query: (id) => ({
        url: `/posts/${id}`,
        method: 'DELETE',
      }),
    }),
  }),
});

export const {
  useGetPostsQuery,
  useGetPostByIdQuery,
  useCreatePostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
} = mockApi;
