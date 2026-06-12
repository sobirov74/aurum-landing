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

export type ProcessStep = {
  title: string;
  description: string;
};

export type ContactChannel = {
  label: string;
  value: string;
  href: string;
};
