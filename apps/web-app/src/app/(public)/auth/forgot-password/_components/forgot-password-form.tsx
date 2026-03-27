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
import type { ResetPasswordSchema } from '@taskly/validators/auth';
import { ArrowLeft, Loader2, Mail } from 'lucide-react';
import Link from 'next/link';
import type { UseFormReturn } from 'react-hook-form';
import type { z } from 'zod';

type ForgotPasswordFormProps = {
  form: UseFormReturn<z.infer<typeof ResetPasswordSchema>>;
  isPending: boolean;
  isSubmitted: boolean;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
};

export function ForgotPasswordForm({
  form,
  isPending,
  isSubmitted,
  onSubmit,
}: ForgotPasswordFormProps) {
  if (isSubmitted) {
    return (
      <div className="text-center">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-primary/10">
          <Mail className="size-6 text-primary" />
        </div>
        <h1 className="font-bold text-2xl text-foreground">Check your email</h1>
        <p className="mt-2 text-[0.9375rem] text-muted-foreground">
          We sent a password reset link to your email address.
        </p>
        <Link
          className="mt-6 inline-flex items-center gap-2 font-medium text-primary text-sm transition-colors hover:text-primary/80"
          href="/auth/login"
        >
          <ArrowLeft className="size-4" />
          Back to login
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-6">
        <h1 className="font-bold text-2xl text-foreground">Forgot password?</h1>
        <p className="mt-1 text-[0.9375rem] text-muted-foreground">
          Enter your email and we&apos;ll send you a reset link.
        </p>
      </div>

      <Form {...form}>
        <form className="space-y-4" onSubmit={onSubmit}>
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

          <Button
            className="mt-2 h-11 w-full rounded-xl shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30"
            disabled={isPending}
            size="lg"
            type="submit"
          >
            {isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Sending...
              </>
            ) : (
              'Send reset link'
            )}
          </Button>
        </form>
      </Form>

      <p className="mt-6 text-center">
        <Link
          className="inline-flex items-center gap-2 font-medium text-primary text-sm transition-colors hover:text-primary/80"
          href="/auth/login"
        >
          <ArrowLeft className="size-4" />
          Back to login
        </Link>
      </p>
    </>
  );
}
