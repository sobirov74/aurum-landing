import { COMPANY } from "@/constants/company";
import { Button } from "@/components/button";
import { ContactModalButton } from "@/components/contact-modal-button";
import { LOCALES, type Locale } from "@/lib/i18n";
import { phoneHref } from "@/lib/contact";
import type {
  ContactModalCopy,
  HeaderContent,
  NavItem,
} from "@/types/landing";

type SiteHeaderProps = {
  contactModal: ContactModalCopy;
  header: HeaderContent;
  locale: Locale;
  navBasePath?: string;
  navItems: NavItem[];
  routePath?: string;
};

function LanguageSwitcher({
  currentLocale,
  header,
  routePath = "",
}: {
  currentLocale: Locale;
  header: HeaderContent;
  routePath?: string;
}) {
  return (
    <div
      className="flex h-10 items-center rounded-md border border-white/10 bg-white/[0.04] p-1"
      aria-label={header.languageAria}
    >
      {LOCALES.map((locale) => (
        <a
          key={locale}
          href={`/${locale}${routePath}`}
          aria-current={locale === currentLocale ? "page" : undefined}
          aria-label={header.languageNames[locale]}
          className={
            locale === currentLocale
              ? "flex h-8 min-w-8 items-center justify-center rounded bg-cyan-300/20 px-2 text-xs font-semibold uppercase text-cyan-100"
              : "flex h-8 min-w-8 items-center justify-center rounded px-2 text-xs font-semibold uppercase text-slate-400 transition hover:text-white"
          }
        >
          {locale}
        </a>
      ))}
    </div>
  );
}

export function SiteHeader({
  contactModal,
  header,
  locale,
  navBasePath = "",
  navItems,
  routePath = "",
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#05070f]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href={`${navBasePath}#top`}
          className="flex min-w-0 items-center gap-3"
          aria-label={header.homeAria}
        >
          <span className="flex size-9 items-center justify-center rounded-md border border-amber-300/40 bg-amber-300/10 text-sm font-semibold text-amber-200 shadow-[0_0_24px_rgba(245,158,11,0.18)]">
            AD
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-white min-[420px]:inline sm:text-base">
            {COMPANY.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label={header.navAria}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={`${navBasePath}${item.href}`}
              className="text-sm font-medium text-slate-300 transition hover:text-amber-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher
            currentLocale={locale}
            header={header}
            routePath={routePath}
          />
          <Button
            href={phoneHref()}
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex"
          >
            {header.callCta}
          </Button>
          <ContactModalButton
            modalCopy={contactModal}
            size="sm"
            className="max-[420px]:px-3"
          >
            {header.contactCta}
          </ContactModalButton>
        </div>
      </div>
    </header>
  );
}
