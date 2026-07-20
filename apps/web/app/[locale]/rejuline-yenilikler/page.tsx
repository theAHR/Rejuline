import { notFound } from "next/navigation";
import InnovationPage from "@/components/pages/innovation-page";
import { getInnovationContent } from "@/lib/content/long-form-pages";
import { isValidLocale } from "@/lib/i18n/config";

export default async function RejulineYeniliklerRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "tr" || !isValidLocale(locale)) notFound();
  const content = getInnovationContent("tr");
  return (
    <InnovationPage title={content.title} sections={content.sections} locale="tr" />
  );
}
