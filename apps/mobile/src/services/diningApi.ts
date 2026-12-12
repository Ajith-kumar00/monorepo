import { baseApi } from '@monorepo/api';

import { mockAppData } from '../mock';
import type { Restaurant } from '../micro-apps/universal-dining/types';

export const diningApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRestaurants: builder.query<Restaurant[], void>({
      queryFn: () => ({
        data: mockAppData.restaurants,
      }),
    }),
  }),
});

export const { useGetRestaurantsQuery } = diningApi;
