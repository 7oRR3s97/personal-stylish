import { z } from 'zod';

const TITLE_MAX_LENGTH = 200;

export const CreateTodoSchema = z.object({
  title: z
    .string()
    .min(1, {
      message: 'Title is required',
    })
    .max(TITLE_MAX_LENGTH, {
      message: 'Title must be at most 200 characters',
    }),
});

export const UpdateTodoSchema = z.object({
  title: z
    .string()
    .min(1, {
      message: 'Title is required',
    })
    .max(TITLE_MAX_LENGTH, {
      message: 'Title must be at most 200 characters',
    })
    .optional(),
  completed: z
    .boolean({
      message: 'Completed must be a boolean value',
    })
    .optional(),
  starred: z
    .boolean({
      message: 'Starred must be a boolean value',
    })
    .optional(),
});
