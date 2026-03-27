'use client';

import { api } from '@taskly/backend/convex/_generated/api';
import type { AppAbility, Role, UserData } from '@taskly/permissions';
import { getUserPermissions } from '@taskly/permissions';
import { useQuery } from 'convex/react';
import { useMemo } from 'react';

export function usePermissions(): {
  ability: AppAbility | null;
  isLoading: boolean;
  user: UserData | null;
} {
  const authUser = useQuery(api.auth.getCurrentUserData);

  const user: UserData | null = useMemo(() => {
    if (!authUser) {
      return null;
    }
    return {
      _id: authUser._id,
      name: authUser.name ?? undefined,
      email: authUser.email,
      role: (authUser.role ?? 'MEMBER') as Role,
    };
  }, [authUser]);

  const ability = useMemo(() => {
    if (!user) {
      return null;
    }
    return getUserPermissions(user);
  }, [user]);

  return {
    ability,
    isLoading: authUser === undefined,
    user,
  };
}
