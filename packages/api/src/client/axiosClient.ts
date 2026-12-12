import axios from 'axios';

import { requestInterceptor } from '../interceptors/requestInterceptor';
import {
  responseInterceptor,
  responseErrorInterceptor,
} from '../interceptors/responseInterceptor';

export const axiosClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

axiosClient.interceptors.request.use(requestInterceptor);

axiosClient.interceptors.response.use(
  responseInterceptor,
  responseErrorInterceptor,
);