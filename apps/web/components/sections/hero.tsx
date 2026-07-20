"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

type Props = {
  dict: Dictionary;
};

export default function Hero({ dict }: Props) {
  return (
    <section className="relative min-h-screen overflow-hidden pt-24">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream-dark/50 to-sage/10" />
      <div className="absolute -right-32 -top-32 h-[600px] w-[600px] rounded-full bg-sage/15 blur-3xl" />
      <div className="absolute -bottom-48 -left-48 h-[500px] w-[500px] rounded-full bg-gold/10 blur-3xl" />

      {/* Decorative circles */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute right-[10%] top-[20%] h-64 w-64 rounded-full border border-sage/10 opacity-40"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[15%] left-[5%] h-48 w-48 rounded-full border border-gold/15 opacity-30"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 pb-20 pt-16 lg:px-8 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-sage/20 bg-white/60 px-4 py-2 text-xs font-medium tracking-wide text-sage-dark backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-gold" />
          {dict.hero.badge}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-4xl text-center font-display text-5xl font-medium leading-[1.1] tracking-tight text-forest sm:text-6xl lg:text-7xl"
        >
          {dict.hero.title}
          <br />
          <span className="text-gradient italic">{dict.hero.titleAccent}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-8 max-w-2xl text-center text-lg leading-relaxed text-forest/60"
        >
          {dict.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#products"
            className="group inline-flex items-center gap-2 rounded-full bg-sage-dark px-8 py-4 text-sm font-medium text-cream shadow-lg shadow-sage/20 transition-all hover:bg-forest hover:shadow-xl"
          >
            {dict.hero.ctaPrimary}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#science"
            className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/50 px-8 py-4 text-sm font-medium text-forest backdrop-blur-sm transition-all hover:border-sage/30 hover:bg-white/80"
          >
            {dict.hero.ctaSecondary}
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 grid w-full max-w-3xl grid-cols-3 gap-6 rounded-2xl border border-white/50 bg-white/40 p-8 backdrop-blur-md sm:gap-8"
        >
          {[
            { value: dict.hero.stat1Value, label: dict.hero.stat1Label },
            { value: dict.hero.stat2Value, label: dict.hero.stat2Label },
            { value: dict.hero.stat3Value, label: dict.hero.stat3Label },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="font-display text-3xl font-semibold text-sage-dark sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-forest/50 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Floating product visual */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative mt-16 hidden lg:block"
        >
          <div className="flex items-end gap-6">
            {["emerald", "rose", "indigo"].map((color, i) => (
              <div
                key={color}
                className="relative"
                style={{ marginBottom: i === 1 ? 40 : 0 }}
              >
                <div
                  className={`h-56 w-32 rounded-3xl shadow-2xl ${
                    color === "emerald"
                      ? "bg-gradient-to-b from-sage-light to-sage-dark"
                      : color === "rose"
                        ? "bg-gradient-to-b from-rose/80 to-rose"
                        : "bg-gradient-to-b from-indigo-soft to-indigo-soft/70"
                  }`}
                />
                <div className="absolute inset-x-4 top-6 h-8 rounded-full bg-white/20" />
                <div className="absolute inset-x-6 bottom-8 space-y-1.5">
                  <div className="h-1 w-full rounded-full bg-white/30" />
                  <div className="h-1 w-2/3 rounded-full bg-white/20" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
