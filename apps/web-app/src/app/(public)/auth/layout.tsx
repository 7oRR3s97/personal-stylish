'use client';

import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

function getActiveTab(pathname: string): 'login' | 'register' {
  if (pathname.includes('/auth/register')) {
    return 'register';
  }
  return 'login';
}

function shouldShowTabs(pathname: string): boolean {
  return (
    pathname.includes('/auth/login') || pathname.includes('/auth/register')
  );
}

export default function AuthLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const activeTab = getActiveTab(pathname);
  const showTabs = shouldShowTabs(pathname);

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background">
      {/* Decorative background orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 size-96 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute top-1/3 -right-32 size-[28rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 size-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/4 size-64 rounded-full bg-accent/40 blur-2xl" />
      </div>

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between p-6">
        <Link
          className="flex items-center gap-2 text-muted-foreground text-sm transition-colors hover:text-foreground"
          href="/"
        >
          <ArrowLeft className="size-4" />
          Back to home
        </Link>
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary">
            <CheckCircle2 className="size-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-foreground">Taskly</span>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-border/50 bg-card/80 p-8 shadow-xl shadow-primary/5 backdrop-blur-xl">
            {showTabs && (
              <nav
                aria-label="Authentication"
                className="mb-8 flex gap-1 rounded-xl bg-muted/70 p-1"
              >
                <Link
                  className={`flex-1 rounded-lg py-2.5 text-center font-medium text-[0.9375rem] transition-all ${
                    activeTab === 'login'
                      ? 'bg-background text-foreground shadow-sm shadow-primary/10'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  href="/auth/login"
                >
                  Log in
                </Link>
                <Link
                  className={`flex-1 rounded-lg py-2.5 text-center font-medium text-[0.9375rem] transition-all ${
                    activeTab === 'register'
                      ? 'bg-background text-foreground shadow-sm shadow-primary/10'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  href="/auth/register"
                >
                  Sign up
                </Link>
              </nav>
            )}
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
