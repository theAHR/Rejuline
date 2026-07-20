import StoreProvider from "@/lib/store/provider";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { isValidLocale, type Locale } from "@/lib/i18n/config";
import { notFound } from "next/navigation";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "tr" }];
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  return (
    <StoreProvider locale={locale}>
      <div className="min-h-screen bg-bone">
        <Header locale={locale as Locale} />
        <main>{children}</main>
        <Footer locale={locale as Locale} />
      </div>
    </StoreProvider>
  );
}
