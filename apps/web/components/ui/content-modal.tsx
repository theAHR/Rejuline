"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import type { ContentCard } from "@/lib/content/products/registry";

type Props = {
  card: ContentCard | null;
  onClose: () => void;
};

export default function ContentModal({ card, onClose }: Props) {
  useEffect(() => {
    if (!card) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [card, onClose]);

  if (!card) return null;

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center bg-ink/40 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[1.5rem] border border-line bg-white p-6 editorial-shadow sm:p-8"
        role="dialog"
        aria-modal="true"
      >
        <button
          type="button"
          onClick={onClose}
          className="ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink hover:bg-line"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {card.eyebrow && (
          <span className="mt-2 inline-flex rounded-full bg-accent-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent">
            {card.eyebrow}
          </span>
        )}

        {card.heading && (
          <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
            {card.heading}
          </h2>
        )}

        {card.description && (
          <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ink-muted">
            {card.description}
          </p>
        )}

        {card.type === "ingredients" && (
          <div className="mt-6 space-y-6">
            {card.ingredients?.map((ing) => (
              <div key={ing.id} className="border-t border-line pt-5 first:border-0 first:pt-0">
                <h3 className="font-display text-lg font-semibold text-ink">{ing.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{ing.shortText}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted/90">{ing.longText}</p>
              </div>
            ))}
          </div>
        )}

        {(card.bullets?.length ?? 0) > 0 && (
          <ul className="mt-5 space-y-2">
            {card.bullets!.map((b) => (
              <li key={b} className="flex gap-2 text-sm text-ink-muted">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {b}
              </li>
            ))}
          </ul>
        )}

        {card.extraText && (
          <p className="mt-5 text-sm leading-relaxed text-ink-muted">{card.extraText}</p>
        )}
      </motion.div>
    </div>
  );
}
