"use client";

import { usePathname, useRouter } from "next/navigation";
import { useAppDispatch } from "@/lib/store/hooks";
import { setLocale } from "@/lib/store/locale-slice";
import { defaultProductPath } from "@/lib/content/navigation";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

type Props = {
  locale: Locale;
  inverted?: boolean;
};

export default function LanguageSwitcher({ locale, inverted }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  const switchLocale = (newLocale: Locale) => {
    if (newLocale === locale) return;
    dispatch(setLocale(newLocale));

    const trToEn: Record<string, string> = {
      "/tr/urunler/cilt-bakim-yagi": "/en/products/skin-care-oil",
      "/tr/urunler/nodibet": "/en/products/nodibet",
      "/tr/urunler/linolife": "/en/products/linolife",
      "/tr/urunler/tensolin": "/en/products/tensolin",
      "/tr/urunler/rejuline-gul-sulari": "/en/products/rejuline-rose-water",
      "/tr/rejutech": "/en/rejutech",
      "/tr/rejuline-yenilikler": "/en/rejuline-innovation",
      "/tr/blog": "/en/blog",
      "/tr/hakkimizda": "/en/about-us",
    };

    const enToTr: Record<string, string> = {
      ...Object.fromEntries(Object.entries(trToEn).map(([tr, en]) => [en, tr])),
      "/en/skin-care-protocol": "/tr/rejuline-yenilikler",
      "/en/rejuline-innovation": "/tr/rejuline-yenilikler",
    };

    const map = newLocale === "en" ? trToEn : enToTr;
    router.push(map[pathname] ?? defaultProductPath[newLocale]);
  };

  return (
    <div
      className={cn(
        "flex items-center gap-0 border font-mono text-[10px] uppercase tracking-[0.2em]",
        inverted ? "border-parchment/30" : "border-charcoal/20"
      )}
    >
      {(["en", "tr"] as Locale[]).map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => switchLocale(lang)}
          className={cn(
            "px-2.5 py-1.5 transition-colors",
            locale === lang
              ? inverted
                ? "bg-parchment text-void"
                : "bg-void text-parchment"
              : inverted
                ? "text-parchment/50 hover:text-parchment"
                : "text-charcoal/40 hover:text-charcoal"
          )}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}
