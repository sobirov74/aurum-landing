import type { Locale } from "@/lib/i18n";

export type NavItem = {
  label: string;
  href: `#${string}`;
};

export type Metric = {
  value: string;
  label: string;
};

export type SectionContent = {
  eyebrow: string;
  title: string;
  description?: string;
};

export type Service = {
  title: string;
  description: string;
};

export type Project = {
  name: string;
  type: string;
  href?: string;
};

export type ProjectLabels = {
  webPlatform: string;
  mobileProduct: string;
  mobileAppSuffix: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type ContactChannel = {
  label: string;
  value: string;
  href: string;
};

export type ContactLabels = {
  phone: string;
  email: string;
  address: string;
};

export type ContactModalCopy = {
  eyebrow: string;
  title: string;
  close: string;
  closeAria: string;
  companyNameLabel: string;
  companyNamePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  submit: string;
  submitting: string;
  validation: {
    companyNameRequired: string;
    phoneRequired: string;
    phoneTooShort: string;
  };
  feedback: {
    success: string;
    error: string;
    networkError: string;
  };
};

export type HeaderContent = {
  homeAria: string;
  navAria: string;
  callCta: string;
  contactCta: string;
  languageAria: string;
  languageNames: Record<Locale, string>;
};

export type FooterContent = {
  description: string;
  navigateHeading: string;
  contactHeading: string;
  rights: string;
};

export type LandingContent = {
  navItems: NavItem[];
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  heroStats: Metric[];
  sections: {
    about: SectionContent;
    services: SectionContent;
    projects: SectionContent;
    contact: SectionContent;
  };
  services: Service[];
  header: HeaderContent;
  footer: FooterContent;
  contactLabels: ContactLabels;
  contactModal: ContactModalCopy;
  projectLabels: ProjectLabels;
};
