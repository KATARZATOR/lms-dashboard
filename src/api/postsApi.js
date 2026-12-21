import { baseApi } from './baseApi';

export const postsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: () => ({
        url: 'posts',
        params: {
          limit: 0,
        },
      }),
    }),
  }),
});

export const { useGetPostsQuery } = postsApi;
