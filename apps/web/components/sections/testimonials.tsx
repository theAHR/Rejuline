"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

type Props = {
  dict: Dictionary;
};

export default function Testimonials({ dict }: Props) {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-cream-dark/30 to-cream" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-semibold uppercase tracking-widest text-gold"
          >
            {dict.testimonials.badge}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-4xl font-medium tracking-tight text-forest sm:text-5xl"
          >
            {dict.testimonials.title}{" "}
            <span className="italic text-sage">{dict.testimonials.titleAccent}</span>
          </motion.h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {dict.testimonials.items.map((item, index) => (
            <motion.blockquote
              key={item.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="relative flex flex-col rounded-3xl border border-white/60 bg-white/50 p-8 backdrop-blur-sm"
            >
              <Quote className="h-8 w-8 text-gold/40" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-forest/70">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6 border-t border-forest/5 pt-6">
                <p className="font-medium text-forest">{item.author}</p>
                <p className="mt-0.5 text-xs text-forest/40">{item.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
