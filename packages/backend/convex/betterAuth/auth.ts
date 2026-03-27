import type { GenericCtx } from '@convex-dev/better-auth';
import { createClient } from '@convex-dev/better-auth';
import { convex } from '@convex-dev/better-auth/plugins';
import { type BetterAuthOptions, betterAuth } from 'better-auth';
import { nextCookies } from 'better-auth/next-js';
import { emailOTP, oneTap } from 'better-auth/plugins';
import { components } from '../_generated/api';
import type { DataModel } from '../_generated/dataModel';
import authConfig from '../auth.config';
import schema from './schema';

// Time constants
const SECONDS_IN_MINUTE = 60;
const MINUTES_IN_HOUR = 60;
const HOURS_IN_DAY = 24;
const DAYS_IN_WEEK = 7;
const CACHE_DURATION_MINUTES = 5;

const getBaseURL = () => {
  if (process.env.NEXT_PUBLIC_APP_ENV === 'local') {
    return 'http://localhost:3000';
  }

  const vercelEnv = process.env.VERCEL_ENV;
  if (process.env.NEXT_PUBLIC_APP_ENV === 'production') {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (vercelEnv === 'preview') {
    return `https://${process.env.VERCEL_BRANCH_URL}`;
  }

  return `https://${process.env.VERCEL_URL}`;
};

// Better Auth Component
export const authComponent = createClient<DataModel, typeof schema>(
  components.betterAuth,
  {
    local: { schema },
    verbose: false,
  }
);

export const createAuthOptions = (ctx: GenericCtx<DataModel>) => {
  const baseURL = getBaseURL();
  return {
    appName: 'Taskly',
    database: authComponent.adapter(ctx),
    emailAndPassword: {
      enabled: true,
    },
    session: {
      expiresIn:
        SECONDS_IN_MINUTE * MINUTES_IN_HOUR * HOURS_IN_DAY * DAYS_IN_WEEK, // 7 days
      updateAge: SECONDS_IN_MINUTE * MINUTES_IN_HOUR * HOURS_IN_DAY, // 1 day (every 1 day the session expiration is updated)
      cookieCache: {
        enabled: true,
        maxAge: CACHE_DURATION_MINUTES * SECONDS_IN_MINUTE, // Cache duration in seconds
      },
    },
    account: {
      accountLinking: {
        enabled: true,
        allowDifferentEmails: true,
      },
    },
    user: {
      additionalFields: {
        role: {
          type: 'string',
          required: false,
          defaultValue: 'MEMBER',
          input: false, // don't allow user to set role
        },
      },
    },
    socialProviders: {
      google: {
        enabled: true,
        clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? '',
        clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
        redirectURI: `${baseURL}/api/auth/callback/google`,
      },
    },
    plugins: [
      oneTap(),
      emailOTP({
        otpLength: 6,
        expiresIn: 600,
        async sendVerificationOTP({ email, otp, type }) {
          // TODO: Implement email sending with Resend
          console.info(`[DEV] OTP for ${email} (${type}): ${otp}`);
        },
      }),
      convex({ authConfig }),
      nextCookies(), // make sure this is the last plugin in the array
    ],
    rateLimit: {
      window: 60, // time window in seconds
      max: 100, // max requests in the window
      storage: 'database',
      customRules: {
        '/sign-in/*': {
          window: 10,
          max: 3,
        },
      },
    },
    advanced: {
      cookiePrefix: 'taskly',
      useSecureCookies: process.env.VERCEL_ENV === 'production',
      cookies: {
        session_token: {
          name: 'session_token',
          attributes: {
            httpOnly: true,
            secure: true,
          },
        },
      },
    },
    trustedOrigins: ['http://localhost:3000', '*.vercel.app'],
  } satisfies BetterAuthOptions;
};

// For `@better-auth/cli`
export const options = createAuthOptions({} as GenericCtx<DataModel>);

export const createAuth = (ctx: GenericCtx<DataModel>) => {
  return betterAuth(createAuthOptions(ctx));
};
