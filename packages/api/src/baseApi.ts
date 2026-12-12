import {
  createApi,
  BaseQueryFn,
} from '@reduxjs/toolkit/query/react';

import {
  AxiosRequestConfig,
  AxiosError,
  Method,
} from 'axios';

import { axiosClient } from './client/axiosClient';

interface ApiRequest {
  url: string;
  method: Method;
  data?: unknown;
  params?: Record<string, unknown>;
}

interface ApiError {
  status: number | string;
  message: string;
}

const axiosBaseQuery: BaseQueryFn<
  ApiRequest,
  unknown,
  ApiError
> = async (args) => {
  try {
    const config: AxiosRequestConfig = {
      url: args.url,
      method: args.method,
      data: args.data,
      params: args.params,
    };

    const response = await axiosClient(config);

    return { data: response.data };
  } catch (error) {
    const axiosError = error as AxiosError;

    return {
      error: {
        status: axiosError.response?.status ?? 'NETWORK_ERROR',
        message: axiosError.message,
      },
    };
  }
};

export const baseApi = createApi({
  reducerPath: 'bankingApi',
  baseQuery: axiosBaseQuery,
  tagTypes: ['Auth', 'Account', 'Transaction'],
  endpoints: () => ({}),
});