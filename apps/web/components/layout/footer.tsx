import Link from "next/link";
import AppImage from "@/components/ui/app-image";
import { footerContent, navigation } from "@/lib/content/navigation";
import type { Locale } from "@/lib/i18n/config";

type Props = {
  locale: Locale;
};

export default function Footer({ locale }: Props) {
  const year = new Date().getFullYear();
  const nav = navigation.filter(
    (item) => !item.locales || item.locales.includes(locale)
  );

  return (
    <footer className="bg-void text-parchment">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <AppImage
            src="/company-logo.png"
            alt="Rejuline"
            width={160}
            height={32}
            className="h-8 w-auto object-contain brightness-0 invert"
          />
          <p className="mt-6 max-w-xs font-display text-2xl italic leading-snug text-parchment/80">
            {locale === "tr"
              ? "Yeniden gençleşmek için bilim."
              : "Science for being young again."}
          </p>
        </div>

        <div className="lg:col-span-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-copper-soft">
            {locale === "tr" ? "Keşfet" : "Explore"}
          </p>
          <nav className="mt-5 flex flex-col gap-2.5">
            {nav.map((item) => (
              <Link
                key={item.href[locale]}
                href={item.href[locale]}
                className="font-mono text-[11px] uppercase tracking-[0.15em] text-parchment/45 transition-colors hover:text-copper-soft"
              >
                {item.label[locale]}
              </Link>
            ))}
          </nav>
        </div>

        <div className="lg:col-span-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-copper-soft">
            {footerContent.contactTitle[locale]}
          </p>
          <div className="mt-5 space-y-2 text-sm leading-relaxed text-parchment/60">
            <p>{footerContent.company}</p>
            <p>{footerContent.address}</p>
            <p>
              <a
                href={`mailto:${footerContent.email}`}
                className="text-parchment transition-colors hover:text-copper-soft"
              >
                {footerContent.email}
              </a>
            </p>
            <p>
              <a
                href="tel:+902123069811"
                className="text-parchment transition-colors hover:text-copper-soft"
              >
                {footerContent.phone}
              </a>
            </p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-copper-soft">
            {footerContent.socialTitle[locale]}
          </p>
          <div className="mt-5 flex flex-col gap-3 font-mono text-xs uppercase tracking-widest">
            <a
              href={footerContent.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-parchment/50 transition-colors hover:text-copper-soft"
            >
              Instagram
            </a>
            <a
              href={footerContent.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-parchment/50 transition-colors hover:text-copper-soft"
            >
              Facebook
            </a>
            <a
              href={footerContent.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-parchment/50 transition-colors hover:text-copper-soft"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-parchment/10 py-6 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-parchment/30">
        © {year} Rejuline
      </div>
    </footer>
  );
}
