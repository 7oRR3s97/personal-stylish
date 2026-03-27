import { query } from './_generated/server';
import { authComponent } from './betterAuth/auth';

export const getCurrentUserData = query({
  args: {},
  handler: async (ctx) => {
    const user = await authComponent.getAuthUser(ctx);
    return user;
  },
});

export const getCurrentUserIdentity = query({
  args: {},
  handler: async (ctx) => {
    const user = await ctx.auth.getUserIdentity();
    return user;
  },
});
