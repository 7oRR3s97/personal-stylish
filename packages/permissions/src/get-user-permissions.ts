import { defineAbilityFor } from './abilities';
import type { UserData } from './types';

export const getUserPermissions = (user?: UserData) => {
  const ability = defineAbilityFor(user);
  return ability;
};
