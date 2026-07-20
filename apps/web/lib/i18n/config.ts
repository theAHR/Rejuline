export type Locale = "en" | "tr";

export const locales: Locale[] = ["en", "tr"];
export const defaultLocale: Locale = "en";

export function isValidLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export const localeNames: Record<Locale, string> = {
  en: "English",
  tr: "Türkçe",
};
