import { fetchAuthQuery } from '@taskly/backend/auth/server';
import { api } from '@taskly/backend/convex/_generated/api';
import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { LoggedHeader } from './_components/logged-header';

export default async function LoggedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await fetchAuthQuery(api.auth.getCurrentUserIdentity);

  if (!user) {
    return redirect('/auth/login');
  }

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-background to-background/95">
      <LoggedHeader userName={user.name ?? ''} />
      <main className="flex-1">{children}</main>
    </div>
  );
}
