import type { AbilityBuilder } from '@casl/ability';

import type { AppAbility } from './abilities';
import type { Role } from './roles';
import type { UserData } from './types';

type UserPermissions = (
  user: UserData,
  builder: AbilityBuilder<AppAbility>
) => void;

export const permissions: Record<Role, UserPermissions> = {
  ADMIN(_, { can }) {
    can('manage', 'all');
  },
  MEMBER(user, { can }) {
    can(['manage'], 'Todo', { userId: { $eq: user?._id } });
    can(['read'], 'Todo', { userId: { $eq: user?._id } });
  },
};
