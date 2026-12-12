
import { baseApi } from '@monorepo/api';
import { mockAppData } from '../mock';
import type { ShellConfig } from '../micro-apps/universal-dining/types';

export const shellApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getShellConfig: builder.query<ShellConfig, void>({
      queryFn: () => ({
        data: mockAppData.shellConfig,
      }),
    }),
  }),
});

export const { useGetShellConfigQuery } = shellApi;
