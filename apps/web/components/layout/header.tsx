"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AppImage from "@/components/ui/app-image";
import { Menu, X } from "lucide-react";
import { navigation } from "@/lib/content/navigation";
import type { Locale } from "@/lib/i18n/config";
import LanguageSwitcher from "./language-switcher";
import { cn } from "@/lib/utils";

type Props = {
  locale: Locale;
};

export default function Header({ locale }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const pathname = usePathname();
  const lightTop = /\/(blog|rejutech)(\/|$)/.test(pathname);

  const items = navigation.filter(
    (item) => !item.locales || item.locales.includes(locale)
  );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,padding,color] duration-300",
          scrolled
            ? "bg-void/95 py-3 text-parchment backdrop-blur-md"
            : lightTop
              ? "bg-transparent py-5 text-charcoal"
              : "bg-transparent py-5 text-white"
        )}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 lg:px-10">
          <Link href={`/${locale}`} className="relative z-10">
            <AppImage
              src="/company-logo.png"
              alt="Rejuline"
              width={150}
              height={30}
              className={cn(
                "h-7 w-auto object-contain transition-[filter] duration-300",
                scrolled || !lightTop
                  ? "brightness-0 invert"
                  : "drop-shadow-sm"
              )}
              priority
            />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {items.map((item) =>
              item.submenu ? (
                <div key={item.label.en} className="group relative">
                  <button
                    type="button"
                    className={cn(
                      "font-mono text-[11px] uppercase tracking-[0.25em] transition-colors",
                      scrolled
                        ? "text-parchment/70 group-hover:text-copper-soft"
                        : lightTop
                          ? "text-charcoal/70 group-hover:text-moss"
                          : "text-white/85 group-hover:text-white"
                    )}
                  >
                    {item.label[locale]}
                  </button>
                  <div className="invisible absolute left-1/2 top-full z-50 mt-3 w-56 -translate-x-1/2 border border-parchment-deep bg-bone p-2 opacity-0 transition-[opacity,visibility] duration-150 group-hover:visible group-hover:opacity-100">
                    {item.submenu.map((sub) => (
                      <Link
                        key={sub.href.en}
                        href={sub.href[locale]}
                        className="block px-3 py-2.5 font-mono text-[11px] uppercase tracking-wider text-charcoal/80 transition-colors hover:bg-parchment hover:text-moss"
                      >
                        {sub.label[locale]}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.label.en}
                  href={item.href[locale]}
                  className={cn(
                    "font-mono text-[11px] uppercase tracking-[0.25em] transition-colors",
                    scrolled
                      ? "text-parchment/70 hover:text-copper-soft"
                      : lightTop
                        ? "text-charcoal/70 hover:text-moss"
                        : "text-white/85 hover:text-white"
                  )}
                >
                  {item.label[locale]}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher locale={locale} inverted={scrolled || !lightTop} />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={cn(
                "flex h-10 w-10 items-center justify-center border lg:hidden",
                scrolled
                  ? "border-parchment/30 text-parchment"
                  : lightTop
                    ? "border-charcoal/20 text-charcoal"
                    : "border-white/40 text-white"
              )}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-void text-parchment">
          <div className="flex items-center justify-between px-6 py-6">
            <span className="font-display text-2xl italic">Rejuline</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="flex h-10 w-10 items-center justify-center border border-parchment/20"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-6 pt-4">
            {items.map((item) => (
              <div key={item.label.en} className="border-b border-parchment/10 py-4">
                <Link
                  href={item.href[locale]}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-3xl italic"
                >
                  {item.label[locale]}
                </Link>
                {item.submenu && (
                  <div className="mt-3 flex flex-col gap-2 pl-1">
                    {item.submenu.map((sub) => (
                      <Link
                        key={sub.href.en}
                        href={sub.href[locale]}
                        onClick={() => setMobileOpen(false)}
                        className="font-mono text-xs uppercase tracking-widest text-mist"
                      >
                        {sub.label[locale]}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
