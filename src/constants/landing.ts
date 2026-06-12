import type { Metric, NavItem, ProcessStep, Service } from "@/types/landing";

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const METRICS: Metric[] = [
  { value: "3", label: "web platforms launched" },
  { value: "2", label: "mobile products shipped" },
  { value: "24/7", label: "operational mindset" },
];

export const HERO = {
  eyebrow: "Aurum Dev Group",
  title: "Building Future-Ready Digital Products",
  description:
    "We build web platforms, admin panels, CRM systems, Telegram bots, and mobile apps that help businesses automate work and scale with confidence.",
  primaryCta: "Contact Us",
  secondaryCta: "View Projects",
};

export const HERO_STATS: Metric[] = [
  { value: "6", label: "core service lines" },
  { value: "5", label: "completed products" },
  { value: "AI", label: "automation mindset" },
];

export const FOOTER_DESCRIPTION =
  "Future-ready web platforms, admin panels, CRM systems, Telegram bots, mobile apps, and automation systems.";

export const SECTIONS = {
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
    title: "Platforms and apps already shipped.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Start building with Aurum Dev Group.",
    description:
      "Tell us what business process you want to automate and what kind of product you need to launch.",
  },
};

export const SERVICES: Service[] = [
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
];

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
