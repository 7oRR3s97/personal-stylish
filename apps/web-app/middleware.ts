import { internationalizationMiddleware } from '@taskly/internationalization/middleware';
import {
  noseconeMiddleware,
  noseconeOptions,
} from '@taskly/security/middleware';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Apply internationalization middleware (locale redirect)
  const i18nResponse = internationalizationMiddleware(request);
  if (i18nResponse) {
    return i18nResponse;
  }

  // Apply security headers via nosecone
  const response = noseconeMiddleware(noseconeOptions);
  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
