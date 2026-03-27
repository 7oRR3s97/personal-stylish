'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { authClient } from '@taskly/backend/auth/client';
import { LoginSchema } from '@taskly/validators/auth';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import type { z } from 'zod';
import { LoginForm } from './login-form';

export function Login() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') ?? '/app';
  const [isPending, setIsPending] = useState(false);

  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    setIsPending(true);

    const response = await authClient.signIn.email({
      email: data.email,
      password: data.password,
    });

    setIsPending(false);

    if (response.error) {
      toast.error(response.error.message ?? 'Invalid email or password.');
      return;
    }

    router.push(callbackUrl);
  });

  return <LoginForm form={form} isPending={isPending} onSubmit={onSubmit} />;
}
