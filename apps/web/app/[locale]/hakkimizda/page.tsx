import { notFound } from "next/navigation";
import AboutPage from "@/components/pages/about-page";
import { isValidLocale, type Locale } from "@/lib/i18n/config";

export default async function HakkimizdaRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "tr" || !isValidLocale(locale)) notFound();
  return <AboutPage locale={"tr" as Locale} />;
}
