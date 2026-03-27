import { Heading, Link, Text } from '@react-email/components';
// biome-ignore lint/correctness/noUnusedImports: React is needed for JSX
import React from 'react';
import { BaseEmail, styles } from '../base-email';

type ResetPasswordEmailProps = {
  url?: string;
  token?: string;
  resetPasswordMethod: 'token' | 'link';
  brandName?: string;
  brandTagline?: string;
  brandLogoUrl?: string;
};

export default function ResetPasswordEmail({
  url,
  token,
  resetPasswordMethod,
  brandName,
  brandTagline,
  brandLogoUrl,
}: ResetPasswordEmailProps) {
  const renderResetContent = () => {
    if (resetPasswordMethod === 'link') {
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
          Click here to reset your password
        </Link>
      );
    }

    if (resetPasswordMethod === 'token') {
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
      previewText="Reset your password"
    >
      <Heading style={styles.h1}>Reset Your Password</Heading>

      {renderResetContent()}

      <Text
        style={{
          ...styles.text,
          color: '#ababab',
          marginTop: '14px',
          marginBottom: '16px',
        }}
      >
        If you didn&apos;t request a password reset, you can safely ignore this
        email.
      </Text>
    </BaseEmail>
  );
}
