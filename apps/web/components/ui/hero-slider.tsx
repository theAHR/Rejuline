"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  desktopSlides: string[];
  mobileSlides: string[];
  altPrefix: string;
};

export default function HeroSlider({ desktopSlides, mobileSlides, altPrefix }: Props) {
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const slides = isMobile ? mobileSlides : desktopSlides;

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 900);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (active >= slides.length) setActive(0);
  }, [slides.length, active]);

  const next = useCallback(() => {
    setActive((i) => (i + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = window.setInterval(next, 5000);
    return () => window.clearInterval(id);
  }, [next, slides.length]);

  if (!slides.length) return null;

  return (
    <div className="group relative w-full overflow-hidden rounded-[2rem] border border-line bg-white editorial-shadow">
      <div
        className={cn(
          "relative w-full overflow-hidden",
          isMobile ? "aspect-[9/16] max-w-lg mx-auto" : "aspect-[1440/649] max-h-[620px]"
        )}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={slides[active]}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
          >
            <Image
              src={slides[active]}
              alt={`${altPrefix} ${active + 1}`}
              fill
              className="object-cover"
              priority={active === 0}
              sizes="(max-width: 900px) 100vw, 1200px"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {slides.length > 1 && (
        <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setActive(idx)}
              className={cn(
                "h-2 rounded-full transition-all",
                idx === active ? "w-8 bg-brand" : "w-2 bg-white/70"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
