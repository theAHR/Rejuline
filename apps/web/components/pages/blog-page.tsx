"use client";

import { useEffect, useState } from "react";
import AppImage from "@/components/ui/app-image";
import { X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { blogPosts } from "@/lib/content/blog";
import PageHero from "@/components/ui/page-hero";
import PageSection from "@/components/ui/page-section";

type Props = {
  locale: Locale;
};

export default function BlogPageClient({ locale }: Props) {
  const posts = blogPosts[locale];
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = posts.find((p) => p.id === activeId) ?? null;

  useEffect(() => {
    document.body.style.overflow = activeId ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeId]);

  return (
    <>
      <PageHero
        eyebrow={locale === "tr" ? "Günlük" : "Journal"}
        title="Blog"
        subtitle={
          locale === "tr"
            ? "Cilt bakımı, doğal yağlar ve bilimsel içgörüler."
            : "Skincare, natural oils, and scientific insights."
        }
        dark={false}
        size="md"
      />

      <PageSection>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setActiveId(post.id)}
              className="group overflow-hidden border border-charcoal/10 bg-bone text-left transition-colors hover:border-copper/40 hover:bg-parchment/60"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <AppImage
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <div className="p-6">
                <span className="font-mono text-[9px] tracking-[0.3em] text-copper">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-3 font-display text-xl leading-snug text-charcoal transition-colors group-hover:italic sm:text-2xl">
                  {post.title}
                </h2>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-charcoal/55">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-moss opacity-0 transition-opacity group-hover:opacity-100">
                  {locale === "tr" ? "Oku →" : "Read →"}
                </span>
              </div>
            </button>
          ))}
        </div>
      </PageSection>

      {active && (
        <div
          className="fixed inset-0 z-[100] overflow-y-auto bg-void/90 backdrop-blur-sm transition-opacity"
          onClick={() => setActiveId(null)}
        >
          <article
            className="mx-auto my-6 max-w-3xl animate-[fade-in_0.2s_ease-out] border border-charcoal/10 bg-bone sm:my-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9]">
              <AppImage src={active.image} alt={active.title} fill className="object-cover" />
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-void text-parchment transition-colors hover:bg-charcoal"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-8 sm:p-12">
              <h2 className="font-display text-3xl text-charcoal lg:text-4xl">{active.title}</h2>
              <div className="mt-8 space-y-5 border-l-2 border-copper/40 pl-6 text-[0.9375rem] leading-[1.85] text-charcoal/75">
                {active.blocks.map((block, i) => {
                  if (block.type === "p") return <p key={i}>{block.text}</p>;
                  if (block.type === "h3")
                    return (
                      <h3 key={i} className="pt-2 font-display text-xl italic text-moss">
                        {block.text}
                      </h3>
                    );
                  if (block.type === "ul")
                    return (
                      <ul key={i} className="space-y-2">
                        {block.items.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span className="mt-2.5 h-px w-3 shrink-0 bg-copper" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    );
                  return null;
                })}
              </div>
            </div>
          </article>
        </div>
      )}
    </>
  );
}
