import { Heading, Text } from '@react-email/components';
// biome-ignore lint/correctness/noUnusedImports: React is needed for JSX
import React from 'react';
import { BaseEmail, styles } from '../base-email';

type VerifyOTPProps = {
  token: string;
  brandName?: string;
  brandTagline?: string;
  brandLogoUrl?: string;
};

export default function VerifyOTP({
  token,
  brandName,
  brandTagline,
  brandLogoUrl,
}: VerifyOTPProps) {
  return (
    <BaseEmail
      brandLogoUrl={brandLogoUrl}
      brandName={brandName}
      brandTagline={brandTagline}
      previewText="Your verification code"
    >
      <Heading style={styles.h1}>Verify your email</Heading>
      <Text style={styles.text}>
        Enter this verification code to verify your email address:
      </Text>
      <code style={styles.code}>{token}</code>
      <Text
        style={{
          ...styles.text,
          color: '#ababab',
          marginTop: '14px',
          marginBottom: '16px',
        }}
      >
        If you didn&apos;t create an account, you can safely ignore this email.
      </Text>
    </BaseEmail>
  );
}
