import { z } from 'zod';

const PASSWORD_MIN_LENGTH = 6;

export const LoginSchema = z.object({
  email: z.string().email({
    message: 'Please enter a valid email address',
  }),
  password: z.string().min(PASSWORD_MIN_LENGTH, {
    message: 'Password must be at least 6 characters',
  }),
});

export const RegisterSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address',
  }),
  password: z.string().min(PASSWORD_MIN_LENGTH, {
    message: 'Password must be at least 6 characters',
  }),
});

export const ResetPasswordSchema = z.object({
  email: z.string().email({
    message: 'Please enter a valid email address',
  }),
});

export const NewPasswordSchema = z
  .object({
    password: z.string().min(PASSWORD_MIN_LENGTH, {
      message: 'Password must be at least 6 characters',
    }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });
