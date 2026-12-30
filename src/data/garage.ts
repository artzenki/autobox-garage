export type ServiceId =
  | "alignment"
  | "engine"
  | "brakes-suspension"
  | "timing-oil"
  | "dpf"
  | "obd"
  | "electrical"
  | "towing";

export const GARAGE_CONFIG = {
  name: "Autobox Garage",
  tagline: "Precision Auto Repair & 3D Laser Alignment",
  city: "Gostivar",
  country: "North Macedonia",
  countryCode: "MK",

  address: {
    street: "Nikolla Parapunov",
    city: "Gostivar",
    postalCode: "1230",
    country: "North Macedonia",
    full: "Nikolla Parapunov, Gostivar, North Macedonia",
  },

  links: {
    googleMaps: "https://maps.app.goo.gl/gdAvMggCwnLQrR6V9",
    facebook:
      "https://www.facebook.com/p/Auto-Box-Garage-Goetivar-61595457806908/",
  },

  /**
   * Placeholder contact variables — replace with real numbers/hours when ready.
   */
  contact: {
    phoneDisplay: "+389 7X XXX XXX",
    phoneHref: "tel:+38970000000",
    whatsappNumber: "38970000000",
    whatsappHref: "https://wa.me/38970000000",
    email: "info@autoboxgarage.mk",
    /** Optional endpoint for static contact form (e.g. Web3Forms, Formspree, or Resend API route) */
    formEndpoint: "",
  },

  hours: {
    weekdays: "08:00 – 18:00",
    saturday: "08:00 – 15:00",
    sunday: "Closed",
    towingAvailability: "Emergency Assistance",
  },

  alignmentHighlight: {
    partner: "Hunter Engineering Company",
    precision: "99.99%",
  },

  vehicles: {
    accepted: ["passenger", "suv", "van", "pickup"] as const,
    excluded: ["semi-trucks", "heavy-commercial"] as const,
  },

  /**
   * Centralized image paths — swap URLs for local `/images/...` shop photos later.
   */
  images: {
    logo: "/images/autobox-logo.png",
    logoFooter: "/images/autobox-logo-white-stroke.png",
    hero: "/images/hero-tow-truck.png",
    heroAlignment:
      "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=1600&q=80",
    heroMechanic:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1600&q=80",
    alignment:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=80",
    workshop:
      "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=1200&q=80",
    diagnostics:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80",
    towing:
      "https://images.unsplash.com/photo-1562911791-c7a97b729ec5?auto=format&fit=crop&w=1200&q=80",
  },
} as const;
