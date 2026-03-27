'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { authClient } from '@taskly/backend/auth/client';
import { NewPasswordSchema } from '@taskly/validators/auth';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import type { z } from 'zod';
import { NewPasswordForm } from './new-password-form';

export function NewPassword() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token') ?? undefined;
  const [isPending, setIsPending] = useState(false);

  const form = useForm<z.infer<typeof NewPasswordSchema>>({
    resolver: zodResolver(NewPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    if (!token) {
      toast.error('Invalid or missing reset token.');
      return;
    }

    setIsPending(true);

    const response = await authClient.resetPassword({
      token,
      newPassword: data.password,
    });

    setIsPending(false);

    if (response.error) {
      toast.error(response.error.message ?? 'Something went wrong.');
      return;
    }

    toast.success('Password reset successfully!');
    router.push('/auth/login');
  });

  return (
    <NewPasswordForm form={form} isPending={isPending} onSubmit={onSubmit} />
  );
}
