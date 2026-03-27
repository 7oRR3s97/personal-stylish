import { match as matchLocale } from '@formatjs/intl-localematcher';
import Negotiator from 'negotiator';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

import { defaultLocale, locales } from './index';

export function generateLocaleRoutes(
  locale: string,
  routes: string[]
): string[] {
  return routes.map((route) => {
    if (route === '/') {
      return `/${locale}`;
    }
    return `/${locale}${route}`;
  });
}

function getLocale(request: NextRequest): string | undefined {
  // Negotiator expects plain object so we need to transform headers
  const negotiatorHeaders: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    negotiatorHeaders[key] = value;
  });

  // Create a mutable copy of locales for the Negotiator
  const mutableLocales = [...locales];

  // Use negotiator and intl-localematcher to get best locale
  const languages = new Negotiator({ headers: negotiatorHeaders }).languages(
    mutableLocales
  );

  const locale = matchLocale(languages, mutableLocales, defaultLocale);

  return locale;
}

export const internationalizationMiddleware = (
  request: NextRequest
): NextResponse | undefined => {
  const { pathname, searchParams } = request.nextUrl;
  const searchString = searchParams.toString();
  // Check if there is any supported locale in the pathname
  const pathnameIsMissingLocale = locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  );

  // Redirect if there is no locale
  if (pathnameIsMissingLocale) {
    const locale = getLocale(request);

    // e.g. incoming request is /products
    // The new URL is now /en-US/products
    return NextResponse.redirect(
      new URL(
        `/${locale}${pathname.startsWith('/') ? '' : '/'}${pathname}${searchString.length ? `?${searchString}` : ''}`,
        request.url
      )
    );
  }

  return; // Explicitly return undefined when no redirect is needed
};
