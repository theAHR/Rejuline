import Link from "next/link";
import Image from "next/image";
import { featuredProducts } from "@/lib/content/products/registry";
import type { Locale } from "@/lib/i18n/config";

type Props = {
  locale: Locale;
  title: string;
  readMoreLabel: string;
};

export default function RelatedProducts({ locale, title, readMoreLabel }: Props) {
  return (
    <section className="mt-20 border-t border-line pt-16">
      <h2 className="text-center font-display text-3xl font-semibold text-ink">{title}</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {featuredProducts.map((product) => (
          <article
            key={product.id}
            className="group overflow-hidden rounded-[1.75rem] border border-line bg-white editorial-shadow transition-transform hover:-translate-y-1"
          >
            <div className="relative aspect-[4/5] bg-surface">
              <Image
                src={product.image}
                alt={product.name[locale]}
                fill
                className="object-contain p-6 transition-transform group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-6 text-center">
              <h3 className="font-display text-lg font-semibold text-ink">
                {product.name[locale]}
              </h3>
              <Link
                href={product.href[locale]}
                className="mt-4 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent"
              >
                {readMoreLabel}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
