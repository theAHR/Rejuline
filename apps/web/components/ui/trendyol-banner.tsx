"use client";

import Image from "next/image";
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
        <source media="(max-width: 900px)" srcSet={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/banner-mobile.png`} />
        <Image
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
