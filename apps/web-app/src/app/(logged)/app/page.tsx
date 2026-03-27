import { fetchAuthQuery } from '@taskly/backend/auth/server';
import { api } from '@taskly/backend/convex/_generated/api';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { Dashboard } from './_components';

export const metadata = {
  title: 'Dashboard',
};

export default async function DashboardPage() {
  const user = await fetchAuthQuery(api.auth.getCurrentUserIdentity);

  if (!user) {
    redirect('/auth/login');
  }

  return (
    <Suspense
      fallback={
        <output
          aria-busy="true"
          aria-label="Loading dashboard"
          className="flex min-h-[60vh] items-center justify-center"
        >
          <div className="size-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
          <span className="sr-only">Loading dashboard...</span>
        </output>
      }
    >
      <Dashboard userName={user.name ?? ''} />
    </Suspense>
  );
}
