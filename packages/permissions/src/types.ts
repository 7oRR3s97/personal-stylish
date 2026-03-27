import type { Role } from './roles';

export type UserData = {
  _id: string;
  name?: string;
  email: string;
  role: Role;
};
