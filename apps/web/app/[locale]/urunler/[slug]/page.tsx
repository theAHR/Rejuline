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
    { locale: "tr", slug: "cilt-bakim-yagi" },
    { locale: "tr", slug: "nodibet" },
    { locale: "tr", slug: "linolife" },
    { locale: "tr", slug: "tensolin" },
    { locale: "tr", slug: "rejuline-gul-sulari" },
  ];
}

export default async function TrProductPage({ params }: Props) {
  const { locale, slug } = await params;
  if (locale !== "tr" || !isValidLocale(locale)) notFound();

  const product = getProductBySlug("tr", slug);
  if (!product) notFound();

  if (product.simple) {
    return <SimpleProductPage product={product} locale={"tr" as Locale} />;
  }

  return <RichProductPage product={product} locale={"tr" as Locale} />;
}
