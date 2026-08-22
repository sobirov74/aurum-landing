import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALES } from "@/lib/i18n";

function pathnameHasLocale(pathname: string) {
  return LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
}

function getPreferredLocale(request: NextRequest) {
  const languages =
    request.headers
      .get("accept-language")
      ?.split(",")
      .map((item) => item.split(";")[0].trim().toLowerCase()) ?? [];

  for (const language of languages) {
    if (language.startsWith("ru")) {
      return "ru";
    }

    if (language.startsWith("uz")) {
      return "uz";
    }

    if (language.startsWith("en")) {
      return "en";
    }
  }

  return DEFAULT_LOCALE;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathnameHasLocale(pathname)) {
    return NextResponse.next();
  }

  const locale = getPreferredLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;

  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)"],
};
