import type { CreateAbility, MongoAbility } from '@casl/ability';
import { AbilityBuilder, createMongoAbility } from '@casl/ability';
import { z } from 'zod';
import { permissions } from './permissions';
import { todoSubject } from './subjects/todo';
import type { UserData } from './types';

export const appAbilities = z.union([
  todoSubject,
  // used to allow all actions
  z.tuple([z.literal('manage'), z.literal('all')]),
]);

type AppAbilities = z.infer<typeof appAbilities>;

export type AppAbility = MongoAbility<AppAbilities>;
export const createAppAbility = createMongoAbility as CreateAbility<AppAbility>;

export function defineAbilityFor(user?: UserData): AppAbility {
  const builder = new AbilityBuilder(createAppAbility);
  if (user?.role !== 'MEMBER' && user?.role !== 'ADMIN') {
    throw new Error(`Trying to use unknown role ${user?.role}`);
  }
  if (typeof permissions[user?.role] === 'function') {
    permissions[user?.role](user, builder);
  } else {
    throw new Error(`Trying to use unknown role ${user?.role}`);
  }
  const ability = builder.build();
  ability.can.bind(ability);
  ability.cannot.bind(ability);

  return ability;
}
