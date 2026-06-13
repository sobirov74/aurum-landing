import { COMPANY } from "@/constants/company";
import type { Project, ProjectLabels } from "@/types/landing";

export function getProjects(labels: ProjectLabels): Project[] {
  return [
    ...COMPANY.completedProjects.map((name) => ({
      name,
      type: labels.webPlatform,
      href: `https://${name}`,
    })),
    ...COMPANY.mobileApps.map((name) => ({
      name: `${name} ${labels.mobileAppSuffix}`,
      type: labels.mobileProduct,
    })),
  ];
}
