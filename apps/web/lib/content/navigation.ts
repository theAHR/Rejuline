import type { Locale } from "@/lib/i18n/config";

export type NavItem = {
  label: Record<Locale, string>;
  href: Record<Locale, string>;
  locales?: Locale[];
  submenu?: {
    label: Record<Locale, string>;
    href: Record<Locale, string>;
  }[];
};

export const navigation: NavItem[] = [
  {
    label: { en: "Products", tr: "Ürünler" },
    href: { en: "/en/products/skin-care-oil", tr: "/tr/urunler/cilt-bakim-yagi" },
    submenu: [
      {
        label: { en: "Skin Care Oil", tr: "Cilt Bakım Yağı" },
        href: { en: "/en/products/skin-care-oil", tr: "/tr/urunler/cilt-bakim-yagi" },
      },
      {
        label: { en: "Nodibet", tr: "Nodibet" },
        href: { en: "/en/products/nodibet", tr: "/tr/urunler/nodibet" },
      },
      {
        label: { en: "Linolife", tr: "Linolife" },
        href: { en: "/en/products/linolife", tr: "/tr/urunler/linolife" },
      },
      {
        label: { en: "Tensolin", tr: "Tensolin" },
        href: { en: "/en/products/tensolin", tr: "/tr/urunler/tensolin" },
      },
      {
        label: { en: "Rejuline Rose Water", tr: "Rejuline Gül Suları" },
        href: {
          en: "/en/products/rejuline-rose-water",
          tr: "/tr/urunler/rejuline-gul-sulari",
        },
      },
    ],
  },
  {
    label: { en: "Rejutech", tr: "Rejutech" },
    href: { en: "/en/rejutech", tr: "/tr/rejutech" },
  },
  {
    label: { en: "Skin Care Protocol", tr: "Rejuline Yenilikler" },
    href: {
      en: "/en/skin-care-protocol",
      tr: "/tr/rejuline-yenilikler",
    },
    locales: ["en"],
  },
  {
    label: { en: "Rejuline Innovation", tr: "Rejuline Yenilikler" },
    href: {
      en: "/en/rejuline-innovation",
      tr: "/tr/rejuline-yenilikler",
    },
  },
  {
    label: { en: "Blog", tr: "Blog" },
    href: { en: "/en/blog", tr: "/tr/blog" },
  },
  {
    label: { en: "About Us", tr: "Hakkımızda" },
    href: { en: "/en/about-us", tr: "/tr/hakkimizda" },
  },
];

export const defaultProductPath: Record<Locale, string> = {
  en: "/en/products/skin-care-oil",
  tr: "/tr/urunler/cilt-bakim-yagi",
};

export const footerContent = {
  company: "Rejuline Sağlık Ürünleri Ltd. Şti.",
  address:
    "Kuştepe Mah. Leylak Sok. Nursanlar İş Mrk. K:1 D:6 Şişli, İstanbul / TURKEY",
  email: "info@rejuline.com.tr",
  phone: "+90 212 306 98 11 (200 Hat) pbx",
  social: {
    facebook: "https://www.facebook.com/rejuline.turkey",
    instagram: "https://www.instagram.com/rejuline_turkey",
    youtube: "https://www.youtube.com/@Rejulineturkey",
  },
  contactTitle: { en: "Contact", tr: "İletişim" },
  socialTitle: { en: "Social Media", tr: "Sosyal Medya" },
};

export const trendyolUrl =
  "https://www.trendyol.com/rejuline/skin-care-oil-100-dogal-italyan-inovasyonu-35-ml-p-37159221?boutiqueId=61&merchantId=142244&filterOverPriceListings=false&sav=true";
