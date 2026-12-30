import type { TranslationDictionary } from "./types";

export const tr: TranslationDictionary = {
  locale: "tr",
  label: "TR",
  nativeName: "Türkçe",
  meta: {
    title: "Autobox Garage | Gostivar Oto Tamir & 3D Lazer Rot Ayarı",
    description:
      "Kuzey Makedonya, Gostivar'da Autobox Garage. Hunter Engineering 3D lazer rot ayarı (%99.99 hassasiyet), motor revizyonu, fren, DPF temizliği, OBD arıza tespiti ve oto çekici.",
  },
  nav: {
    services: "Hizmetler",
    alignment: "3D Rot Ayarı",
    towing: "Oto Çekici",
    directions: "Yol Tarifi",
    contact: "İletişim",
    callCaption: "Servisi arayın",
    callNow: "Hemen Ara",
  },
  hero: {
    badge: "Oto Tamir · Gostivar, Kuzey Makedonya",
    headline: "Hassas Oto Tamir & 3D Rot Ayarı.",
    subheadline:
      "Binek araçlar, SUV'lar, panelvanlar ve hafif pikaplar için tam kapsamlı mekanik bakım, bilgisayarlı arıza tespiti ve Hunter Engineering 3D lazer rot ayarı.",
    primaryCta: "Autobox Garage'ı Ara",
    secondaryCta: "Yol Tarifi Al",
    slides: [
      {
        id: "alignment",
        label: "3D Lazer Rot Ayarı",
        alt: "Autobox Garage Hunter Engineering 3D lazer rot ayarı",
        topBadge: "Hunter Engineering · %99.99 Hassasiyet",
        bottomBadge: "4 Tekerlek Lazer Kalibrasyon",
        href: "#alignment",
      },
      {
        id: "mechanic",
        label: "Mekanik Bakım",
        alt: "Profesyonel oto mekanik onarım ve motor bakımı",
        topBadge: "OBD Arıza Tespiti · Motor & Fren",
        bottomBadge: "DPF Temizliği & Tam Bakım",
        href: "#services",
      },
      {
        id: "towing",
        label: "Oto Çekici",
        alt: "Autobox Garage tek araç taşıyan oto çekici",
        topBadge: "7/24 Yol Yardım Desteği",
        bottomBadge: "Oto Çekici · Gostivar & Çevresi",
        href: "#towing",
      },
    ],
    kpis: [
      { value: "%99.99", label: "Hunter 3D lazer hassasiyeti" },
      { value: "8 Hizmet", label: "Mekanik, OBD & çekici" },
      { value: "Hafif Filo", label: "Binek, SUV, van & pikap" },
      { value: "Gostivar", label: "Nikolla Parapunov" },
    ],
    towingQuickTitle: "Oto çekiciye mi ihtiyacınız var?",
    towingQuickSubtitle: "Servisimize hızlı yol yardım ve taşıma",
  },
  alignment: {
    eyebrow: "Öne Çıkan Uzmanlık",
    title: "Hunter Engineering 3D Lazer Rot Ayarı.",
    partnerBadge: "Hunter Engineering Company Teknolojisi",
    precisionStat: "%99.99",
    precisionLabel: "Garantili lazer hassasiyeti",
    description:
      "Hunter Engineering Company 3D lazer rot ayarı sistemimizle lastik ömrünü uzatın, yakıt verimliliğini artırın ve fabrika standardında sürüş dengesi kazanın.",
    highlights: [
      {
        number: "01.",
        title: "%99.99 Lazer Hassasiyeti",
        description:
          "Yüksek çözünürlüklü 3D hedefler tekerlek geometrisini fabrika toleranslarına göre ölçer.",
      },
      {
        number: "02.",
        title: "Dengeli Lastik Aşınması",
        description:
          "İç ve dış lastik sırtındaki erken aşınmayı önleyerek lastik ömrünü uzatır.",
      },
      {
        number: "03.",
        title: "Tam 4 Tekerlek Kalibrasyonu",
        description:
          "Düz ve dengeli sürüş için hassas kamber, kaster ve toe ayarları.",
      },
      {
        number: "04.",
        title: "Süspansiyon Sonrası İdeal",
        description:
          "Fren, salıncak, amortisör veya mevsimlik lastik değişimi sonrası vazgeçilmez kontrol.",
      },
    ],
    cta: "3D Rot Ayarı Randevusu",
  },
  services: {
    eyebrow: "Hizmetlerimiz",
    title: "Her Kilometre İçin Eksiksiz Bakım",
    subtitle:
      "Hunter 3D lazer rot ayarı ve motor revizyonundan DPF temizliği, OBD arıza tespiti ve acil oto çekiciye kadar.",
    viewContactLink: "Randevu Al",
    items: [
      {
        id: "alignment",
        title: "3D Lazer Rot Ayarı",
        shortDescription:
          "%99.99 hassasiyet garantili Hunter Engineering Company 3D lazer rot ayarı.",
        tag: "Öne Çıkan · %99.99",
        featured: true,
      },
      {
        id: "engine",
        title: "Motor Revizyonu & Ağır Mekanik",
        shortDescription:
          "Komple motor yenileme, silindir kapak contası, aktarma organları ve büyük mekanik onarımlar.",
      },
      {
        id: "brakes-suspension",
        title: "Fren & Süspansiyon",
        shortDescription:
          "Fren balatası, disk, kaliper, amortisör, salıncak ve ön takım bakımı.",
      },
      {
        id: "timing-oil",
        title: "Triger Kayışı & Yağ Değişimi",
        shortDescription:
          "Periyodik bakım, triger kayışı/zincir seti, devirdaim, motor yağı ve filtre değişimleri.",
      },
      {
        id: "dpf",
        title: "DPF Temizliği",
        shortDescription:
          "Motor performansını geri kazandıran ve emisyonları düşüren profesyonel dizel partikül filtresi temizliği.",
      },
      {
        id: "obd",
        title: "Bilgisayarlı OBD Arıza Tespiti",
        shortDescription:
          "Gelişmiş hata kodu taraması, canlı sensör verisi analizi ve kesin arıza teşhisi.",
      },
      {
        id: "electrical",
        title: "Hafif Oto Elektrik & Arıza Tespiti",
        shortDescription:
          "Akü, alternatör, marş motoru, sensör kablolaması ve elektrik arıza onarımı.",
      },
      {
        id: "towing",
        title: "Oto Çekici",
        shortDescription:
          "Hızlı ve güvenli yol yardımı ile aracınızın doğrudan Gostivar servisimize taşınması.",
        tag: "Acil Yol Yardım",
        featured: true,
      },
    ],
  },
  towing: {
    badge: "Yol Yardım & Acil Destek",
    title: "Yolda mı Kaldınız? Çekicimiz Hazır.",
    description:
      "Gostivar ve çevresinde binek araçlar, SUV'lar, vanlar ve hafif pikaplar için hızlı, güvenli kurtarma — doğrudan Autobox Garage'a teslim.",
    primaryCta: "Çekici Çağır",
    secondaryCta: "WhatsApp'tan Yaz",
    cardTitle: "Çekici Hizmetimiz Nasıl Çalışır?",
    steps: [
      {
        number: "01.",
        title: "Arayın veya Konum Gönderin",
        description:
          "Araç tipinizi ve bulunduğunuz konumu telefon veya WhatsApp üzerinden paylaşın.",
      },
      {
        number: "02.",
        title: "Gostivar'da Hızlı Yönlendirme",
        description:
          "Çekicimiz güvenli yükleme ekipmanıyla doğrudan yanınıza yola çıkar.",
      },
      {
        number: "03.",
        title: "Doğrudan Autobox Garage'a",
        description:
          "Aracınızı hızlı kontrol için doğrudan Nikolla Parapunov servisimize ulaştırıyoruz.",
      },
    ],
  },
  directions: {
    eyebrow: "Servisimizi Ziyaret Edin",
    title: "Adres & Çalışma Saatleri",
    subtitle:
      "Kuzey Makedonya, Gostivar'da Nikolla Parapunov üzerinde kolay ulaşım. Adresi kopyalayın veya Google Haritalar'da yol tarifi alın.",
    addressLabel: "Servis Adresi",
    hoursLabel: "Çalışma Saatleri",
    weekdaysLabel: "Pazartesi – Cuma",
    saturdayLabel: "Cumartesi",
    sundayLabel: "Pazar",
    closedLabel: "Kapalı",
    vehiclesLabel: "Hizmet Verilen Araçlar",
    vehicleChips: ["Binek Araçlar", "SUV", "Van", "Hafif Pikaplar"],
    vehiclesExcludedTitle: "Önemli Not",
    vehiclesExcluded: "Tır veya ağır ticari araçlara hizmet verilmemektedir.",
    copyAddress: "Adresi Kopyala",
    addressCopied: "Adres Kopyalandı!",
    getDirections: "Google Haritalar'da Yol Tarifi Al",
  },
  contact: {
    eyebrow: "İletişime Geçin",
    title: "Servis Randevusu Alın veya Soru Sorun.",
    subtitle:
      "Servisimizi doğrudan arayın, WhatsApp'tan ulaşın ya da aşağıdaki formu doldurun — size hemen dönüş yapalım.",
    phoneLabel: "Bizi Arayın",
    whatsappLabel: "WhatsApp",
    facebookLabel: "Facebook Sayfası",
    formTitle: "Hızlı Talep Gönderin",
    formSubtitle:
      "Araç bilgilerinizi ve ihtiyacınız olan hizmeti paylaşın — ön ödeme gerekmez.",
    nameLabel: "Adınız Soyadınız",
    namePlaceholder: "Adınız soyadınız",
    phoneFieldLabel: "Telefon Numarası",
    phonePlaceholder: "+389 7X XXX XXX",
    serviceLabel: "Gerekli Hizmet",
    servicePlaceholder: "Bir hizmet seçin",
    messageLabel: "Araç ve Arıza Detayları",
    messagePlaceholder: "Araç marka, model, yıl ve yaşanan sorun...",
    submitButton: "Talep Gönder",
    formFootnote: "Acil çekici desteği için lütfen bizi doğrudan arayın.",
    successMessage:
      "Teşekkürler! Talebiniz hazırlandı. Acil destek veya çekici için lütfen bizi doğrudan arayın.",
  },
  footer: {
    topPrompt: "Gostivar'da oto tamir veya 3D rot ayarı mı arıyorsunuz?",
    description:
      "Nikolla Parapunov, Gostivar'da hassas oto tamir, Hunter Engineering 3D lazer rot ayarı ve güvenilir oto çekici.",
    servicesTitle: "Hizmetler",
    quickLinks: "Servis",
    hoursTitle: "Çalışma Saatleri",
    towingNote: "Gostivar ve çevresi için oto çekici hizmeti",
    rightsReserved: "Tüm hakları saklıdır.",
  },
  mobileBar: {
    callNow: "Hemen Ara",
    directions: "Yol Tarifi",
  },
};
