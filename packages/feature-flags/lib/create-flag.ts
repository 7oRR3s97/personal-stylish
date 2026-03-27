import { fetchAuthQuery } from '@taskly/backend/auth/server';
import { api } from '@taskly/backend/convex/_generated/api';
import { flag } from 'flags/next';

export const createFlag = (key: string) =>
  flag({
    key,
    defaultValue: false,
    async decide() {
      const user = await fetchAuthQuery(api.auth.getCurrentUserData);

      const userId = user?._id;

      if (!userId) {
        return this.defaultValue ?? false;
      }

      // TODO: integrate with analytics provider for feature flag evaluation
      return this.defaultValue as boolean;
    },
  });
