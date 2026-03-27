'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { authClient } from '@taskly/backend/auth/client';
import { ResetPasswordSchema } from '@taskly/validators/auth';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import type { z } from 'zod';
import { ForgotPasswordForm } from './forgot-password-form';

export function ForgotPassword() {
  const [isPending, setIsPending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof ResetPasswordSchema>>({
    resolver: zodResolver(ResetPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    setIsPending(true);

    const response = await authClient.forgetPassword.emailOtp({
      email: data.email,
    });

    setIsPending(false);

    if (response.error) {
      toast.error(response.error.message ?? 'Something went wrong.');
      return;
    }

    setIsSubmitted(true);
    toast.success('Reset email sent! Check your inbox.');
  });

  return (
    <ForgotPasswordForm
      form={form}
      isPending={isPending}
      isSubmitted={isSubmitted}
      onSubmit={onSubmit}
    />
  );
}
