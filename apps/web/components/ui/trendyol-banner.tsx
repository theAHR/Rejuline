"use client";

import AppImage from "@/components/ui/app-image";
import { assetPath } from "@/lib/asset-path";
import { trendyolUrl } from "@/lib/content/navigation";

export default function TrendyolBanner() {
  return (
    <a
      href={trendyolUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-2xl border border-line bg-white transition-transform hover:scale-[1.01] editorial-shadow"
    >
      <picture>
        <source media="(max-width: 900px)" srcSet={assetPath("/banner-mobile.png")} />
        <AppImage
          src="/buy-now-click-here.png"
          alt="Trendyol - Buy Now"
          width={1400}
          height={200}
          className="h-auto w-full"
        />
      </picture>
    </a>
  );
}
