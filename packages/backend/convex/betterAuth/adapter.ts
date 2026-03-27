import { createApi } from '@convex-dev/better-auth';
import type {
  deleteMany as DeleteMany,
  deleteOne as DeleteOne,
  updateMany as UpdateMany,
  updateOne as UpdateOne,
} from '@convex-dev/better-auth/adapter';
import { createAuthOptions } from './auth';
import schema from './schema';

const api = createApi(schema, createAuthOptions);

export const create = api.create;
export const findOne = api.findOne;
export const findMany = api.findMany;
export const updateOne: typeof UpdateOne =
  api.updateOne as unknown as typeof UpdateOne;
export const updateMany: typeof UpdateMany =
  api.updateMany as unknown as typeof UpdateMany;
export const deleteOne: typeof DeleteOne =
  api.deleteOne as unknown as typeof DeleteOne;
export const deleteMany: typeof DeleteMany =
  api.deleteMany as unknown as typeof DeleteMany;
