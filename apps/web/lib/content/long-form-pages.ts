import type { Locale } from "@/lib/i18n/config";
import innovationEn from "./innovation.en.json";
import innovationTr from "./innovation.tr.json";
import protocolEn from "./protocol.en.json";

export type InnovationSection = {
  heading?: string;
  headingLevel?: number;
  subhead?: string;
  paragraphs?: string[];
  ordered?: string[];
  formula?: string;
};

export type ProtocolSection = {
  title: string;
  ordered: string[];
  list: string[];
};

export const innovationContent = {
  en: innovationEn as { title: string; sections: InnovationSection[] },
  tr: innovationTr as { title: string; sections: InnovationSection[] },
};

export const protocolContent = {
  en: protocolEn as {
    title: string;
    lead: string;
    sections: ProtocolSection[];
    video?: string;
  },
};

export function getInnovationContent(locale: Locale) {
  return innovationContent[locale];
}

export function getProtocolContent(locale: Locale) {
  return protocolContent[locale as "en"] ?? null;
}
