"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Leaf, Sparkles, Moon } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { cn } from "@/lib/utils";

type Props = {
  dict: Dictionary;
};

const accentStyles = {
  emerald: {
    gradient: "from-sage-light/20 to-sage/5",
    border: "border-sage/20",
    badge: "bg-sage/10 text-sage-dark",
    icon: "text-sage",
    glow: "shadow-sage/10",
    bottle: "from-sage-light to-sage-dark",
    Icon: Leaf,
  },
  rose: {
    gradient: "from-rose/20 to-rose/5",
    border: "border-rose/20",
    badge: "bg-rose/10 text-rose",
    icon: "text-rose",
    glow: "shadow-rose/10",
    bottle: "from-rose/80 to-rose",
    Icon: Sparkles,
  },
  indigo: {
    gradient: "from-indigo-soft/20 to-indigo-soft/5",
    border: "border-indigo-soft/20",
    badge: "bg-indigo-soft/10 text-indigo-soft",
    icon: "text-indigo-soft",
    glow: "shadow-indigo-soft/10",
    bottle: "from-indigo-soft to-indigo-soft/70",
    Icon: Moon,
  },
};

export default function Products({ dict }: Props) {
  return (
    <section id="products" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-cream to-cream-dark/30" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-semibold uppercase tracking-widest text-gold"
          >
            {dict.products.badge}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-4xl font-medium tracking-tight text-forest sm:text-5xl"
          >
            {dict.products.title}{" "}
            <span className="italic text-sage">{dict.products.titleAccent}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg leading-relaxed text-forest/60"
          >
            {dict.products.subtitle}
          </motion.p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {dict.products.items.map((product, index) => {
            const style =
              accentStyles[product.accent as keyof typeof accentStyles] ??
              accentStyles.emerald;
            const ProductIcon = style.Icon;

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className={cn(
                  "group relative overflow-hidden rounded-3xl border bg-gradient-to-b p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl",
                  style.gradient,
                  style.border,
                  style.glow
                )}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-2xl",
                      style.badge
                    )}
                  >
                    <ProductIcon className={cn("h-5 w-5", style.icon)} />
                  </div>
                  <span className="rounded-full bg-white/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-forest/40 backdrop-blur-sm">
                    {dict.products.comingSoon}
                  </span>
                </div>

                {/* Product bottle visual */}
                <div className="my-8 flex justify-center">
                  <div className="relative">
                    <div
                      className={cn(
                        "h-44 w-24 rounded-2xl bg-gradient-to-b shadow-xl transition-transform duration-500 group-hover:scale-105",
                        style.bottle
                      )}
                    />
                    <div className="absolute inset-x-3 top-5 h-6 rounded-full bg-white/25" />
                    <div className="absolute inset-x-4 bottom-6 space-y-1">
                      <div className="h-0.5 w-full rounded-full bg-white/40" />
                      <div className="h-0.5 w-3/4 rounded-full bg-white/25" />
                    </div>
                  </div>
                </div>

                <h3 className="font-display text-2xl font-semibold text-forest">
                  {product.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-sage-dark">
                  {product.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-forest/60">
                  {product.description}
                </p>

                <ul className="mt-6 space-y-2">
                  {product.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-2 text-sm text-forest/70"
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", style.badge.split(" ")[0])} />
                      {benefit}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-sage-dark transition-colors group-hover:text-forest"
                >
                  {dict.products.learnMore}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
