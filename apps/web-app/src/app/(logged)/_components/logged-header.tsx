'use client';

import { authClient } from '@taskly/backend/auth/client';
import { Avatar, AvatarFallback } from '@taskly/ui/components/avatar';
import { Button } from '@taskly/ui/components/button';
import { getInitials } from '@taskly/utils';
import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

type LoggedHeaderProps = {
  userName: string;
};

export function LoggedHeader({ userName }: LoggedHeaderProps) {
  const router = useRouter();

  const handleLogout = useCallback(async () => {
    await authClient.signOut();
    router.push('/auth/login');
  }, [router]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/40 bg-background/70 backdrop-blur-xl supports-backdrop-filter:bg-background/50 shadow-sm">
      <div className="mx-auto flex h-16 max-w-2xl items-center justify-between px-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-md shadow-primary/20 transition-transform duration-200 hover:scale-105">
            <span className="font-bold text-primary-foreground text-sm">T</span>
          </div>
          <span className="font-bold text-foreground text-lg tracking-tight">Taskly</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-muted-foreground text-sm sm:inline">
            {userName}
          </span>
          <Avatar size="sm">
            <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">{getInitials(userName)}</AvatarFallback>
          </Avatar>
          <Button
            aria-label="Log out"
            className="rounded-lg text-muted-foreground/60 hover:text-destructive hover:bg-destructive/10"
            onClick={handleLogout}
            size="icon-sm"
            variant="ghost"
          >
            <LogOut className="size-3.5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
