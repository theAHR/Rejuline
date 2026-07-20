"use client";

import { useCallback, useEffect, useState } from "react";
import AppImage from "@/components/ui/app-image";
import { cn } from "@/lib/utils";

type Props = {
  desktopSlides: string[];
  mobileSlides: string[];
  altPrefix: string;
  productName: string;
  subtitle?: string;
};

export default function ImmersiveHero({
  desktopSlides,
  mobileSlides,
  altPrefix,
  productName,
  subtitle,
}: Props) {
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const slides = isMobile ? mobileSlides : desktopSlides;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const apply = () => setIsMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (active >= slides.length) setActive(0);
  }, [slides.length, active]);

  const next = useCallback(() => {
    setActive((i) => (i + 1) % Math.max(slides.length, 1));
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = window.setInterval(next, 5500);
    return () => window.clearInterval(id);
  }, [next, slides.length]);

  if (!slides.length) return null;

  return (
    <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-void">
      {/* Crossfade without AnimatePresence remounts */}
      {slides.map((src, idx) => (
        <div
          key={src}
          className={cn(
            "absolute inset-0 transition-opacity duration-700 ease-out",
            idx === active ? "opacity-100" : "opacity-0"
          )}
          aria-hidden={idx !== active}
        >
          <AppImage
            src={src}
            alt={`${altPrefix} ${idx + 1}`}
            fill
            className="object-cover"
            priority={idx === 0}
            sizes="100vw"
          />
        </div>
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-void/92 via-void/55 to-void/20" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/20 to-void/40" />

      <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-14 pt-28 lg:px-10 lg:pb-20">
        <div className="max-w-4xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-copper-soft">
            Rejuline®
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.98] tracking-[-0.02em] text-parchment">
            {productName}
          </h1>
          {subtitle && (
            <p className="mt-6 max-w-lg text-[0.95rem] leading-relaxed text-parchment/55 sm:text-base">
              {subtitle}
            </p>
          )}
        </div>

        {slides.length > 1 && (
          <div className="mt-10 flex items-center gap-4">
            <div className="flex items-center gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={cn(
                    "h-[2px] transition-all duration-300",
                    idx === active
                      ? "w-10 bg-copper-soft"
                      : "w-5 bg-parchment/25 hover:bg-parchment/45"
                  )}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-parchment/35">
              {String(active + 1).padStart(2, "0")}
              <span className="mx-1.5 text-parchment/20">/</span>
              {String(slides.length).padStart(2, "0")}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
