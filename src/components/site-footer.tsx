import { COMPANY } from "@/constants/company";
import { CONTACT_CHANNELS } from "@/lib/contact";
import type { FooterContent, NavItem } from "@/types/landing";

type SiteFooterProps = {
  footer: FooterContent;
  navBasePath?: string;
  navItems: NavItem[];
};

export function SiteFooter({
  footer,
  navBasePath = "",
  navItems,
}: SiteFooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#05070f]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1fr_1.2fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-md border border-amber-300/40 bg-amber-300/10 text-sm font-semibold text-amber-200">
              AD
            </span>
            <span className="font-semibold tracking-tight text-white">
              {COMPANY.name}
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-400">
            {footer.description}
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold text-white">
              {footer.navigateHeading}
            </h3>
            <div className="mt-4 grid gap-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={`${navBasePath}${item.href}`}
                  className="text-sm text-slate-400 transition hover:text-amber-200"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">
              {footer.contactHeading}
            </h3>
            <div className="mt-4 grid gap-3">
              {CONTACT_CHANNELS.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  className="text-sm text-slate-400 transition hover:text-cyan-200"
                >
                  {channel.value}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {COMPANY.name}. {footer.rights}
      </div>
    </footer>
  );
}
