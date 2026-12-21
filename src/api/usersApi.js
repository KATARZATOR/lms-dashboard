import { baseApi } from './baseApi';

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => ({
        url: 'users',
        params: {
          limit: 0,
          select: 'id,firstName,lastName,image,age,email,phone,company',
        },
      }),
    }),
  }),
});

export const { useGetUsersQuery } = usersApi;
