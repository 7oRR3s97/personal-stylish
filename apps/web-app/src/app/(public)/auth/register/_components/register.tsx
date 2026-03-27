'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { authClient } from '@taskly/backend/auth/client';
import { RegisterSchema } from '@taskly/validators/auth';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import type { z } from 'zod';
import { RegisterForm } from './register-form';

export function Register() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const form = useForm<z.infer<typeof RegisterSchema>>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    setIsPending(true);

    const response = await authClient.signUp.email({
      name: data.name,
      email: data.email,
      password: data.password,
    });

    setIsPending(false);

    if (response.error) {
      toast.error(response.error.message ?? 'Something went wrong.');
      return;
    }

    toast.success('Account created successfully!');
    router.push('/app');
  });

  return <RegisterForm form={form} isPending={isPending} onSubmit={onSubmit} />;
}
