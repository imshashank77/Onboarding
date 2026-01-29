import { configureStore } from "@reduxjs/toolkit";
import onboarding from "../pages/onboarding/slice";

export const store = configureStore({
  reducer: {
    onboarding
    // counter: counterReducer,
  },
});

// Infer types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
