import {
  Body,
  Container,
  Head,
  Html,
  Img,
  Link,
  Preview,
  Text,
} from '@react-email/components';
import React from 'react';

export type BaseEmailProps = {
  children: React.ReactNode;
  previewText: string;
  footerLinks?: Array<{ text: string; href: string }>;
  footerText?: string;
  brandName?: string;
  brandTagline?: string;
  brandLogoUrl?: string;
};

const fontFamily =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif";

export const styles = {
  main: {
    backgroundColor: '#ffffff',
  },
  container: {
    paddingLeft: '12px',
    paddingRight: '12px',
    margin: '0 auto',
  },
  h1: {
    color: '#1a1a2e',
    fontFamily,
    fontSize: '24px',
    fontWeight: 'bold',
    margin: '40px 0',
    padding: '0',
  },
  link: {
    color: '#6C63FF',
    fontFamily,
    fontSize: '14px',
    textDecoration: 'underline',
  },
  text: {
    color: '#333',
    fontFamily,
    fontSize: '14px',
    margin: '24px 0',
  },
  footer: {
    color: '#898989',
    fontFamily,
    fontSize: '12px',
    lineHeight: '22px',
    marginTop: '12px',
    marginBottom: '24px',
  },
  code: {
    display: 'inline-block',
    padding: '16px 4.5%',
    width: '90.5%',
    backgroundColor: '#f4f4f4',
    borderRadius: '5px',
    border: '1px solid #eee',
    color: '#333',
  },
  button: {
    backgroundColor: '#6C63FF',
    borderRadius: '8px',
    color: '#ffffff',
    fontFamily,
    fontSize: '14px',
    fontWeight: '600',
    textDecoration: 'none',
    textAlign: 'center' as const,
    display: 'block',
    padding: '12px 24px',
    margin: '24px 0',
  },
};

export function BaseEmail({
  children,
  previewText,
  footerLinks = [],
  footerText,
  brandName = 'Taskly',
  brandTagline = 'Your tasks, organized and simple',
  brandLogoUrl,
}: BaseEmailProps) {
  return (
    <Html>
      <Head />
      <Body style={styles.main}>
        <Preview>{previewText}</Preview>
        <Container style={styles.container}>
          {children}

          {brandLogoUrl && (
            <Img
              alt={`${brandName} Logo`}
              height="32"
              src={brandLogoUrl}
              width="32"
            />
          )}

          <Text style={styles.footer}>
            {footerLinks.map((link, i) => (
              <React.Fragment key={link.href}>
                <Link
                  href={link.href}
                  style={{ ...styles.link, color: '#898989' }}
                  target="_blank"
                >
                  {link.text}
                </Link>
                {i < footerLinks.length - 1 && ' \u2022 '}
              </React.Fragment>
            ))}
            {footerLinks.length > 0 && <br />}
            {footerText || (
              <>
                {brandName}, {brandTagline.toLowerCase()}
              </>
            )}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
