import type { Locale } from "./config";
import en from "@/messages/en.json";
import tr from "@/messages/tr.json";

export type Messages = typeof en;

const dictionaries: Record<Locale, Messages> = { en, tr };

export function getDictionary(locale: Locale): Messages {
  return dictionaries[locale] ?? dictionaries.en;
}

export type Dictionary = Messages;
