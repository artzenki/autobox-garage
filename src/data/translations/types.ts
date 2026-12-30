import type { ServiceId } from "../garage";

export type Locale = "en" | "sq" | "mk" | "tr";

export interface ServiceCopy {
  id: ServiceId;
  title: string;
  shortDescription: string;
  tag?: string;
  featured?: boolean;
}

export interface KpiRow {
  value: string;
  label: string;
}

export interface TowingStep {
  number: string;
  title: string;
  description: string;
}

export interface TranslationDictionary {
  locale: Locale;
  label: string;
  nativeName: string;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    services: string;
    alignment: string;
    towing: string;
    directions: string;
    contact: string;
    callCaption: string;
    callNow: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    slides: {
      id: "towing" | "alignment" | "mechanic";
      label: string;
      alt: string;
      topBadge: string;
      bottomBadge: string;
      href: string;
    }[];
    kpis: KpiRow[];
    towingQuickTitle: string;
    towingQuickSubtitle: string;
  };
  alignment: {
    eyebrow: string;
    title: string;
    partnerBadge: string;
    precisionStat: string;
    precisionLabel: string;
    description: string;
    highlights: {
      number: string;
      title: string;
      description: string;
    }[];
    cta: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewContactLink: string;
    items: ServiceCopy[];
  };
  towing: {
    badge: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    cardTitle: string;
    steps: TowingStep[];
  };
  directions: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    hoursLabel: string;
    weekdaysLabel: string;
    saturdayLabel: string;
    sundayLabel: string;
    closedLabel: string;
    vehiclesLabel: string;
    vehicleChips: string[];
    vehiclesExcludedTitle: string;
    vehiclesExcluded: string;
    copyAddress: string;
    addressCopied: string;
    getDirections: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    phoneLabel: string;
    whatsappLabel: string;
    facebookLabel: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneFieldLabel: string;
    phonePlaceholder: string;
    serviceLabel: string;
    servicePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    formFootnote: string;
    successMessage: string;
  };
  footer: {
    topPrompt: string;
    description: string;
    servicesTitle: string;
    quickLinks: string;
    hoursTitle: string;
    towingNote: string;
    rightsReserved: string;
  };
  mobileBar: {
    callNow: string;
    directions: string;
  };
}
