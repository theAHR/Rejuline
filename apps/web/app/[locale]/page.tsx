"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { defaultProductPath } from "@/lib/content/navigation";
import { isValidLocale, type Locale } from "@/lib/i18n/config";

/** Client redirect — works with static export; uses Next router so basePath is respected. */
export default function LocaleHome() {
  const router = useRouter();
  const params = useParams();
  const locale = typeof params.locale === "string" ? params.locale : "tr";

  useEffect(() => {
    const target = isValidLocale(locale)
      ? defaultProductPath[locale as Locale]
      : defaultProductPath.tr;
    router.replace(target);
  }, [locale, router]);

  return (
    <main className="flex min-h-[40vh] items-center justify-center font-mono text-sm text-charcoal/60">
      Redirecting…
    </main>
  );
}
