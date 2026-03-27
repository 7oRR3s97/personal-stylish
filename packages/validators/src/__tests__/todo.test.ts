import { describe, expect, it } from 'vitest';
import { CreateTodoSchema, UpdateTodoSchema } from '../todo';

describe('CreateTodoSchema', () => {
  it('should accept a valid title', () => {
    const result = CreateTodoSchema.safeParse({
      title: 'Buy groceries',
    });

    expect(result.success).toBe(true);
  });

  it('should reject an empty title', () => {
    const result = CreateTodoSchema.safeParse({
      title: '',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Title is required');
    }
  });

  it('should reject a missing title field', () => {
    const result = CreateTodoSchema.safeParse({});

    expect(result.success).toBe(false);
  });

  it('should reject a title exceeding 200 characters', () => {
    const result = CreateTodoSchema.safeParse({
      title: 'a'.repeat(201),
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Title must be at most 200 characters'
      );
    }
  });

  it('should accept a title with exactly 200 characters', () => {
    const result = CreateTodoSchema.safeParse({
      title: 'a'.repeat(200),
    });

    expect(result.success).toBe(true);
  });

  it('should accept a title with exactly 1 character', () => {
    const result = CreateTodoSchema.safeParse({
      title: 'a',
    });

    expect(result.success).toBe(true);
  });

  it('should reject a null title', () => {
    const result = CreateTodoSchema.safeParse({
      title: null,
    });

    expect(result.success).toBe(false);
  });

  it('should reject a numeric title', () => {
    const result = CreateTodoSchema.safeParse({
      title: 12_345,
    });

    expect(result.success).toBe(false);
  });

  it('should accept a title with special characters', () => {
    const result = CreateTodoSchema.safeParse({
      title: 'Buy groceries! @store #urgent',
    });

    expect(result.success).toBe(true);
  });

  it('should accept a title with unicode characters', () => {
    const result = CreateTodoSchema.safeParse({
      title: 'Comprar comida en el mercado',
    });

    expect(result.success).toBe(true);
  });
});

describe('UpdateTodoSchema', () => {
  it('should accept a valid title update', () => {
    const result = UpdateTodoSchema.safeParse({
      title: 'Updated title',
    });

    expect(result.success).toBe(true);
  });

  it('should accept a completed status update', () => {
    const result = UpdateTodoSchema.safeParse({
      completed: true,
    });

    expect(result.success).toBe(true);
  });

  it('should accept a starred status update', () => {
    const result = UpdateTodoSchema.safeParse({
      starred: true,
    });

    expect(result.success).toBe(true);
  });

  it('should accept updating all fields at once', () => {
    const result = UpdateTodoSchema.safeParse({
      title: 'New title',
      completed: true,
      starred: false,
    });

    expect(result.success).toBe(true);
  });

  it('should accept an empty object since all fields are optional', () => {
    const result = UpdateTodoSchema.safeParse({});

    expect(result.success).toBe(true);
  });

  it('should reject an empty title string when provided', () => {
    const result = UpdateTodoSchema.safeParse({
      title: '',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Title is required');
    }
  });

  it('should reject a title exceeding 200 characters', () => {
    const result = UpdateTodoSchema.safeParse({
      title: 'a'.repeat(201),
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Title must be at most 200 characters'
      );
    }
  });

  it('should reject non-boolean completed value', () => {
    const result = UpdateTodoSchema.safeParse({
      completed: 'yes',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Completed must be a boolean value'
      );
    }
  });

  it('should reject non-boolean starred value', () => {
    const result = UpdateTodoSchema.safeParse({
      starred: 'yes',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Starred must be a boolean value'
      );
    }
  });

  it('should accept completed as false', () => {
    const result = UpdateTodoSchema.safeParse({
      completed: false,
    });

    expect(result.success).toBe(true);
  });

  it('should reject null for completed', () => {
    const result = UpdateTodoSchema.safeParse({
      completed: null,
    });

    expect(result.success).toBe(false);
  });

  it('should reject numeric values for title', () => {
    const result = UpdateTodoSchema.safeParse({
      title: 42,
    });

    expect(result.success).toBe(false);
  });

  it('should accept a title with exactly 200 characters', () => {
    const result = UpdateTodoSchema.safeParse({
      title: 'b'.repeat(200),
    });

    expect(result.success).toBe(true);
  });
});
