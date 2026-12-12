
import { combineReducers } from '@reduxjs/toolkit';
import { baseApi } from '@monorepo/api';

import authReducer from '../slices/authSlice';
import bookingReducer from '../slices/bookingSlice';

export const rootReducer = combineReducers({
  auth: authReducer,
  booking: bookingReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;
