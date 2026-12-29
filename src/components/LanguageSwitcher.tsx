"use client";

import { useLanguage } from "@/context/LanguageContext";
import { SUPPORTED_LOCALES, TRANSLATIONS } from "@/data/translations";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className="inline-flex items-center border border-border bg-background"
      role="group"
      aria-label="Language switcher"
    >
      {SUPPORTED_LOCALES.map((code) => {
        const isActive = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={isActive}
            className={`px-2.5 py-1.5 text-xs font-semibold tracking-tight transition-colors cursor-pointer ${
              isActive
                ? "bg-accent text-accent-foreground"
                : "text-body hover:bg-concrete hover:text-foreground"
            }`}
          >
            {TRANSLATIONS[code].label}
          </button>
        );
      })}
    </div>
  );
}
