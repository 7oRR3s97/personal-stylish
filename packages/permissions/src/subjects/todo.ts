import { z } from 'zod';

export const todoSchema = z.object({
  userId: z.string(),
  title: z.string(),
  description: z.string().optional(),
  completed: z.boolean(),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export const todoTypeName = z.literal('Todo');

export const todoSubject = z.tuple([
  z.union([
    z.literal('read'),
    z.literal('create'),
    z.literal('update'),
    z.literal('delete'),
    z.literal('manage'),
  ]),
  z.union([todoTypeName, todoSchema]),
]);

export type TodoTypeName = z.infer<typeof todoTypeName>;
export type TodoSubject = z.infer<typeof todoSubject>;
