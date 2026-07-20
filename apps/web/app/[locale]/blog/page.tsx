import { notFound } from "next/navigation";
import BlogPageClient from "@/components/pages/blog-page";
import { isValidLocale, type Locale } from "@/lib/i18n/config";

export default async function BlogRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  return <BlogPageClient locale={locale as Locale} />;
}
