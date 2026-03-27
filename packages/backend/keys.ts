import { vercel } from '@t3-oss/env-core/presets-zod';
import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const keys = () =>
  createEnv({
    extends: [vercel()],
    server: {
      BETTER_AUTH_SECRET:
        process.env.NODE_ENV === 'production'
          ? z.string().min(1)
          : z.string().min(1).optional(),
      CONVEX_SITE_URL: z.string().min(1),
      GOOGLE_CLIENT_SECRET: z.string().min(1),
    },
    client: {
      NEXT_PUBLIC_GOOGLE_CLIENT_ID: z.string().min(1),
      NEXT_PUBLIC_CONVEX_URL: z.string().min(1),
      NEXT_PUBLIC_APP_ENV: z
        .enum(['local', 'development', 'production', 'test'])
        .default('development'),
    },
    runtimeEnv: {
      BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
      CONVEX_SITE_URL: process.env.CONVEX_SITE_URL,
      GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
      NEXT_PUBLIC_GOOGLE_CLIENT_ID: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
      NEXT_PUBLIC_CONVEX_URL: process.env.NEXT_PUBLIC_CONVEX_URL,
      NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
    },
  });
