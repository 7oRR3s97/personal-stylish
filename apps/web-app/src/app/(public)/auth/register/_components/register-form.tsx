import { Button } from '@taskly/ui/components/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@taskly/ui/components/form';
import { Input } from '@taskly/ui/components/input';
import { PasswordInput } from '@taskly/ui/components/password-input';
import type { RegisterSchema } from '@taskly/validators/auth';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import type { UseFormReturn } from 'react-hook-form';
import type { z } from 'zod';

type RegisterFormProps = {
  form: UseFormReturn<z.infer<typeof RegisterSchema>>;
  isPending: boolean;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
};

export function RegisterForm({ form, isPending, onSubmit }: RegisterFormProps) {
  return (
    <>
      <div className="mb-6">
        <h1 className="font-bold text-2xl text-foreground">
          Create your account
        </h1>
        <p className="mt-1 text-[0.9375rem] text-muted-foreground">
          Sign up free and start organizing today.
        </p>
      </div>

      <Form {...form}>
        <form className="space-y-4" onSubmit={onSubmit}>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full name</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    autoComplete="name"
                    placeholder="Jane Doe"
                    type="text"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email address</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    type="email"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <PasswordInput
                    {...field}
                    autoComplete="new-password"
                    placeholder="Min. 6 characters"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            className="mt-2 h-11 w-full rounded-xl shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30"
            disabled={isPending}
            size="lg"
            type="submit"
          >
            {isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Creating account...
              </>
            ) : (
              'Create account'
            )}
          </Button>
        </form>
      </Form>

      <p className="mt-6 text-center text-muted-foreground text-sm">
        Already have an account?{' '}
        <Link
          className="font-medium text-primary transition-colors hover:text-primary/80"
          href="/auth/login"
        >
          Log in
        </Link>
      </p>
    </>
  );
}
