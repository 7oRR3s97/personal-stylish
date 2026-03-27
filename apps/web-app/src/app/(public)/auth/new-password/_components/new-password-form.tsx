import { Button } from '@taskly/ui/components/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@taskly/ui/components/form';
import { PasswordInput } from '@taskly/ui/components/password-input';
import type { NewPasswordSchema } from '@taskly/validators/auth';
import { Loader2 } from 'lucide-react';
import type { UseFormReturn } from 'react-hook-form';
import type { z } from 'zod';

type NewPasswordFormProps = {
  form: UseFormReturn<z.infer<typeof NewPasswordSchema>>;
  isPending: boolean;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
};

export function NewPasswordForm({
  form,
  isPending,
  onSubmit,
}: NewPasswordFormProps) {
  return (
    <>
      <div className="mb-6">
        <h1 className="font-bold text-2xl text-foreground">Set new password</h1>
        <p className="mt-1 text-[0.9375rem] text-muted-foreground">
          Enter your new password below.
        </p>
      </div>

      <Form {...form}>
        <form className="space-y-4" onSubmit={onSubmit}>
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>New password</FormLabel>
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

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm password</FormLabel>
                <FormControl>
                  <PasswordInput
                    {...field}
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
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
                Resetting...
              </>
            ) : (
              'Reset password'
            )}
          </Button>
        </form>
      </Form>
    </>
  );
}
