import { notFound } from "next/navigation";
import InnovationPage from "@/components/pages/innovation-page";
import { getInnovationContent } from "@/lib/content/long-form-pages";
import { isValidLocale, type Locale } from "@/lib/i18n/config";

export default async function RejulineInnovationRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en" || !isValidLocale(locale)) notFound();
  const content = getInnovationContent("en");
  return (
    <InnovationPage title={content.title} sections={content.sections} locale="en" />
  );
}

export async function generateMetadata() {
  return { title: "Rejuline innovations — Rejuline" };
}
