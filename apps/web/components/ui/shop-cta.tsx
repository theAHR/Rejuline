import { trendyolUrl } from "@/lib/content/navigation";
import type { Locale } from "@/lib/i18n/config";

type Props = {
  locale: Locale;
};

export default function ShopCTA({ locale }: Props) {
  return (
    <a
      href={trendyolUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex items-center justify-between overflow-hidden bg-moss px-6 py-10 text-white lg:px-10 lg:py-14"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)",
        }}
      />
      <div className="relative">
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-white/60">
          Trendyol · Official Store
        </p>
        <p className="mt-3 font-display text-3xl tracking-tight lg:text-5xl">
          {locale === "tr" ? (
            <>
              Şimdi <em>satın al</em>
            </>
          ) : (
            <>
              Shop <em>now</em>
            </>
          )}
        </p>
      </div>
      <span className="relative flex h-12 w-12 items-center justify-center border border-white/35 font-mono text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:border-white/70">
        →
      </span>
    </a>
  );
}
