import Link from "next/link";
import AppImage from "@/components/ui/app-image";
import { featuredProducts } from "@/lib/content/products/registry";
import type { Locale } from "@/lib/i18n/config";

type Props = {
  locale: Locale;
  title: string;
};

export default function RelatedStrip({ locale, title }: Props) {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 text-parchment">
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-moss/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-copper/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-copper-soft">
              Collection
            </p>
            <h2 className="mt-3 font-display text-4xl italic lg:text-5xl">{title}</h2>
          </div>
          <p className="max-w-xs text-sm text-parchment/40">
            {locale === "tr"
              ? "Rejuline ürün ailesini keşfedin."
              : "Explore the Rejuline product family."}
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {featuredProducts.map((product, i) => (
            <Link
              key={product.id}
              href={product.href[locale]}
              className="group relative overflow-hidden bg-void"
            >
              <div className="relative aspect-[3/4]">
                <AppImage
                  src={product.image}
                  alt={product.name[locale]}
                  fill
                  className="object-contain p-8 transition-transform duration-500 group-hover:scale-[1.04]"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="font-mono text-[9px] tracking-[0.3em] text-copper-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-2xl transition-colors group-hover:italic group-hover:text-copper-soft">
                    {product.name[locale]}
                  </h3>
                  <span className="mt-3 inline-block font-mono text-[10px] uppercase tracking-[0.25em] text-parchment/40 transition-colors group-hover:text-parchment/80">
                    {locale === "tr" ? "Keşfet →" : "Explore →"}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
