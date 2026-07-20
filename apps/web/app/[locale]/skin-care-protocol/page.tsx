import { notFound } from "next/navigation";
import ProtocolPage from "@/components/pages/protocol-page";
import { getProtocolContent } from "@/lib/content/long-form-pages";
import { isValidLocale } from "@/lib/i18n/config";

export default async function SkinCareProtocolRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en" || !isValidLocale(locale)) notFound();
  const content = getProtocolContent("en");
  if (!content) notFound();
  return (
    <ProtocolPage
      title={content.title}
      lead={content.lead}
      sections={content.sections}
      video={content.video}
    />
  );
}
