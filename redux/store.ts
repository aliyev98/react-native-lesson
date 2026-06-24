import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cardSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

// TypeScript istifadə etdiyimiz üçün store-un tiplərini ixrac edirik
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;