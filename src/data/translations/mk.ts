import type { TranslationDictionary } from "./types";

export const mk: TranslationDictionary = {
  locale: "mk",
  label: "MK",
  nativeName: "Македонски",
  meta: {
    title: "Autobox Garage | Авто Сервис и 3D Ласерска Реглажа во Гостивар",
    description:
      "Autobox Garage во Гостивар, Северна Македонија. Hunter Engineering 3D ласерска реглажа (99.99% прецизност), ремонт на мотори, сопирачки, DPF чистење, OBD дијагностика и шлеп служба.",
  },
  nav: {
    services: "Услуги",
    alignment: "3D Реглажа",
    towing: "Шлеп Служба",
    directions: "Локација",
    contact: "Контакт",
    callCaption: "Јавете се во сервисот",
    callNow: "Јави се",
  },
  hero: {
    badge: "Авто Сервис · Гостивар, Северна Македонија",
    headline: "Прецизен Авто Сервис и 3D Реглажа.",
    subheadline:
      "Комплетни механичарски услуги, компјутерска дијагностика и Hunter Engineering 3D ласерска реглажа за патнички возила, SUV, комбиња и лесни пикапи.",
    primaryCta: "Јавете се во Autobox Garage",
    secondaryCta: "Насоки за возење",
    slides: [
      {
        id: "alignment",
        label: "3D Ласерска Реглажа",
        alt: "Hunter Engineering 3D ласерска реглажа во Autobox Garage",
        topBadge: "Hunter Engineering · 99.99% Прецизност",
        bottomBadge: "Ласерска Калибрација на 4 Тркала",
        href: "#alignment",
      },
      {
        id: "mechanic",
        label: "Механичарски Услуги",
        alt: "Професионални механичарски поправки и дијагностика",
        topBadge: "OBD Дијагностика · Мотор и Сопирачки",
        bottomBadge: "DPF Чистење и Комплетен Сервис",
        href: "#services",
      },
      {
        id: "towing",
        label: "Шлеп Служба",
        alt: "Шлеп возило на Autobox Garage со едно патничко возило",
        topBadge: "24/7 Помош на Пат",
        bottomBadge: "Шлеп Служба · Гостивар и Околина",
        href: "#towing",
      },
    ],
    kpis: [
      { value: "99.99%", label: "Hunter 3D ласерска точност" },
      { value: "8 Услуги", label: "Механика, OBD и шлеп" },
      { value: "Лесни Возила", label: "Автомобили, SUV, комбиња" },
      { value: "Гостивар", label: "Никола Парапунов" },
    ],
    towingQuickTitle: "Ви треба шлеп служба?",
    towingQuickSubtitle: "Брз транспорт директно до сервисот",
  },
  alignment: {
    eyebrow: "Главен Специјалитет",
    title: "3D Ласерска Реглажа со Hunter Engineering.",
    partnerBadge: "Технологија од Hunter Engineering Company",
    precisionStat: "99.99%",
    precisionLabel: "Гарантирана ласерска прецизност",
    description:
      "Заштитете ги вашите гуми, намалете ја потрошувачката на гориво и вратете ја стабилноста на воланот со нашиот Hunter Engineering Company 3D ласерски систем.",
    highlights: [
      {
        number: "01.",
        title: "99.99% Ласерска Прецизност",
        description:
          "3D камери со висока резолуција ја мерат геометријата на тркалата до фабрички стандарди.",
      },
      {
        number: "02.",
        title: "Рамномерно Трошење на Гуми",
        description:
          "Спречува предвремено абење на гумите и го продолжува нивниот работен век.",
      },
      {
        number: "03.",
        title: "Комплетна Калибрација на 4 Тркала",
        description:
          "Точно подесување на camber, caster и toe за стабилно и сигурно возење.",
      },
      {
        number: "04.",
        title: "Идеално по Сервис на Подвозје",
        description:
          "Задолжително по замена на сопирачки, амортизери, вилушки или сезонски гуми.",
      },
    ],
    cta: "Закажи 3D Реглажа",
  },
  services: {
    eyebrow: "Наши Услуги",
    title: "Комплетна Грижа за Секој Километар",
    subtitle:
      "Од Hunter 3D ласерска реглажа и ремонт на мотори до DPF чистење, OBD дијагностика и итна шлеп служба.",
    viewContactLink: "Закажи Сервис",
    items: [
      {
        id: "alignment",
        title: "3D Ласерска Реглажа на Тркала",
        shortDescription:
          "Прецизна 3D ласерска реглажа со Hunter Engineering Company опрема и 99.99% гарантирана точност.",
        tag: "Специјалитет · 99.99%",
        featured: true,
      },
      {
        id: "engine",
        title: "Ремонт на Мотори и Тешка Механика",
        shortDescription:
          "Комплетен ремонт на мотори, дихтунзи, менувачи и сложени механички поправки.",
      },
      {
        id: "brakes-suspension",
        title: "Сопирачки и Подвозје",
        shortDescription:
          "Замена на дискови, плочки, амортизери, вилушки и компоненти на управувачкиот систем.",
      },
      {
        id: "timing-oil",
        title: "Ребрасти Каиши и Замена на Масло",
        shortDescription:
          "Редовен сервис, сет за ребраст каиш или ланец, водена пумпа, моторно масло и филтри.",
      },
      {
        id: "dpf",
        title: "Чистење на DPF Филтер",
        shortDescription:
          "Професионално чистење на DPF филтер за враќање на моќноста и намалување на емисиите.",
      },
      {
        id: "obd",
        title: "Компјутерска OBD Дијагностика",
        shortDescription:
          "Напредно скенирање на грешки, анализа на сензори во живо и прецизно откривање на дефекти.",
      },
      {
        id: "electrical",
        title: "Лесна Авто-Електрика и Дијагностика",
        shortDescription:
          "Акумулатор, алтернатор, анласер, сензорски инсталации и отстранување на електрични дефекти.",
      },
      {
        id: "towing",
        title: "Шлеп Служба",
        shortDescription:
          "Брза и безбедна помош на пат со директен транспорт до нашиот сервис во Гостивар.",
        tag: "Итна Помош",
        featured: true,
      },
    ],
  },
  towing: {
    badge: "Итна Помош на Пат",
    title: "Оставете ја грижата — Шлеп Службата е тука.",
    description:
      "Брз и сигурен транспорт на возила во Гостивар и околината за патнички возила, SUV, комбиња и лесни пикапи — директно до Autobox Garage.",
    primaryCta: "Повикај Шлеп Служба",
    secondaryCta: "Пиши на WhatsApp",
    cardTitle: "Како Функционира Шлеп Службата",
    steps: [
      {
        number: "01.",
        title: "Јавете се или Испратете Локација",
        description:
          "Контактирајте нè телефонски или на WhatsApp со типот на возилото и вашата локација.",
      },
      {
        number: "02.",
        title: "Брз Излез во Гостивар",
        description:
          "Нашето шлеп возило веднаш тргнува кон вас со потребната опрема за безбеден утовар.",
      },
      {
        number: "03.",
        title: "Директно до Autobox Garage",
        description:
          "Го носиме вашето возило директно во нашиот сервис на Никола Парапунов за брза проверка.",
      },
    ],
  },
  directions: {
    eyebrow: "Посетете нè",
    title: "Локација и Работно Време",
    subtitle:
      "Лесен пристап на ул. Никола Парапунов во Гостивар, Северна Македонија. Копирајте ја адресата или отворете навигација во Google Maps.",
    addressLabel: "Адреса на Сервисот",
    hoursLabel: "Работно Време",
    weekdaysLabel: "Понеделник – Петок",
    saturdayLabel: "Сабота",
    sundayLabel: "Недела",
    closedLabel: "Затворено",
    vehiclesLabel: "Возила кои ги сервисираме",
    vehicleChips: ["Патнички Возила", "SUV", "Комбиња", "Лесни Пикапи"],
    vehiclesExcludedTitle: "Напомена",
    vehiclesExcluded: "Не сервисираме шлепери и тешки товарни возила.",
    copyAddress: "Копирај Адреса",
    addressCopied: "Адресата е копирана!",
    getDirections: "Отвори Насоки во Google Maps",
  },
  contact: {
    eyebrow: "Контактирајте нè",
    title: "Закажете Сервис или Поставете Прашање.",
    subtitle:
      "Јавете се директно во сервисот, пишете ни на WhatsApp, или оставете детали за вашето возило подолу.",
    phoneLabel: "Телефон",
    whatsappLabel: "WhatsApp",
    facebookLabel: "Facebook Страница",
    formTitle: "Испратете Брзо Барање",
    formSubtitle:
      "Споделете ги деталите за возилото и потребната услуга — без обврска.",
    nameLabel: "Вашето Име",
    namePlaceholder: "Вашето име",
    phoneFieldLabel: "Телефонски Број",
    phonePlaceholder: "+389 7X XXX XXX",
    serviceLabel: "Потребна Услуга",
    servicePlaceholder: "Изберете услуга",
    messageLabel: "Детали за Возилото и Проблемот",
    messagePlaceholder: "Марка, модел, година и каков проблем има возилото...",
    submitButton: "Испрати Барање",
    formFootnote: "За итна шлеп служба, ве молиме јавете се директно.",
    successMessage:
      "Ви благодариме! Вашето барање е подготвено. За итни случаи или шлеп служба, ве молиме јавете се директно.",
  },
  footer: {
    topPrompt: "Ви треба механичар или 3D реглажа во Гостивар?",
    description:
      "Прецизен авто сервис, Hunter Engineering 3D ласерска реглажа и сигурна шлеп служба на ул. Никола Парапунов, Гостивар.",
    servicesTitle: "Услуги",
    quickLinks: "Сервис",
    hoursTitle: "Работно Време",
    towingNote: "Шлеп служба достапна за Гостивар и околината",
    rightsReserved: "Сите права се задржани.",
  },
  mobileBar: {
    callNow: "Јави се",
    directions: "Насоки",
  },
};
