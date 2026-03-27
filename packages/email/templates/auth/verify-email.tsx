import { Heading, Link, Text } from '@react-email/components';
// biome-ignore lint/correctness/noUnusedImports: React is needed for JSX
import React from 'react';
import { BaseEmail, styles } from '../base-email';

type VerifyEmailProps = {
  url?: string;
  token?: string;
  sendVerificationEmailMethod: 'token' | 'link';
  brandName?: string;
  brandTagline?: string;
  brandLogoUrl?: string;
};

export default function VerifyEmail({
  url,
  token,
  sendVerificationEmailMethod,
  brandName,
  brandTagline,
  brandLogoUrl,
}: VerifyEmailProps) {
  const renderVerifyContent = () => {
    if (sendVerificationEmailMethod === 'link') {
      return (
        <Link
          href={url}
          style={{
            ...styles.link,
            display: 'block',
            marginBottom: '16px',
          }}
          target="_blank"
        >
          Click here to verify your email address
        </Link>
      );
    }

    if (sendVerificationEmailMethod === 'token') {
      return (
        <Text
          style={{
            ...styles.text,
            fontFamily: 'monospace',
            fontSize: '18px',
            fontWeight: 'bold',
            textAlign: 'center',
            padding: '12px',
            backgroundColor: '#f5f5f5',
            borderRadius: '4px',
            marginBottom: '16px',
          }}
        >
          {token}
        </Text>
      );
    }

    return null;
  };

  return (
    <BaseEmail
      brandLogoUrl={brandLogoUrl}
      brandName={brandName}
      brandTagline={brandTagline}
      previewText="Verify your email address"
    >
      <Heading style={styles.h1}>Verify your email</Heading>

      {renderVerifyContent()}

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
