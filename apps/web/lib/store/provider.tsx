"use client";

import { useRef } from "react";
import { Provider } from "react-redux";
import { makeStore, type AppStore } from "./store";
import type { Locale } from "@/lib/i18n/config";

export default function StoreProvider({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  const storeRef = useRef<AppStore | null>(null);

  if (!storeRef.current) {
    storeRef.current = makeStore(locale);
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
