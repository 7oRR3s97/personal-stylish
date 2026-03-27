import { convexClient } from '@convex-dev/better-auth/client/plugins';
import {
  emailOTPClient,
  inferAdditionalFields,
  oneTapClient,
} from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';
import type { createAuth } from '../convex/betterAuth/auth';
import { keys } from '../keys';

// auth is a factory (ctx) => betterAuth({...}), so use ReturnType to get the
// auth instance type for inferAdditionalFields
type AuthInstance = ReturnType<typeof createAuth>;

export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields<AuthInstance>(),
    oneTapClient({
      clientId: keys().NEXT_PUBLIC_GOOGLE_CLIENT_ID,
      autoSelect: keys().NEXT_PUBLIC_APP_ENV === 'production',
      cancelOnTapOutside: true,
      context: 'signin',
      additionalOptions: {},
      promptOptions: {
        baseDelay: 1000,
        maxAttempts: 5,
      },
    }),
    emailOTPClient(),
    convexClient(),
  ],
});
