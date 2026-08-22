import type { LandingContent, Metric, ProcessStep } from "@/types/landing";
import type { Locale } from "@/lib/i18n";

export const METRICS: Metric[] = [
  { value: "3", label: "web platforms launched" },
  { value: "2", label: "mobile products shipped" },
  { value: "24/7", label: "operational mindset" },
];

export const LANDING_CONTENT: Record<Locale, LandingContent> = {
  en: {
    navItems: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
    hero: {
      eyebrow: "Aurum Dev Group",
      title: "Building Future-Ready Digital Products",
      description:
        "We build web platforms, admin panels, CRM systems, Telegram bots, and mobile apps that help businesses automate work and scale with confidence.",
      primaryCta: "Contact Us",
      secondaryCta: "View Projects",
      imageAlt:
        "Aurum Dev Group digital product dashboard and mobile app interfaces",
    },
    heroStats: [
      { value: "6", label: "core service lines" },
      { value: "3", label: "completed projects" },
      { value: "AI", label: "automation mindset" },
    ],
    sections: {
      about: {
        eyebrow: "About us",
        title: "Modern business automation systems for teams that move fast.",
        description:
          "Aurum Dev Group builds modern business automation systems that connect customer channels, internal operations, dashboards, mobile workflows, and management tools into one dependable digital ecosystem.",
      },
      services: {
        eyebrow: "Services",
        title: "Software services designed for business automation.",
      },
      projects: {
        eyebrow: "Completed projects",
        title: "Digital products built, launched, and working in the real world.",
        description:
          "Explore three production projects across delivery automation, food ordering, and international logistics. Hover over a project to open its mobile apps.",
      },
      contact: {
        eyebrow: "Contact",
        title: "Start building with Aurum Dev Group.",
        description:
          "Tell us what business process you want to automate and what kind of product you need to launch.",
      },
    },
    services: [
      {
        title: "Website development",
        description:
          "High-performance company websites and platforms with responsive UI, SEO foundations, and polished interaction design.",
      },
      {
        title: "Admin panels",
        description:
          "Secure management interfaces for content, operations, analytics, orders, users, and business workflows.",
      },
      {
        title: "CRM systems",
        description:
          "Custom customer management systems that organize leads, communication, sales activity, and team processes.",
      },
      {
        title: "Telegram bot automation",
        description:
          "Automated bot flows for requests, notifications, ordering, internal operations, and customer support.",
      },
      {
        title: "Mobile apps",
        description:
          "iOS and Android product experiences for customers, couriers, teams, and business operations.",
      },
      {
        title: "Delivery and logistics systems",
        description:
          "Digital systems for delivery tracking, order dispatch, logistics visibility, and operational control.",
      },
    ],
    header: {
      homeAria: "Home",
      navAria: "Primary",
      callCta: "Call",
      contactCta: "Contact Us",
      languageAria: "Select language",
      languageNames: {
        en: "English",
        ru: "Russian",
        uz: "Uzbek",
      },
    },
    footer: {
      description:
        "Future-ready web platforms, admin panels, CRM systems, Telegram bots, mobile apps, and automation systems.",
      navigateHeading: "Navigate",
      contactHeading: "Contact",
      rights: "All rights reserved.",
    },
    contactLabels: {
      phone: "Phone",
      email: "Email",
      address: "Address",
    },
    contactModal: {
      eyebrow: "Contact",
      title: "Tell us about your company",
      close: "Close",
      closeAria: "Close contact modal",
      companyNameLabel: "Company name",
      companyNamePlaceholder: "Your company",
      phoneLabel: "Phone number",
      phonePlaceholder: "+998...",
      submit: "Send request",
      submitting: "Sending...",
      validation: {
        companyNameRequired: "Company name is required.",
        phoneRequired: "Phone is required.",
        phoneTooShort: "Phone should be at least 7 characters.",
      },
      feedback: {
        success: "Request sent. We will contact you soon.",
        error: "Unable to send your request.",
        networkError: "Network error. Please try again.",
      },
    },
    projectLabels: {
      completed: "Completed",
      deliveryAutomation: "Delivery automation",
      foodOrdering: "Food ordering ecosystem",
      internationalLogistics: "International logistics",
      bluviaDescription:
        "An end-to-end delivery operations system for orders, couriers, optimized routes, live maps, rented inventory, finance, and analytics.",
      enjoyLavashDescription:
        "A connected restaurant ordering ecosystem with an online menu, customer mobile apps, delivery ordering, and an operations dashboard.",
      icglDescription:
        "A multilingual freight platform for cross-border road logistics, shipment tracking, customs coordination, and operations between Central Asia and Europe.",
      website: "Visit website",
      operationsPanel: "Operations panel",
      mobileApps: "Mobile apps",
      appStore: "App Store",
      googlePlay: "Google Play",
    },
  },
  ru: {
    navItems: [
      { label: "О нас", href: "#about" },
      { label: "Услуги", href: "#services" },
      { label: "Проекты", href: "#projects" },
      { label: "Контакты", href: "#contact" },
    ],
    hero: {
      eyebrow: "Aurum Dev Group",
      title: "Создаем цифровые продукты, готовые к будущему",
      description:
        "Мы разрабатываем веб-платформы, админ-панели, CRM-системы, Telegram-боты и мобильные приложения, которые помогают бизнесу автоматизировать процессы и уверенно расти.",
      primaryCta: "Связаться",
      secondaryCta: "Смотреть проекты",
      imageAlt:
        "Интерфейсы цифровых продуктов, дашбордов и мобильных приложений Aurum Dev Group",
    },
    heroStats: [
      { value: "6", label: "направлений услуг" },
      { value: "3", label: "завершенных проекта" },
      { value: "AI", label: "автоматизация с ИИ" },
    ],
    sections: {
      about: {
        eyebrow: "О нас",
        title:
          "Современные системы автоматизации для команд, которые двигаются быстро.",
        description:
          "Aurum Dev Group создает современные системы автоматизации бизнеса, объединяющие клиентские каналы, внутренние процессы, дашборды, мобильные сценарии и управленческие инструменты в одну надежную цифровую экосистему.",
      },
      services: {
        eyebrow: "Услуги",
        title: "Программные решения для автоматизации бизнеса.",
      },
      projects: {
        eyebrow: "Готовые проекты",
        title: "Цифровые продукты, которые созданы, запущены и работают.",
        description:
          "Три реальных проекта в автоматизации доставки, заказе еды и международной логистике. Наведите на карточку проекта, чтобы открыть мобильные приложения.",
      },
      contact: {
        eyebrow: "Контакты",
        title: "Начните разработку с Aurum Dev Group.",
        description:
          "Расскажите, какой бизнес-процесс вы хотите автоматизировать и какой продукт нужно запустить.",
      },
    },
    services: [
      {
        title: "Разработка сайтов",
        description:
          "Быстрые корпоративные сайты и платформы с адаптивным интерфейсом, SEO-основой и продуманными интеракциями.",
      },
      {
        title: "Админ-панели",
        description:
          "Защищенные панели управления для контента, операций, аналитики, заказов, пользователей и бизнес-процессов.",
      },
      {
        title: "CRM-системы",
        description:
          "Индивидуальные CRM, которые систематизируют лиды, коммуникации, продажи и работу команды.",
      },
      {
        title: "Автоматизация Telegram-ботов",
        description:
          "Автоматизированные сценарии для заявок, уведомлений, заказов, внутренних операций и поддержки клиентов.",
      },
      {
        title: "Мобильные приложения",
        description:
          "iOS- и Android-приложения для клиентов, курьеров, команд и операционных процессов бизнеса.",
      },
      {
        title: "Системы доставки и логистики",
        description:
          "Цифровые системы для отслеживания доставки, распределения заказов, прозрачной логистики и операционного контроля.",
      },
    ],
    header: {
      homeAria: "Главная",
      navAria: "Основная навигация",
      callCta: "Звонок",
      contactCta: "Связаться",
      languageAria: "Выбрать язык",
      languageNames: {
        en: "Английский",
        ru: "Русский",
        uz: "Узбекский",
      },
    },
    footer: {
      description:
        "Веб-платформы, админ-панели, CRM-системы, Telegram-боты, мобильные приложения и системы автоматизации, готовые к развитию.",
      navigateHeading: "Навигация",
      contactHeading: "Контакты",
      rights: "Все права защищены.",
    },
    contactLabels: {
      phone: "Телефон",
      email: "Email",
      address: "Адрес",
    },
    contactModal: {
      eyebrow: "Контакты",
      title: "Расскажите о вашей компании",
      close: "Закрыть",
      closeAria: "Закрыть контактную форму",
      companyNameLabel: "Название компании",
      companyNamePlaceholder: "Ваша компания",
      phoneLabel: "Номер телефона",
      phonePlaceholder: "+998...",
      submit: "Отправить заявку",
      submitting: "Отправляем...",
      validation: {
        companyNameRequired: "Укажите название компании.",
        phoneRequired: "Укажите номер телефона.",
        phoneTooShort: "Телефон должен содержать не менее 7 символов.",
      },
      feedback: {
        success: "Заявка отправлена. Мы скоро свяжемся с вами.",
        error: "Не удалось отправить заявку.",
        networkError: "Ошибка сети. Попробуйте еще раз.",
      },
    },
    projectLabels: {
      completed: "Завершен",
      deliveryAutomation: "Автоматизация доставки",
      foodOrdering: "Экосистема заказа еды",
      internationalLogistics: "Международная логистика",
      bluviaDescription:
        "Комплексная система управления доставкой: заказы, курьеры, оптимальные маршруты, живая карта, возвратная тара, финансы и аналитика.",
      enjoyLavashDescription:
        "Единая экосистема ресторана с онлайн-меню, клиентскими мобильными приложениями, заказом доставки и операционной панелью.",
      icglDescription:
        "Многоязычная грузовая платформа для международных автоперевозок, отслеживания грузов, координации таможни и маршрутов между Центральной Азией и Европой.",
      website: "Открыть сайт",
      operationsPanel: "Панель управления",
      mobileApps: "Мобильные приложения",
      appStore: "App Store",
      googlePlay: "Google Play",
    },
  },
  uz: {
    navItems: [
      { label: "Biz haqimizda", href: "#about" },
      { label: "Xizmatlar", href: "#services" },
      { label: "Loyihalar", href: "#projects" },
      { label: "Aloqa", href: "#contact" },
    ],
    hero: {
      eyebrow: "Aurum Dev Group",
      title: "Kelajakka tayyor raqamli mahsulotlar yaratamiz",
      description:
        "Biz biznes jarayonlarini avtomatlashtirish va ishonch bilan o'sishga yordam beradigan veb-platformalar, admin panellar, CRM tizimlari, Telegram botlar va mobil ilovalar yaratamiz.",
      primaryCta: "Bog'lanish",
      secondaryCta: "Loyihalarni ko'rish",
      imageAlt:
        "Aurum Dev Group raqamli mahsulotlari, boshqaruv paneli va mobil ilova interfeyslari",
    },
    heroStats: [
      { value: "6", label: "asosiy xizmat yo'nalishi" },
      { value: "3", label: "yakunlangan loyiha" },
      { value: "AI", label: "AI bilan avtomatlashtirish" },
    ],
    sections: {
      about: {
        eyebrow: "Biz haqimizda",
        title:
          "Tez harakat qiladigan jamoalar uchun zamonaviy biznes avtomatlashtirish tizimlari.",
        description:
          "Aurum Dev Group mijoz kanallari, ichki operatsiyalar, boshqaruv panellari, mobil ish jarayonlari va menejment vositalarini yagona ishonchli raqamli ekotizimga birlashtiradigan zamonaviy biznes avtomatlashtirish tizimlarini yaratadi.",
      },
      services: {
        eyebrow: "Xizmatlar",
        title:
          "Biznes avtomatlashtirish uchun ishlab chiqilgan dasturiy xizmatlar.",
      },
      projects: {
        eyebrow: "Yakunlangan loyihalar",
        title: "Yaratilgan, ishga tushirilgan va amalda ishlayotgan raqamli mahsulotlar.",
        description:
          "Yetkazib berishni avtomatlashtirish, ovqat buyurtma qilish va xalqaro logistika bo'yicha uchta real loyiha. Mobil ilovalarni ochish uchun loyiha ustiga kursorni olib boring.",
      },
      contact: {
        eyebrow: "Aloqa",
        title: "Aurum Dev Group bilan loyihani boshlang.",
        description:
          "Qaysi biznes jarayonini avtomatlashtirishni va qanday mahsulotni ishga tushirish kerakligini ayting.",
      },
    },
    services: [
      {
        title: "Veb-sayt ishlab chiqish",
        description:
          "Moslashuvchan UI, SEO poydevori va puxta interaktiv dizaynga ega tezkor kompaniya saytlari va platformalari.",
      },
      {
        title: "Admin panellar",
        description:
          "Kontent, operatsiyalar, tahlil, buyurtmalar, foydalanuvchilar va biznes jarayonlari uchun xavfsiz boshqaruv interfeyslari.",
      },
      {
        title: "CRM tizimlari",
        description:
          "Lidlar, aloqa, savdo faoliyati va jamoa jarayonlarini tartibga soladigan maxsus mijozlarni boshqarish tizimlari.",
      },
      {
        title: "Telegram bot avtomatlashtirish",
        description:
          "So'rovlar, bildirishnomalar, buyurtmalar, ichki operatsiyalar va mijozlarni qo'llab-quvvatlash uchun avtomatik bot oqimlari.",
      },
      {
        title: "Mobil ilovalar",
        description:
          "Mijozlar, kuryerlar, jamoalar va biznes operatsiyalari uchun iOS va Android mahsulot tajribalari.",
      },
      {
        title: "Yetkazib berish va logistika tizimlari",
        description:
          "Yetkazib berishni kuzatish, buyurtmalarni taqsimlash, logistika ko'rinishi va operatsion nazorat uchun raqamli tizimlar.",
      },
    ],
    header: {
      homeAria: "Bosh sahifa",
      navAria: "Asosiy navigatsiya",
      callCta: "Qo'ng'iroq",
      contactCta: "Bog'lanish",
      languageAria: "Tilni tanlash",
      languageNames: {
        en: "Inglizcha",
        ru: "Ruscha",
        uz: "O'zbekcha",
      },
    },
    footer: {
      description:
        "Kelajakka tayyor veb-platformalar, admin panellar, CRM tizimlari, Telegram botlar, mobil ilovalar va avtomatlashtirish tizimlari.",
      navigateHeading: "Navigatsiya",
      contactHeading: "Aloqa",
      rights: "Barcha huquqlar himoyalangan.",
    },
    contactLabels: {
      phone: "Telefon",
      email: "Email",
      address: "Manzil",
    },
    contactModal: {
      eyebrow: "Aloqa",
      title: "Kompaniyangiz haqida ayting",
      close: "Yopish",
      closeAria: "Aloqa formasini yopish",
      companyNameLabel: "Kompaniya nomi",
      companyNamePlaceholder: "Kompaniyangiz",
      phoneLabel: "Telefon raqam",
      phonePlaceholder: "+998...",
      submit: "So'rov yuborish",
      submitting: "Yuborilmoqda...",
      validation: {
        companyNameRequired: "Kompaniya nomini kiriting.",
        phoneRequired: "Telefon raqamni kiriting.",
        phoneTooShort: "Telefon kamida 7 ta belgidan iborat bo'lishi kerak.",
      },
      feedback: {
        success: "So'rov yuborildi. Tez orada siz bilan bog'lanamiz.",
        error: "So'rovni yuborib bo'lmadi.",
        networkError: "Tarmoq xatosi. Qayta urinib ko'ring.",
      },
    },
    projectLabels: {
      completed: "Yakunlangan",
      deliveryAutomation: "Yetkazib berishni avtomatlashtirish",
      foodOrdering: "Ovqat buyurtma ekotizimi",
      internationalLogistics: "Xalqaro logistika",
      bluviaDescription:
        "Buyurtmalar, kuryerlar, optimal yo'nalishlar, jonli xarita, mijozdagi idishlar, moliya va tahlilni birlashtirgan yetkazib berish boshqaruv tizimi.",
      enjoyLavashDescription:
        "Onlayn menyu, mijoz mobil ilovalari, yetkazib berish buyurtmalari va operatsion boshqaruv paneliga ega restoran ekotizimi.",
      icglDescription:
        "Markaziy Osiyo va Yevropa o'rtasidagi xalqaro avtomobil tashuvi, yukni kuzatish, bojxona muvofiqlashtiruvi va operatsiyalar uchun ko'p tilli platforma.",
      website: "Saytni ochish",
      operationsPanel: "Boshqaruv paneli",
      mobileApps: "Mobil ilovalar",
      appStore: "App Store",
      googlePlay: "Google Play",
    },
  },
};

export function getLandingContent(locale: Locale) {
  return LANDING_CONTENT[locale];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Discover",
    description:
      "Clarify the business goal, users, core workflows, and success metrics before committing to scope.",
  },
  {
    title: "Design",
    description:
      "Turn product requirements into responsive interfaces, data structures, and a build plan.",
  },
  {
    title: "Build",
    description:
      "Develop the application in focused iterations with performance, maintainability, and handoff in mind.",
  },
  {
    title: "Launch",
    description:
      "Ship the product, verify production behavior, and keep improving based on real usage.",
  },
];

export const CAPABILITIES = [
  "Next.js",
  "React",
  "TypeScript",
  "Mobile delivery apps",
  "Admin systems",
  "API integrations",
  "Analytics dashboards",
  "SEO foundations",
];
