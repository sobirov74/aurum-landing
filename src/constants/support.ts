import type { Locale } from "@/lib/i18n";

export type SupportContent = {
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  primaryAction: string;
  secondaryAction: string;
  contactHeading: string;
  requestHeading: string;
  responseTimeLabel: string;
  responseTime: string;
  supportTopics: string[];
  appHeading: string;
  appDescription: string;
};

export const SUPPORT_CONTENT: Record<Locale, SupportContent> = {
  en: {
    metadata: {
      title: "Support",
      description:
        "Contact Aurum Dev Group support for questions, account help, app issues, and service requests.",
    },
    hero: {
      eyebrow: "Customer support",
      title: "Get help with Aurum Dev Group apps and services.",
      description:
        "Use this page to ask questions, report a problem, request account or order support, or contact our team about any Aurum Dev Group mobile app or digital service.",
    },
    primaryAction: "Email support",
    secondaryAction: "Call support",
    contactHeading: "Support contact",
    requestHeading: "We can help with",
    responseTimeLabel: "Response time",
    responseTime: "We usually respond within 1 business day.",
    supportTopics: [
      "Questions about using our mobile apps",
      "Account, login, order, or delivery support",
      "Bug reports and technical issues",
      "Privacy, data, and service requests",
      "Business or partnership questions",
    ],
    appHeading: "Apps and platforms we support",
    appDescription:
      "Choose a product to open its live platform or download the official mobile app. Our team supports every product shown here.",
  },
  ru: {
    metadata: {
      title: "Поддержка",
      description:
        "Свяжитесь с поддержкой Aurum Dev Group по вопросам приложений, аккаунта, технических проблем и сервисных запросов.",
    },
    hero: {
      eyebrow: "Поддержка пользователей",
      title: "Помощь по приложениям и сервисам Aurum Dev Group.",
      description:
        "Используйте эту страницу, чтобы задать вопрос, сообщить о проблеме, получить поддержку по аккаунту или заказу, либо связаться с нашей командой по любому мобильному приложению или цифровому сервису Aurum Dev Group.",
    },
    primaryAction: "Написать в поддержку",
    secondaryAction: "Позвонить",
    contactHeading: "Контакты поддержки",
    requestHeading: "Мы поможем с",
    responseTimeLabel: "Время ответа",
    responseTime: "Обычно мы отвечаем в течение 1 рабочего дня.",
    supportTopics: [
      "Вопросы по использованию мобильных приложений",
      "Поддержка аккаунта, входа, заказа или доставки",
      "Сообщения об ошибках и технические проблемы",
      "Запросы по приватности, данным и сервису",
      "Вопросы по бизнесу или партнерству",
    ],
    appHeading: "Приложения и платформы с поддержкой",
    appDescription:
      "Выберите продукт, чтобы открыть рабочую платформу или скачать официальное мобильное приложение. Наша команда поддерживает каждый продукт в этом списке.",
  },
  uz: {
    metadata: {
      title: "Qo'llab-quvvatlash",
      description:
        "Aurum Dev Group qo'llab-quvvatlash jamoasiga ilovalar, akkaunt, texnik muammolar va xizmat so'rovlari bo'yicha murojaat qiling.",
    },
    hero: {
      eyebrow: "Mijozlarni qo'llab-quvvatlash",
      title: "Aurum Dev Group ilovalari va xizmatlari bo'yicha yordam.",
      description:
        "Savol berish, muammo haqida xabar berish, akkaunt yoki buyurtma bo'yicha yordam olish, yoki Aurum Dev Group mobil ilovalari va raqamli xizmatlari bo'yicha jamoamiz bilan bog'lanish uchun ushbu sahifadan foydalaning.",
    },
    primaryAction: "Email orqali yozish",
    secondaryAction: "Qo'ng'iroq qilish",
    contactHeading: "Qo'llab-quvvatlash aloqasi",
    requestHeading: "Biz yordam beramiz",
    responseTimeLabel: "Javob vaqti",
    responseTime: "Odatda 1 ish kuni ichida javob beramiz.",
    supportTopics: [
      "Mobil ilovalardan foydalanish bo'yicha savollar",
      "Akkaunt, kirish, buyurtma yoki yetkazib berish bo'yicha yordam",
      "Xatoliklar va texnik muammolar",
      "Maxfiylik, ma'lumotlar va xizmat so'rovlari",
      "Biznes yoki hamkorlik savollari",
    ],
    appHeading: "Qo'llab-quvvatlanadigan ilova va platformalar",
    appDescription:
      "Ishlayotgan platformani ochish yoki rasmiy mobil ilovani yuklab olish uchun mahsulotni tanlang. Jamoamiz bu yerdagi barcha mahsulotlarni qo'llab-quvvatlaydi.",
  },
};

export function getSupportContent(locale: Locale) {
  return SUPPORT_CONTENT[locale];
}
