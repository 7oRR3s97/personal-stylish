import '~/app/globals.css';

import { PostHogProvider } from '@taskly/analytics/posthog/client';
import { getToken } from '@taskly/backend/auth/server';
import { ConvexClientProvider } from '@taskly/backend/convex-client-provider';
import { Toaster } from '@taskly/ui/components/sonner';
import { TooltipProvider } from '@taskly/ui/components/tooltip';
import { cn } from '@taskly/ui/lib/utils';
import { ThemeProvider } from '@taskly/ui/providers/theme';
import type { Metadata } from 'next';
import { Quicksand } from 'next/font/google';
import type { ReactNode } from 'react';

const quicksand = Quicksand({
  subsets: ['latin'],
  variable: '--font-quicksand-sans',
});

export const metadata: Metadata = {
  title: {
    default: 'Taskly',
    template: '%s | Taskly',
  },
  description: 'A simple and beautiful todo app',
  icons: {
    icon: '/favicon.ico',
  },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const token = await getToken();

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          'min-h-screen bg-background font-sans text-foreground antialiased',
          quicksand.className
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <PostHogProvider>
            <ConvexClientProvider initialToken={token}>
              <TooltipProvider>{children}</TooltipProvider>
              <Toaster position="bottom-center" richColors />
            </ConvexClientProvider>
          </PostHogProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
