import { configureStore } from '@reduxjs/toolkit';
import { remnawaveApi } from './remnawaveApi';
import { lavaApi } from './lavaApi';
import userReducer from './userSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    [remnawaveApi.reducerPath]: remnawaveApi.reducer,
    [lavaApi.reducerPath]: lavaApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(remnawaveApi.middleware, lavaApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
