import './polyfills';
import type { RunMutationCtx } from '@convex-dev/better-auth/utils';
import { Resend } from '@convex-dev/resend';
import { render } from '@react-email/components';
import ResetPasswordEmail from '@taskly/email/templates/auth/reset-password';
import VerifyEmail from '@taskly/email/templates/auth/verify-email';
import VerifyOTP from '@taskly/email/templates/auth/verify-otp';
import { components } from './_generated/api';
import type { DataModel } from './_generated/dataModel';

export const resend: Resend = new Resend(components.resend, {
  testMode: false,
});

export const sendVerificationEmail = async (
  ctx: RunMutationCtx<DataModel>,
  {
    email,
    url,
    token,
    sendVerificationEmailMethod,
  }: {
    email: string;
    url?: string;
    token?: string;
    sendVerificationEmailMethod: 'token' | 'link';
  }
) => {
  await resend.sendEmail(ctx, {
    from: 'Taskly <noreply@taskly.dev>',
    to: email,
    subject: 'Verify your email address',
    html: await render(
      VerifyEmail({ url, token, sendVerificationEmailMethod })
    ),
  });
};

export const sendTwoFactorTokenEmail = async (
  ctx: RunMutationCtx<DataModel>,
  {
    email,
    token,
  }: {
    email: string;
    token: string;
  }
) => {
  await resend.sendEmail(ctx, {
    from: 'Taskly <noreply@taskly.dev>',
    to: email,
    subject: 'Verify your email address',
    html: await render(VerifyOTP({ token })),
  });
};

export const sendResetPasswordEmail = async (
  ctx: RunMutationCtx<DataModel>,
  {
    email,
    url,
    token,
    resetPasswordMethod,
  }: {
    email: string;
    url?: string;
    token?: string;
    resetPasswordMethod: 'token' | 'link';
  }
) => {
  await resend.sendEmail(ctx, {
    from: 'Taskly <noreply@taskly.dev>',
    to: email,
    subject: 'Reset your password',
    html: await render(
      ResetPasswordEmail({
        url,
        token,
        resetPasswordMethod,
      })
    ),
  });
};
