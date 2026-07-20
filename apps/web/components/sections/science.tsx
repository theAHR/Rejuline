"use client";

import { motion } from "framer-motion";
import { FlaskConical, ShieldCheck, Sprout, Zap } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

type Props = {
  dict: Dictionary;
};

const featureIcons = [FlaskConical, ShieldCheck, Sprout, Zap];

export default function Science({ dict }: Props) {
  return (
    <section id="science" className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 bg-forest" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-sage/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-xs font-semibold uppercase tracking-widest text-gold"
            >
              {dict.science.badge}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-4 font-display text-4xl font-medium tracking-tight text-cream sm:text-5xl"
            >
              {dict.science.title}
              <br />
              <span className="italic text-sage-light">{dict.science.titleAccent}</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-lg leading-relaxed text-cream/60"
            >
              {dict.science.subtitle}
            </motion.p>

            {/* Decorative molecular pattern */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-12 hidden lg:block"
            >
              <div className="relative h-48 w-48">
                {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                  <div
                    key={deg}
                    className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/40"
                    style={{
                      transform: `rotate(${deg}deg) translateY(-70px)`,
                    }}
                  />
                ))}
                <div className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold/60" />
              </div>
            </motion.div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {dict.science.features.map((feature, index) => {
              const Icon = featureIcons[index] ?? FlaskConical;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group rounded-2xl border border-cream/10 bg-cream/5 p-6 backdrop-blur-sm transition-all hover:border-gold/30 hover:bg-cream/10"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 transition-colors group-hover:bg-gold/25">
                    <Icon className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-cream">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/50">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
