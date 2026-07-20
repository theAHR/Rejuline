import ImmersiveHero from "@/components/ui/immersive-hero";
import StoryAccordion from "@/components/ui/story-accordion";
import RelatedStrip from "@/components/ui/related-strip";
import ShopCTA from "@/components/ui/shop-cta";
import {
  getProductCards,
  getProductSlides,
  type ProductConfig,
} from "@/lib/content/products/registry";
import type { Locale } from "@/lib/i18n/config";

type Props = {
  product: ProductConfig;
  locale: Locale;
};

const labels = {
  story: { en: "The Story", tr: "Hikâye" },
  related: { en: "Our Products", tr: "Ürünlerimiz" },
};

export default function RichProductPage({ product, locale }: Props) {
  const slides = getProductSlides(product, locale);
  const cards = getProductCards(product.id, locale) ?? product.cards ?? [];

  return (
    <>
      <ImmersiveHero
        desktopSlides={slides.desktop}
        mobileSlides={slides.mobile}
        altPrefix={product.name[locale]}
        productName={product.name[locale]}
        subtitle={
          locale === "tr"
            ? "Saf, virgin ve değerli içeriklerle hazırlanmış kozmetik bakım."
            : "A distinctive cosmetic oil crafted with pure, virgin, and precious ingredients."
        }
      />

      {product.showTrendyol && <ShopCTA locale={locale} />}

      <section className="relative mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-copper">
              {labels.story[locale]}
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.08] text-charcoal">
              {locale === "tr" ? (
                <>
                  Her detayda <em className="text-moss">bilim</em>,
                  <br />
                  her dokunuşta <em className="text-moss">doğa</em>.
                </>
              ) : (
                <>
                  Science in every detail,
                  <br />
                  <em className="text-moss">nature</em> in every touch.
                </>
              )}
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-mist lg:pb-2">
            {locale === "tr"
              ? "Bölümleri açarak ürünün felsefesini, içeriğini ve kullanımını keşfedin."
              : "Open each chapter to explore philosophy, ingredients, and how to use."}
          </p>
        </div>

        <StoryAccordion cards={cards} />
      </section>

      <RelatedStrip locale={locale} title={labels.related[locale]} />
    </>
  );
}
