import {
  AxiosError,
  AxiosResponse,
} from 'axios';

export const responseInterceptor = (
  response: AxiosResponse,
) => {
  console.log(
    `[API SUCCESS] ${response.config.method?.toUpperCase()} ${response.config.url}`,
    response.status,
  );

  return response;
};

export const responseErrorInterceptor = (
  error: AxiosError,
) => {
  console.log('========== API ERROR ==========');
  console.log('Message:', error.message);
  console.log('Error Code:', error.code);
  console.log('URL:', error.config?.url);
  console.log('Base URL:', error.config?.baseURL);
  console.log('HTTP Status:', error.response?.status);
  console.log('Response Data:', error.response?.data);
  console.log('================================');

  return Promise.reject(error);
};