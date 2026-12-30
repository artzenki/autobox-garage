import { en } from "./en";
import { mk } from "./mk";
import { sq } from "./sq";
import { tr } from "./tr";
import type { Locale, TranslationDictionary } from "./types";

export type { Locale, ServiceCopy, TranslationDictionary } from "./types";

export const DEFAULT_LOCALE: Locale = "sq";

export const SUPPORTED_LOCALES: readonly Locale[] = ["sq", "mk", "tr", "en"] as const;

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en,
  sq,
  mk,
  tr,
};
