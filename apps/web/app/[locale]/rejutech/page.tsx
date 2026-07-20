import { notFound } from "next/navigation";
import RejutechPage from "@/components/pages/rejutech-page";
import { isValidLocale, type Locale } from "@/lib/i18n/config";

export default async function RejutechRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  return <RejutechPage locale={locale as Locale} />;
}
