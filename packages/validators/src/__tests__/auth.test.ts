import { describe, expect, it } from 'vitest';
import {
  LoginSchema,
  NewPasswordSchema,
  RegisterSchema,
  ResetPasswordSchema,
} from '../auth';

describe('LoginSchema', () => {
  it('should accept valid login credentials', () => {
    const result = LoginSchema.safeParse({
      email: 'user@example.com',
      password: 'password123',
    });

    expect(result.success).toBe(true);
  });

  it('should reject an invalid email format', () => {
    const result = LoginSchema.safeParse({
      email: 'not-an-email',
      password: 'password123',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Please enter a valid email address'
      );
    }
  });

  it('should reject an empty email', () => {
    const result = LoginSchema.safeParse({
      email: '',
      password: 'password123',
    });

    expect(result.success).toBe(false);
  });

  it('should reject a password shorter than 6 characters', () => {
    const result = LoginSchema.safeParse({
      email: 'user@example.com',
      password: '12345',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Password must be at least 6 characters'
      );
    }
  });

  it('should reject an empty password', () => {
    const result = LoginSchema.safeParse({
      email: 'user@example.com',
      password: '',
    });

    expect(result.success).toBe(false);
  });

  it('should accept a password with exactly 6 characters', () => {
    const result = LoginSchema.safeParse({
      email: 'user@example.com',
      password: '123456',
    });

    expect(result.success).toBe(true);
  });

  it('should reject missing email field', () => {
    const result = LoginSchema.safeParse({
      password: 'password123',
    });

    expect(result.success).toBe(false);
  });

  it('should reject missing password field', () => {
    const result = LoginSchema.safeParse({
      email: 'user@example.com',
    });

    expect(result.success).toBe(false);
  });

  it('should reject null values', () => {
    const result = LoginSchema.safeParse({
      email: null,
      password: null,
    });

    expect(result.success).toBe(false);
  });

  it('should reject numeric values for email', () => {
    const result = LoginSchema.safeParse({
      email: 12_345,
      password: 'password123',
    });

    expect(result.success).toBe(false);
  });
});

describe('RegisterSchema', () => {
  it('should accept valid registration data', () => {
    const result = RegisterSchema.safeParse({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
    });

    expect(result.success).toBe(true);
  });

  it('should reject a name shorter than 2 characters', () => {
    const result = RegisterSchema.safeParse({
      name: 'J',
      email: 'john@example.com',
      password: 'password123',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Name must be at least 2 characters'
      );
    }
  });

  it('should accept a name with exactly 2 characters', () => {
    const result = RegisterSchema.safeParse({
      name: 'Jo',
      email: 'john@example.com',
      password: 'password123',
    });

    expect(result.success).toBe(true);
  });

  it('should reject an empty name', () => {
    const result = RegisterSchema.safeParse({
      name: '',
      email: 'john@example.com',
      password: 'password123',
    });

    expect(result.success).toBe(false);
  });

  it('should reject an invalid email', () => {
    const result = RegisterSchema.safeParse({
      name: 'John Doe',
      email: 'invalid',
      password: 'password123',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Please enter a valid email address'
      );
    }
  });

  it('should reject a short password', () => {
    const result = RegisterSchema.safeParse({
      name: 'John Doe',
      email: 'john@example.com',
      password: '123',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Password must be at least 6 characters'
      );
    }
  });

  it('should reject missing name field', () => {
    const result = RegisterSchema.safeParse({
      email: 'john@example.com',
      password: 'password123',
    });

    expect(result.success).toBe(false);
  });

  it('should report multiple validation errors at once', () => {
    const result = RegisterSchema.safeParse({
      name: '',
      email: 'invalid',
      password: '1',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.length).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('ResetPasswordSchema', () => {
  it('should accept a valid email', () => {
    const result = ResetPasswordSchema.safeParse({
      email: 'user@example.com',
    });

    expect(result.success).toBe(true);
  });

  it('should reject an invalid email', () => {
    const result = ResetPasswordSchema.safeParse({
      email: 'not-valid',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Please enter a valid email address'
      );
    }
  });

  it('should reject an empty email', () => {
    const result = ResetPasswordSchema.safeParse({
      email: '',
    });

    expect(result.success).toBe(false);
  });

  it('should reject missing email field', () => {
    const result = ResetPasswordSchema.safeParse({});

    expect(result.success).toBe(false);
  });
});

describe('NewPasswordSchema', () => {
  it('should accept matching passwords with valid length', () => {
    const result = NewPasswordSchema.safeParse({
      password: 'newpassword123',
      confirmPassword: 'newpassword123',
    });

    expect(result.success).toBe(true);
  });

  it('should reject when passwords do not match', () => {
    const result = NewPasswordSchema.safeParse({
      password: 'password123',
      confirmPassword: 'different456',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const confirmError = result.error.issues.find((issue) =>
        issue.path.includes('confirmPassword')
      );
      expect(confirmError?.message).toBe('Passwords do not match');
    }
  });

  it('should reject a password shorter than 6 characters', () => {
    const result = NewPasswordSchema.safeParse({
      password: '12345',
      confirmPassword: '12345',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Password must be at least 6 characters'
      );
    }
  });

  it('should accept passwords with exactly 6 characters', () => {
    const result = NewPasswordSchema.safeParse({
      password: '123456',
      confirmPassword: '123456',
    });

    expect(result.success).toBe(true);
  });

  it('should reject missing confirmPassword field', () => {
    const result = NewPasswordSchema.safeParse({
      password: 'password123',
    });

    expect(result.success).toBe(false);
  });

  it('should reject empty passwords', () => {
    const result = NewPasswordSchema.safeParse({
      password: '',
      confirmPassword: '',
    });

    expect(result.success).toBe(false);
  });
});
