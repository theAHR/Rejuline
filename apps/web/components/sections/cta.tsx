"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

type Props = {
  dict: Dictionary;
};

export default function Cta({ dict }: Props) {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-sage-dark via-sage to-sage-light px-8 py-16 text-center sm:px-16 sm:py-20"
        >
          {/* Decorative elements */}
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/5" />
          <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-gold/10" />
          <div className="absolute left-1/2 top-8 h-px w-32 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

          <div className="relative">
            <h2 className="font-display text-3xl font-medium tracking-tight text-cream sm:text-4xl lg:text-5xl">
              {dict.cta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream/70 sm:text-lg">
              {dict.cta.subtitle}
            </p>
            <a
              href="#products"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-cream px-8 py-4 text-sm font-semibold text-forest shadow-xl transition-all hover:bg-white hover:shadow-2xl"
            >
              {dict.cta.button}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <p className="mt-6 text-xs text-cream/40">{dict.cta.note}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
