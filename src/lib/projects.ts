import type { Project, ProjectLabels } from "@/types/landing";

export function getProjects(labels: ProjectLabels): Project[] {
  return [
    {
      id: "bluvia",
      name: "Bluvia",
      type: labels.deliveryAutomation,
      description: labels.bluviaDescription,
      logo: "/images/projects/bluvia.png",
      logoAlt: "Bluvia",
      logoWidth: 512,
      logoHeight: 507,
      visualClassName:
        "bg-[radial-gradient(circle_at_50%_45%,rgba(125,211,252,0.35),transparent_58%),#effaff]",
      statusLabel: labels.completed,
      mobileAppsLabel: labels.mobileApps,
      primaryLinks: [
        { label: labels.website, href: "https://bluvia.uz" },
      ],
      mobileApp: {
        name: "Bluvia Delivering",
        links: [
          {
            label: labels.appStore,
            href: "https://apps.apple.com/uz/app/bluvia-delivering/id6768704454",
          },
          {
            label: labels.googlePlay,
            href: "https://play.google.com/store/apps/details?id=com.nurmuhammad.bluviadelivering",
          },
        ],
      },
    },
    {
      id: "enjoy-lavash",
      name: "Enjoy Lavash",
      type: labels.foodOrdering,
      description: labels.enjoyLavashDescription,
      logo: "/images/projects/enjoy-lavash.webp",
      logoAlt: "Enjoy Lavash",
      logoWidth: 1295,
      logoHeight: 1295,
      visualClassName:
        "bg-[radial-gradient(circle_at_50%_40%,rgba(250,204,21,0.14),transparent_58%),#090909]",
      statusLabel: labels.completed,
      mobileAppsLabel: labels.mobileApps,
      primaryLinks: [
        {
          label: labels.website,
          href: "https://enjoylavash.delever.uz/uz",
        },
        {
          label: labels.operationsPanel,
          href: "https://admin.enjoylavash.uz",
        },
      ],
      mobileApp: {
        name: "Enjoy Lavash",
        links: [
          {
            label: labels.appStore,
            href: "https://apps.apple.com/uz/app/enjoy-lavash/id6772233657",
          },
          {
            label: labels.googlePlay,
            href: "https://play.google.com/store/apps/details?id=com.aurumdev.enjoy_lavash_mobile",
          },
        ],
      },
    },
    {
      id: "icgl",
      name: "ICGL",
      type: labels.internationalLogistics,
      description: labels.icglDescription,
      logo: "/images/projects/icgl.png",
      logoAlt: "Infinity Copper Group Logistics",
      logoWidth: 512,
      logoHeight: 266,
      visualClassName:
        "bg-[radial-gradient(circle_at_50%_50%,rgba(194,69,45,0.2),transparent_62%),#1d1b2c]",
      statusLabel: labels.completed,
      mobileAppsLabel: labels.mobileApps,
      primaryLinks: [
        { label: labels.website, href: "https://icgl.uz" },
        {
          label: labels.operationsPanel,
          href: "https://admin.icgl.uz",
        },
      ],
    },
  ];
}
