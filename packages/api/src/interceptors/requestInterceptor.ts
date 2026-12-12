import { InternalAxiosRequestConfig } from 'axios';

export const requestInterceptor = (
  config: InternalAxiosRequestConfig,
) => {
  config.headers.set('X-Client-Platform', 'mobile');

  return config;
};