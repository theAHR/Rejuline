"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ContentCard } from "@/lib/content/products/registry";
import ContentModal from "./content-modal";

type PreparedCard = ContentCard & {
  previewDescription?: string;
  descriptionBullets?: string[];
};

type Props = {
  cards: ContentCard[];
  readMoreLabel: string;
};

export default function ContentCards({ cards, readMoreLabel }: Props) {
  const [active, setActive] = useState<PreparedCard | null>(null);

  const prepared = cards.map((card) => {
    if (card.type === "ingredients") return card as PreparedCard;
    const lines = (card.description ?? "").split(/\r?\n/);
    const bullets: string[] = [];
    const plain: string[] = [];
    lines.forEach((line) => {
      const t = line.trim();
      if (!t) return;
      const m = t.match(/^[•\-*]\s*(.+)/);
      if (m) bullets.push(m[1]);
      else plain.push(t);
    });
    const text = plain.join("\n");
    const preview =
      text.length > 240 ? `${text.slice(0, 240).trimEnd()}…` : text;
    return {
      ...card,
      description: text,
      descriptionBullets: bullets.length ? bullets : card.bullets,
      previewDescription: preview,
    } as PreparedCard;
  });

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2">
        {prepared.map((card, index) => (
          <motion.article
            key={`${card.eyebrow}-${index}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: (index % 4) * 0.05 }}
            className="group flex min-h-[280px] flex-col rounded-[1.75rem] border border-line bg-white p-6 editorial-shadow"
          >
            {card.eyebrow && (
              <span className="mb-4 inline-flex max-w-full rounded-full bg-accent-soft px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-accent">
                {card.eyebrow}
              </span>
            )}

            <div className="flex-1 space-y-3 overflow-hidden">
              {card.type === "ingredients" ? (
                <div className="space-y-4">
                  {card.ingredients?.slice(0, 2).map((ing) => (
                    <div key={ing.id}>
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {ing.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted line-clamp-3">
                        {ing.shortText}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  {card.heading && (
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {card.heading}
                    </h3>
                  )}
                  {card.previewDescription && (
                    <p className="text-sm leading-relaxed text-ink-muted whitespace-pre-line">
                      {card.previewDescription}
                    </p>
                  )}
                  {(card.descriptionBullets?.length || card.bullets?.length) ? (
                    <ul className="space-y-1.5 text-sm text-ink-muted">
                      {(card.descriptionBullets ?? card.bullets ?? [])
                        .slice(0, 3)
                        .map((b) => (
                          <li key={b} className="flex gap-2">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            {b}
                          </li>
                        ))}
                    </ul>
                  ) : null}
                </>
              )}
            </div>

            {!card.disableReadMore && (
              <button
                type="button"
                onClick={() => setActive(card)}
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand transition-colors group-hover:text-accent"
              >
                {readMoreLabel}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            )}
          </motion.article>
        ))}
      </div>

      <ContentModal card={active} onClose={() => setActive(null)} />
    </>
  );
}
