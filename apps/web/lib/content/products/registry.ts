import type { Locale } from "@/lib/i18n/config";
import skinCareOilEn from "./skin-care-oil.en.json";
import skinCareOilTr from "./skin-care-oil.tr.json";
import nodibetEn from "./nodibet.en.json";
import nodibetTr from "./nodibet.tr.json";
import simpleProductsData from "../simple-products.json";

export type ContentCard = {
  eyebrow?: string;
  heading?: string;
  description?: string;
  extraText?: string;
  bullets?: string[];
  type?: "ingredients";
  ingredients?: {
    id: string;
    title: string;
    shortText: string;
    longText: string;
  }[];
  disableReadMore?: boolean;
};

export type ProductConfig = {
  id: string;
  slug: Record<Locale, string>;
  name: Record<Locale, string>;
  slides?: string[];
  showTrendyol?: boolean;
  cards?: ContentCard[];
  simple?: {
    image?: string;
    heroImage?: string;
    comingSoon: Record<Locale, string>;
    description: Record<Locale, string>;
  };
};

type SimpleProductKey = "linolife" | "tensolin" | "rose-water";

function buildSimpleProduct(
  id: SimpleProductKey,
  slug: Record<Locale, string>
): ProductConfig {
  const en = simpleProductsData.en[id];
  const tr = simpleProductsData.tr[id];
  return {
    id: id === "rose-water" ? "rose-water" : id,
    slug,
    name: { en: en.name, tr: tr.name },
    simple: {
      image: ("image" in en ? en.image : undefined) ?? ("image" in tr ? tr.image : undefined),
      heroImage:
        ("heroImage" in en ? en.heroImage : undefined) ??
        ("heroImage" in tr ? tr.heroImage : undefined),
      comingSoon: { en: en.comingSoon, tr: tr.comingSoon },
      description: {
        en: normalizeText(en.description),
        tr: normalizeText(tr.description),
      },
    },
  };
}

function normalizeText(text: string) {
  return text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n\n");
}

export const featuredProducts = [
  {
    id: "protocol",
    name: { en: "Skin Care Protocol Package", tr: "Skin Care Protocol Package" },
    image: "/product1.webp",
    href: { en: "/en/products/skin-care-oil", tr: "/tr/urunler/cilt-bakim-yagi" },
  },
  {
    id: "skin-care-oil",
    name: { en: "Skin Care Oil", tr: "Cilt Bakım Yağı" },
    image: "/product3.png",
    href: { en: "/en/products/skin-care-oil", tr: "/tr/urunler/cilt-bakim-yagi" },
  },
  {
    id: "nodibet",
    name: { en: "Nodibet", tr: "Nodibet" },
    image: "/product2.webp",
    href: { en: "/en/products/nodibet", tr: "/tr/urunler/nodibet" },
  },
];

export const products: ProductConfig[] = [
  {
    id: "skin-care-oil",
    slug: { en: "skin-care-oil", tr: "cilt-bakim-yagi" },
    name: { en: "Skin Care Oil", tr: "Cilt Bakım Yağı" },
    showTrendyol: true,
    cards: skinCareOilEn as ContentCard[],
  },
  {
    id: "nodibet",
    slug: { en: "nodibet", tr: "nodibet" },
    name: { en: "Nodibet", tr: "Nodibet" },
    slides: ["/Site-Banner1.png", "/Site-Banner2.png"],
    cards: nodibetEn as ContentCard[],
  },
  buildSimpleProduct("linolife", { en: "linolife", tr: "linolife" }),
  buildSimpleProduct("tensolin", { en: "tensolin", tr: "tensolin" }),
  buildSimpleProduct("rose-water", {
    en: "rejuline-rose-water",
    tr: "rejuline-gul-sulari",
  }),
];

const cardsByLocale: Record<Locale, Record<string, ContentCard[]>> = {
  en: {
    "skin-care-oil": skinCareOilEn as ContentCard[],
    nodibet: nodibetEn as ContentCard[],
  },
  tr: {
    "skin-care-oil": skinCareOilTr as ContentCard[],
    nodibet: nodibetTr as ContentCard[],
  },
};

const slideLocaleMap: Record<Locale, { desktop: string[]; mobile: string[] }> = {
  en: {
    desktop: ["/EnglishL1.png", "/EnglishL2.png"],
    mobile: ["/English1.png", "/English2.png"],
  },
  tr: {
    desktop: ["/Turkish-l1.png", "/TurkishL2.png"],
    mobile: ["/Turkish1.png", "/Turkish-2.png"],
  },
};

export function getProductBySlug(locale: Locale, slug: string) {
  return products.find((p) => p.slug[locale] === slug);
}

export function getProductCards(productId: string, locale: Locale) {
  return cardsByLocale[locale][productId];
}

export function getProductSlides(product: ProductConfig, locale: Locale) {
  if (product.slides) return { desktop: product.slides, mobile: product.slides };
  if (product.id === "skin-care-oil") return slideLocaleMap[locale];
  return { desktop: [], mobile: [] };
}

export function getAllProductSlugs(locale: Locale) {
  return products.map((p) => p.slug[locale]);
}
