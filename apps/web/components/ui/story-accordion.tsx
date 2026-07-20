"use client";

import { useMemo, useState } from "react";
import type { ContentCard } from "@/lib/content/products/registry";
import { cn } from "@/lib/utils";

type Props = {
  cards: ContentCard[];
};

type Prepared = ContentCard & {
  label: string;
  bullets?: string[];
};

function prepareCard(card: ContentCard, index: number): Prepared {
  const label = card.eyebrow || card.heading || `Section ${index + 1}`;
  if (card.type === "ingredients") return { ...card, label };

  const lines = (card.description ?? "").split(/\r?\n/);
  const bullets: string[] = [];
  const plain: string[] = [];
  for (const line of lines) {
    const t = line.trim();
    if (!t) continue;
    const m = t.match(/^[•\-*]\s*(.+)/);
    if (m) bullets.push(m[1]);
    else plain.push(t);
  }
  return {
    ...card,
    label,
    description: plain.join("\n\n"),
    bullets: bullets.length ? bullets : card.bullets,
  };
}

export default function StoryAccordion({ cards }: Props) {
  const [open, setOpen] = useState<number | null>(0);
  const prepared = useMemo(
    () => cards.map((card, i) => prepareCard(card, i)),
    [cards]
  );

  return (
    <div className="border-y border-charcoal/10">
      {prepared.map((card, index) => {
        const isOpen = open === index;

        return (
          <div
            key={`${card.label}-${index}`}
            className={cn(
              "border-b border-charcoal/10 last:border-b-0",
              isOpen && "bg-parchment/50"
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left lg:py-8"
            >
              <div className="flex min-w-0 items-baseline gap-4 lg:gap-7">
                <span className="shrink-0 font-mono text-[11px] tabular-nums tracking-[0.18em] text-copper">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "font-display text-[1.35rem] leading-[1.15] sm:text-3xl lg:text-[2.5rem]",
                    isOpen ? "italic text-moss" : "text-charcoal"
                  )}
                >
                  {card.label}
                </span>
              </div>
              <span
                className={cn(
                  "relative flex h-8 w-8 shrink-0 items-center justify-center border transition-colors duration-150",
                  isOpen
                    ? "border-moss bg-moss text-parchment"
                    : "border-charcoal/20 text-charcoal"
                )}
                aria-hidden
              >
                <span className="absolute h-px w-3 bg-current" />
                <span
                  className={cn(
                    "absolute h-3 w-px bg-current transition-transform duration-150",
                    isOpen && "scale-y-0"
                  )}
                />
              </span>
            </button>

            {/* CSS grid accordion — no Framer height:auto lag */}
            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-200 ease-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              )}
            >
              <div className="overflow-hidden">
                <div className="pb-8 pl-0 lg:pb-10 lg:pl-[4.25rem]">
                  <div className="max-w-3xl space-y-5 border-l-2 border-copper/40 pl-5 lg:pl-7">
                    {card.heading && card.heading !== card.eyebrow && (
                      <h3 className="font-display text-xl text-charcoal">
                        {card.heading}
                      </h3>
                    )}

                    {card.type === "ingredients" ? (
                      <div className="space-y-8">
                        {card.ingredients?.map((ing) => (
                          <div key={ing.id}>
                            <h4 className="font-display text-lg italic text-moss sm:text-xl">
                              {ing.title}
                            </h4>
                            <p className="mt-2 text-[0.9375rem] leading-[1.75] text-charcoal/75">
                              {ing.shortText}
                            </p>
                            <p className="mt-2 text-sm leading-[1.75] text-mist">
                              {ing.longText}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <>
                        {card.description && (
                          <p className="whitespace-pre-line text-[0.9375rem] leading-[1.8] text-charcoal/75 sm:text-base">
                            {card.description}
                          </p>
                        )}
                        {card.bullets && card.bullets.length > 0 && (
                          <ul className="space-y-2.5">
                            {card.bullets.map((b) => (
                              <li
                                key={b}
                                className="flex gap-3 text-[0.9375rem] text-charcoal/75"
                              >
                                <span className="mt-[0.7em] h-px w-3.5 shrink-0 bg-copper" />
                                {b}
                              </li>
                            ))}
                          </ul>
                        )}
                        {card.extraText && (
                          <p className="text-[0.9375rem] italic leading-[1.75] text-moss">
                            {card.extraText}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
