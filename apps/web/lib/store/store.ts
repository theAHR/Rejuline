import { configureStore } from "@reduxjs/toolkit";
import localeReducer from "./locale-slice";

export function makeStore(preloadedLocale?: "en" | "tr") {
  return configureStore({
    reducer: {
      locale: localeReducer,
    },
    preloadedState: preloadedLocale
      ? { locale: { current: preloadedLocale } }
      : undefined,
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
