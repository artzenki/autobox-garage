import type { TranslationDictionary } from "./types";

export const en: TranslationDictionary = {
  locale: "en",
  label: "EN",
  nativeName: "English",
  meta: {
    title: "Autobox Garage | Auto Repair & 3D Laser Tire Alignment in Gostivar",
    description:
      "Autobox Garage in Gostivar, North Macedonia. Hunter Engineering 3D laser tire alignment (99.99% precision), engine overhauls, brakes, DPF cleaning, OBD diagnostics, and car towing.",
  },
  nav: {
    services: "Services",
    alignment: "3D Alignment",
    towing: "Car Towing",
    directions: "Directions",
    contact: "Contact",
    callCaption: "Call the workshop",
    callNow: "Call Now",
  },
  hero: {
    badge: "Auto Repair · Gostivar, North Macedonia",
    headline: "Precision Auto Repair & 3D Alignment.",
    subheadline:
      "Full-service mechanical care, computerized diagnostics, and Hunter Engineering 3D laser tire alignment for passenger cars, SUVs, vans, and light pickups.",
    primaryCta: "Call Autobox Garage",
    secondaryCta: "Get Directions",
    slides: [
      {
        id: "alignment",
        label: "3D Tire Alignment",
        alt: "Hunter Engineering 3D laser tire alignment service at Autobox Garage",
        topBadge: "Hunter Engineering · 99.99% Precision",
        bottomBadge: "4-Wheel Laser Calibration",
        href: "#alignment",
      },
      {
        id: "mechanic",
        label: "Mechanic Work",
        alt: "Professional automotive mechanical repair and engine diagnostics",
        topBadge: "OBD Diagnostics · Engine & Brakes",
        bottomBadge: "DPF Cleaning & Full Service",
        href: "#services",
      },
      {
        id: "towing",
        label: "Car Towing",
        alt: "Autobox Garage flatbed tow truck carrying a single passenger car",
        topBadge: "24/7 Roadside Assistance",
        bottomBadge: "Car Towing · Gostivar & Area",
        href: "#towing",
      },
    ],
    kpis: [
      { value: "99.99%", label: "Hunter 3D laser accuracy" },
      { value: "8 Services", label: "Mechanical, OBD & towing" },
      { value: "Light Fleet", label: "Cars, SUVs, vans & pickups" },
      { value: "Gostivar", label: "Nikolla Parapunov" },
    ],
    towingQuickTitle: "Need Car Towing?",
    towingQuickSubtitle: "Fast roadside recovery to our workshop",
  },
  alignment: {
    eyebrow: "Flagship Specialty",
    title: "3D Laser Tire Alignment by Hunter Engineering.",
    partnerBadge: "Powered by Hunter Engineering Company",
    precisionStat: "99.99%",
    precisionLabel: "Laser precision guaranteed",
    description:
      "Protect your tires, improve fuel economy, and restore factory-sharp steering with our Hunter Engineering Company 3D laser wheel alignment bay.",
    highlights: [
      {
        number: "01.",
        title: "99.99% Laser Precision",
        description:
          "High-definition 3D imaging targets measure wheel geometry to factory tolerances.",
      },
      {
        number: "02.",
        title: "Even Tire Wear",
        description:
          "Eliminates premature inner/outer tread wear and extends the lifespan of every tire.",
      },
      {
        number: "03.",
        title: "Complete 4-Wheel Calibration",
        description:
          "Exact camber, caster, and toe adjustments for straight, stable highway handling.",
      },
      {
        number: "04.",
        title: "Post-Suspension Ready",
        description:
          "Essential after brake, control arm, shock absorber, or seasonal tire changes.",
      },
    ],
    cta: "Book 3D Alignment",
  },
  services: {
    eyebrow: "Our Services",
    title: "Complete Care for Every Kilometer",
    subtitle:
      "From Hunter 3D laser alignment and engine overhauls to DPF cleaning, OBD diagnostics, and emergency car towing.",
    viewContactLink: "Book a Service",
    items: [
      {
        id: "alignment",
        title: "3D Laser Tire Alignment",
        shortDescription:
          "Hunter Engineering Company 3D laser wheel alignment with 99.99% precision guaranteed.",
        tag: "Flagship · 99.99%",
        featured: true,
      },
      {
        id: "engine",
        title: "Engine Overhauls & Major Mechanical",
        shortDescription:
          "Complete engine rebuilds, head gaskets, drivetrain repairs, and heavy mechanical restoration.",
      },
      {
        id: "brakes-suspension",
        title: "Brakes & Suspension",
        shortDescription:
          "Brake pads, rotors, calipers, shock absorbers, control arms, and steering components.",
      },
      {
        id: "timing-oil",
        title: "Timing Belts & Oil Changes",
        shortDescription:
          "Scheduled maintenance, timing belt and chain kits, water pumps, oil, and filter services.",
      },
      {
        id: "dpf",
        title: "DPF Cleaning",
        shortDescription:
          "Professional diesel particulate filter cleaning to restore engine power and lower emissions.",
      },
      {
        id: "obd",
        title: "Computerized OBD Diagnostics",
        shortDescription:
          "Advanced fault-code scanning, live sensor data analysis, and accurate troubleshooting.",
      },
      {
        id: "electrical",
        title: "Light Electrical Work & Diagnostics",
        shortDescription:
          "Battery, alternator, starter, sensor wiring, and automotive electrical fault repair.",
      },
      {
        id: "towing",
        title: "Car Towing",
        shortDescription:
          "Fast, dependable roadside recovery and safe transport directly to our Gostivar workshop.",
        tag: "Emergency Roadside",
        featured: true,
      },
    ],
  },
  towing: {
    badge: "Roadside & Emergency Help",
    title: "Stranded? Our Car Towing Is Ready.",
    description:
      "Quick, safe vehicle recovery in and around Gostivar for passenger cars, SUVs, vans, and light pickups — transported directly to Autobox Garage.",
    primaryCta: "Call for Towing",
    secondaryCta: "WhatsApp Us",
    cardTitle: "How Our Towing Works",
    steps: [
      {
        number: "01.",
        title: "Call or Send Your Location",
        description:
          "Reach us by phone or WhatsApp with your vehicle type and where you are stopped.",
      },
      {
        number: "02.",
        title: "Fast Dispatch in Gostivar",
        description:
          "Our tow vehicle heads straight to you with the right equipment for safe loading.",
      },
      {
        number: "03.",
        title: "Direct to Autobox Garage",
        description:
          "We transport your car directly to our Nikolla Parapunov bay for immediate inspection.",
      },
    ],
  },
  directions: {
    eyebrow: "Visit Our Workshop",
    title: "Directions & Workshop Hours",
    subtitle:
      "Easy access on Nikolla Parapunov in Gostivar, North Macedonia. Copy our address or open turn-by-turn navigation in Google Maps.",
    addressLabel: "Workshop Address",
    hoursLabel: "Working Hours",
    weekdaysLabel: "Monday – Friday",
    saturdayLabel: "Saturday",
    sundayLabel: "Sunday",
    closedLabel: "Closed",
    vehiclesLabel: "Vehicles We Service",
    vehicleChips: ["Passenger Cars", "SUVs", "Vans", "Light Pickup Trucks"],
    vehiclesExcludedTitle: "Please Note",
    vehiclesExcluded: "We do not service semi-trucks or heavy commercial rigs.",
    copyAddress: "Copy Address",
    addressCopied: "Address Copied!",
    getDirections: "Get Directions in Google Maps",
  },
  contact: {
    eyebrow: "Get in Touch",
    title: "Book a Service or Ask a Question.",
    subtitle:
      "Call our workshop directly, message us on WhatsApp, or send your vehicle details below and we will get right back to you.",
    phoneLabel: "Call Us",
    whatsappLabel: "WhatsApp",
    facebookLabel: "Facebook Page",
    formTitle: "Send a Quick Request",
    formSubtitle:
      "Share your vehicle details and needed service — no account or payment required.",
    nameLabel: "Your Name",
    namePlaceholder: "Your name",
    phoneFieldLabel: "Phone Number",
    phonePlaceholder: "+389 7X XXX XXX",
    serviceLabel: "Service Needed",
    servicePlaceholder: "Select a service",
    messageLabel: "Vehicle & Issue Details",
    messagePlaceholder: "Vehicle make, model, year, and what it is doing...",
    submitButton: "Send Request",
    formFootnote: "For urgent roadside towing, please call us directly.",
    successMessage:
      "Thank you! Your request has been prepared. For urgent help or towing, please call us directly.",
  },
  footer: {
    topPrompt: "Need a mechanic or 3D alignment in Gostivar?",
    description:
      "Precision auto repair, Hunter Engineering 3D laser tire alignment, and dependable car towing on Nikolla Parapunov, Gostivar.",
    servicesTitle: "Services",
    quickLinks: "Workshop",
    hoursTitle: "Hours",
    towingNote: "Car towing available for Gostivar & area",
    rightsReserved: "All rights reserved.",
  },
  mobileBar: {
    callNow: "Call Now",
    directions: "Directions",
  },
};
