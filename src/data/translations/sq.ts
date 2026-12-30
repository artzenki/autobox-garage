import type { TranslationDictionary } from "./types";

export const sq: TranslationDictionary = {
  locale: "sq",
  label: "SQ",
  nativeName: "Shqip",
  meta: {
    title: "Autobox Garage | Auto Servis & Kalibrim 3D me Laser në Gostivar",
    description:
      "Autobox Garage në Gostivar, Maqedonia e Veriut. Kalibrim 3D me laser Hunter Engineering (99.99% saktësi), riparime motori, frena, pastrim DPF, diagnostikë OBD dhe karrotrec.",
  },
  nav: {
    services: "Shërbimet",
    alignment: "Kalibrim 3D",
    towing: "Karrotrec",
    directions: "Lokacioni",
    contact: "Kontakti",
    callCaption: "Telefono servisin",
    callNow: "Telefono Tani",
  },
  hero: {
    badge: "Auto Servis · Gostivar, Maqedonia e Veriut",
    headline: "Auto Servis Preciz & Kalibrim 3D me Laser.",
    subheadline:
      "Kujdes i plotë mekanik, diagnostikë kompjuterike dhe kalibrim 3D me laser Hunter Engineering për vetura, SUV, furgona dhe kamionçina të lehta.",
    primaryCta: "Telefono Autobox Garage",
    secondaryCta: "Merr Drejtimin",
    slides: [
      {
        id: "alignment",
        label: "Kalibrim 3D me Laser",
        alt: "Kalibrim 3D me laser Hunter Engineering në Autobox Garage",
        topBadge: "Hunter Engineering · 99.99% Saktësi",
        bottomBadge: "Kalibrim 4 Rrota me Laser",
        href: "#alignment",
      },
      {
        id: "mechanic",
        label: "Punë Mekanike",
        alt: "Riparime mekanike profesionale dhe diagnostikë motori",
        topBadge: "Diagnostikë OBD · Motor & Frena",
        bottomBadge: "Pastrim DPF & Servis i Plotë",
        href: "#services",
      },
      {
        id: "towing",
        label: "Karrotrec",
        alt: "Karrotrec i Autobox Garage me një veturë të ngarkuar",
        topBadge: "Ndihmë Rrugore 24/7",
        bottomBadge: "Karrotrec · Gostivar & Rrethinë",
        href: "#towing",
      },
    ],
    kpis: [
      { value: "99.99%", label: "Saktësi 3D me laser Hunter" },
      { value: "8 Shërbime", label: "Mekanikë, OBD & karrotrec" },
      { value: "Mjete të Lehta", label: "Vetura, SUV, furgona & pikapë" },
      { value: "Gostivar", label: "Nikolla Parapunov" },
    ],
    towingQuickTitle: "Keni nevojë për karrotrec?",
    towingQuickSubtitle: "Tërheqje e shpejtë direkt në servis",
  },
  alignment: {
    eyebrow: "Specialiteti Kryesor",
    title: "Kalibrim 3D me Laser nga Hunter Engineering.",
    partnerBadge: "Teknologji nga Hunter Engineering Company",
    precisionStat: "99.99%",
    precisionLabel: "Saktësi e garantuar me laser",
    description:
      "Mbroni gomat tuaja, ulni konsumin e karburantit dhe riktheni stabilitetin e timonit me sistemin tonë 3D me laser nga Hunter Engineering Company.",
    highlights: [
      {
        number: "01.",
        title: "99.99% Saktësi me Laser",
        description:
          "Sensorët 3D me definicion të lartë matin gjeometrinë e rrotave sipas standardeve të fabrikës.",
      },
      {
        number: "02.",
        title: "Konsumim i Barabartë i Gomave",
        description:
          "Parandalon dëmtimin e parakohshëm të gomave dhe zgjat jetëgjatësinë e tyre.",
      },
      {
        number: "03.",
        title: "Kalibrim i Plotë i 4 Rrotave",
        description:
          "Rregullim i saktë i camber, caster dhe toe për drejtim të sigurt dhe të qëndrueshëm.",
      },
      {
        number: "04.",
        title: "Ideale Pas Servisimit të Trapit",
        description:
          "E domosdoshme pas ndërrimit të frenave, amortizatorëve, krahëve apo gomave sezonale.",
      },
    ],
    cta: "Rezervo Kalibrim 3D",
  },
  services: {
    eyebrow: "Shërbimet Tona",
    title: "Kujdes i Plotë për Çdo Kilometër",
    subtitle:
      "Nga kalibrimi 3D me laser Hunter dhe riparimet e motorit deri te pastrimi DPF, diagnostika OBD dhe karrotreci urgjent.",
    viewContactLink: "Rezervo Servis",
    items: [
      {
        id: "alignment",
        title: "Kalibrim 3D me Laser",
        shortDescription:
          "Kalibrim preciz 3D me teknologji Hunter Engineering Company me 99.99% saktësi të garantuar.",
        tag: "Kryesor · 99.99%",
        featured: true,
      },
      {
        id: "engine",
        title: "Riparime Motori & Mekanikë e Rëndë",
        shortDescription:
          "Riparime të plota të motorit, guarnicione, transmision dhe intervenime kryesore mekanike.",
      },
      {
        id: "brakes-suspension",
        title: "Frena & Amortizatorë (Trap)",
        shortDescription:
          "Ndërrim i diskave, pllakave të frenave, amortizatorëve, krahëve dhe pjesëve të drejtimit.",
      },
      {
        id: "timing-oil",
        title: "Rripa Motori & Ndërrim Vaji",
        shortDescription:
          "Servisim i rregullt, set i rripit ose zinxhirit, pompë uji, vaj motori dhe filtra.",
      },
      {
        id: "dpf",
        title: "Pastrim i Filtrit DPF",
        shortDescription:
          "Pastrim profesional i filtrit DPF për të rikthyer fuqinë e motorit dhe për të ulur emetimet.",
      },
      {
        id: "obd",
        title: "Diagnostikë Kompjuterike OBD",
        shortDescription:
          "Skanim i avancuar i defekteve, analiza e sensorëve në kohë reale dhe identifikim i saktë.",
      },
      {
        id: "electrical",
        title: "Punë të Lehta Elektrike & Diagnostikë",
        shortDescription:
          "Bateri, alternator, anlaser, instalime të sensorëve dhe diagnostikim i defekteve elektrike.",
      },
      {
        id: "towing",
        title: "Shërbim Karrotrec",
        shortDescription:
          "Tërheqje e shpejtë dhe e sigurt e automjetit direkt në servisin tonë në Gostivar.",
        tag: "Ndihmë Urgjente",
        featured: true,
      },
    ],
  },
  towing: {
    badge: "Ndihmë Rrugore & Urgjente",
    title: "Ju mbeti makina në rrugë? Karrotreci është gati.",
    description:
      "Tërheqje e shpejtë dhe e sigurt në Gostivar dhe rrethinë për vetura, SUV, furgona dhe kamionçina të lehta — transport direkt në Autobox Garage.",
    primaryCta: "Telefono për Karrotrec",
    secondaryCta: "Shkruaj në WhatsApp",
    cardTitle: "Si Funksionon Karrotreci",
    steps: [
      {
        number: "01.",
        title: "Telefono ose Dërgo Lokacionin",
        description:
          "Na kontaktoni me telefon ose WhatsApp me llojin e automjetit dhe vendin ku ndodheni.",
      },
      {
        number: "02.",
        title: "Nisje e Shpejtë në Gostivar",
        description:
          "Karrotreci ynë niset menjëherë drejt jush me pajisjet e duhura për ngarkim të sigurt.",
      },
      {
        number: "03.",
        title: "Direkt në Autobox Garage",
        description:
          "E transportojmë automjetin direkt në servisin tonë në Nikolla Parapunov për kontroll të menjëhershëm.",
      },
    ],
  },
  directions: {
    eyebrow: "Vizitoni Servisin Tonë",
    title: "Lokacioni & Orari i Punës",
    subtitle:
      "Qasje e lehtë në rrugën Nikolla Parapunov në Gostivar, Maqedonia e Veriut. Kopjoni adresën ose hapni navigimin në Google Maps.",
    addressLabel: "Adresa e Servisit",
    hoursLabel: "Orari i Punës",
    weekdaysLabel: "E Hënë – E Premte",
    saturdayLabel: "E Shtunë",
    sundayLabel: "E Diel",
    closedLabel: "Mbyllur",
    vehiclesLabel: "Automjetet që Servisojmë",
    vehicleChips: ["Vetura", "SUV", "Furgona", "Kamionçina të Lehta"],
    vehiclesExcludedTitle: "Ju Lutemi Kini Parasysh",
    vehiclesExcluded:
      "Nuk servisojmë kamionë të rëndë (TIR) apo mjete të rënda komerciale.",
    copyAddress: "Kopjo Adresën",
    addressCopied: "Adresa u kopjua!",
    getDirections: "Hap Drejtimin në Google Maps",
  },
  contact: {
    eyebrow: "Na Kontaktoni",
    title: "Rezervoni Servis ose Bëni një Pyetje.",
    subtitle:
      "Na telefononi direkt, na shkruani në WhatsApp, ose dërgoni detajet e automjetit më poshtë dhe do t'ju përgjigjemi shpejt.",
    phoneLabel: "Na Telefononi",
    whatsappLabel: "WhatsApp",
    facebookLabel: "Faqja në Facebook",
    formTitle: "Dërgo Kërkesë të Shpejtë",
    formSubtitle:
      "Ndani detajet e automjetit dhe shërbimin që ju nevojitet — pa pagesë paraprake.",
    nameLabel: "Emri Juaj",
    namePlaceholder: "Emri juaj",
    phoneFieldLabel: "Numri i Telefonit",
    phonePlaceholder: "+389 7X XXX XXX",
    serviceLabel: "Shërbimi i Nevojshëm",
    servicePlaceholder: "Zgjidhni shërbimin",
    messageLabel: "Detajet e Automjetit & Problemit",
    messagePlaceholder: "Marka, modeli, viti dhe çfarë problemi ka automjeti...",
    submitButton: "Dërgo Kërkesën",
    formFootnote: "Për karrotrec urgjent, ju lutemi na telefononi direkt.",
    successMessage:
      "Faleminderit! Kërkesa juaj u përgatit. Për raste urgjente ose karrotrec, ju lutemi na telefononi direkt.",
  },
  footer: {
    topPrompt: "Keni nevojë për mekanik ose kalibrim 3D në Gostivar?",
    description:
      "Auto servis preciz, kalibrim 3D me laser Hunter Engineering dhe shërbim karrotrec në Nikolla Parapunov, Gostivar.",
    servicesTitle: "Shërbimet",
    quickLinks: "Servisi",
    hoursTitle: "Orari",
    towingNote: "Karrotrec i gatshëm për Gostivar dhe rrethinë",
    rightsReserved: "Të gjitha të drejtat e rezervuara.",
  },
  mobileBar: {
    callNow: "Telefono",
    directions: "Drejtimi",
  },
};
