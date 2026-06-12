import { COMPANY } from "@/constants/company";
import { NAV_ITEMS } from "@/constants/landing";
import { Button } from "@/components/button";
import { ContactModalButton } from "@/components/contact-modal-button";
import { phoneHref } from "@/lib/contact";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#05070f]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="Home">
          <span className="flex size-9 items-center justify-center rounded-md border border-amber-300/40 bg-amber-300/10 text-sm font-semibold text-amber-200 shadow-[0_0_24px_rgba(245,158,11,0.18)]">
            AD
          </span>
          <span className="text-sm font-semibold tracking-tight text-white sm:text-base">
            {COMPANY.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition hover:text-amber-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            href={phoneHref()}
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Call
          </Button>
          <ContactModalButton size="sm" />
        </div>
      </div>
    </header>
  );
}
