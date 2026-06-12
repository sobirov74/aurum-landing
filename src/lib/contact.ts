import { COMPANY } from "@/constants/company";
import type { ContactChannel } from "@/types/landing";

export function phoneHref(phone = COMPANY.phone) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function emailHref(email = COMPANY.email) {
  return `mailto:${email}`;
}

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    label: "Phone",
    value: COMPANY.phone,
    href: phoneHref(),
  },
  {
    label: "Email",
    value: COMPANY.email,
    href: emailHref(),
  },
  {
    label: "Address",
    value: COMPANY.address,
    href: "https://maps.google.com/?q=Zamakhshariy%20drive%203%2C%20house%206",
  },
];
