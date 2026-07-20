import AppImage from "@/components/ui/app-image";
import type { ProductConfig } from "@/lib/content/products/registry";
import type { Locale } from "@/lib/i18n/config";
import PageHero from "@/components/ui/page-hero";
import PageSection, { SectionLabel } from "@/components/ui/page-section";

type Props = {
  product: ProductConfig;
  locale: Locale;
};

export default function SimpleProductPage({ product, locale }: Props) {
  const content = product.simple!;
  const title = product.name[locale];

  return (
    <>
      {content.heroImage ? (
        <PageHero
          eyebrow="Rejuline®"
          title={title}
          subtitle={content.comingSoon[locale]}
          image={content.heroImage}
          imageAlt={title}
        />
      ) : (
        <PageHero
          eyebrow="Rejuline®"
          title={title}
          subtitle={content.comingSoon[locale]}
          dark={false}
        />
      )}

      <PageSection>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <article className="lg:col-span-7">
            <SectionLabel>
              {locale === "tr" ? "Ürün hakkında" : "About the product"}
            </SectionLabel>
            <p className="mt-6 whitespace-pre-line text-[0.9375rem] leading-[1.9] text-charcoal/75 sm:text-base lg:text-lg">
              {content.description[locale]}
            </p>
          </article>

          {content.image && (
            <div className="relative aspect-[3/4] overflow-hidden bg-parchment lg:col-span-4 lg:col-start-9">
              <AppImage
                src={content.image}
                alt={title}
                fill
                className="object-contain p-10"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
          )}
        </div>
      </PageSection>
    </>
  );
}
