import { COMPANY } from "@/constants/company";
import type { Project } from "@/types/landing";

export function getProjects(): Project[] {
  return [
    ...COMPANY.completedProjects.map((name) => ({
      name,
      type: "Web platform",
      href: `https://${name}`,
    })),
    ...COMPANY.mobileApps.map((name) => ({
      name: `${name} mobile app`,
      type: "Mobile product",
    })),
  ];
}
