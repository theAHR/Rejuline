import { notFound } from "next/navigation";
import RichProductPage from "@/components/products/rich-product-page";
import SimpleProductPage from "@/components/products/simple-product-page";
import { getProductBySlug } from "@/lib/content/products/registry";
import { isValidLocale, type Locale } from "@/lib/i18n/config";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  return [
    { locale: "en", slug: "skin-care-oil" },
    { locale: "en", slug: "nodibet" },
    { locale: "en", slug: "linolife" },
    { locale: "en", slug: "tensolin" },
    { locale: "en", slug: "rejuline-rose-water" },
  ];
}

export default async function EnProductPage({ params }: Props) {
  const { locale, slug } = await params;
  if (locale !== "en" || !isValidLocale(locale)) notFound();

  const product = getProductBySlug("en", slug);
  if (!product) notFound();

  if (product.simple) {
    return <SimpleProductPage product={product} locale={"en" as Locale} />;
  }

  return <RichProductPage product={product} locale={"en" as Locale} />;
}
