"use client";

import { MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GARAGE_CONFIG } from "@/data/garage";

export function MobileStickyBar() {
  const { t } = useLanguage();

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-border bg-background md:hidden">
      <a
        href={GARAGE_CONFIG.contact.phoneHref}
        className="inline-flex h-14 items-center justify-center gap-2 bg-accent text-sm font-semibold text-accent-foreground"
      >
        <Phone className="h-4 w-4" />
        {t.mobileBar.callNow}
      </a>
      <a
        href={GARAGE_CONFIG.links.googleMaps}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-14 items-center justify-center gap-2 bg-dark text-sm font-semibold text-white"
      >
        <MapPin className="h-4 w-4" />
        {t.mobileBar.directions}
      </a>
    </div>
  );
}
