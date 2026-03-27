import { subject } from '@casl/ability';
import type { Role, UserData } from '@taskly/permissions';
import { getUserPermissions } from '@taskly/permissions';
import { v } from 'convex/values';
import type { QueryCtx } from './_generated/server';
import { mutation, query } from './_generated/server';
import { authComponent } from './betterAuth/auth';

// ─── Helpers ────────────────────────────────────────────────────────

/**
 * Retrieves the authenticated user from Better Auth and maps it
 * to the UserData shape expected by @taskly/permissions.
 * Throws if no session / user is found.
 */
const getAuthenticatedUser = async (ctx: QueryCtx): Promise<UserData> => {
  const authUser = await authComponent.getAuthUser(ctx);

  if (!authUser) {
    throw new Error('Not authenticated');
  }

  return {
    _id: authUser._id,
    name: authUser.name ?? undefined,
    email: authUser.email,
    role: (authUser.role ?? 'MEMBER') as Role,
  };
};

// ─── Queries ────────────────────────────────────────────────────────

/**
 * List todos for the authenticated user.
 *
 * Optional filter: "all" (default) | "active" | "completed" | "starred"
 */
export const list = query({
  args: {
    filter: v.optional(
      v.union(
        v.literal('all'),
        v.literal('active'),
        v.literal('completed'),
        v.literal('starred')
      )
    ),
  },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);
    const ability = getUserPermissions(user);

    if (!ability.can('read', 'Todo')) {
      throw new Error('Forbidden: you do not have permission to read todos');
    }

    const filter = args.filter ?? 'all';

    // Use the most specific index for each filter
    switch (filter) {
      case 'completed': {
        return ctx.db
          .query('todos')
          .withIndex('by_userId_completed', (q) =>
            q.eq('userId', user._id).eq('completed', true)
          )
          .order('desc')
          .collect();
      }
      case 'active': {
        return ctx.db
          .query('todos')
          .withIndex('by_userId_completed', (q) =>
            q.eq('userId', user._id).eq('completed', false)
          )
          .order('desc')
          .collect();
      }
      case 'starred': {
        return ctx.db
          .query('todos')
          .withIndex('by_userId_starred', (q) =>
            q.eq('userId', user._id).eq('starred', true)
          )
          .order('desc')
          .collect();
      }
      default: {
        // "all"
        return ctx.db
          .query('todos')
          .withIndex('by_userId', (q) => q.eq('userId', user._id))
          .order('desc')
          .collect();
      }
    }
  },
});

// ─── Mutations ──────────────────────────────────────────────────────

/**
 * Create a new todo for the authenticated user.
 */
export const create = mutation({
  args: {
    title: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);
    const ability = getUserPermissions(user);

    if (!ability.can('create', 'Todo')) {
      throw new Error('Forbidden: you do not have permission to create todos');
    }

    const now = Date.now();

    return ctx.db.insert('todos', {
      userId: user._id,
      title: args.title,
      completed: false,
      starred: false,
      createdAt: now,
      updatedAt: now,
    });
  },
});

/**
 * Update an existing todo (title, completed, starred).
 * Validates ownership via CASL — ADMIN can update any, MEMBER only their own.
 */
export const update = mutation({
  args: {
    id: v.id('todos'),
    title: v.optional(v.string()),
    completed: v.optional(v.boolean()),
    starred: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);
    const ability = getUserPermissions(user);

    const todo = await ctx.db.get(args.id);
    if (!todo) {
      throw new Error('Todo not found');
    }

    // CASL subject-level check (MEMBER rule uses { userId: { $eq: user._id } })
    if (!ability.can('update', subject('Todo', todo))) {
      throw new Error(
        'Forbidden: you do not have permission to update this todo'
      );
    }

    const { id, ...updates } = args;

    return ctx.db.patch(id, {
      ...updates,
      updatedAt: Date.now(),
    });
  },
});

/**
 * Delete a single todo.
 * Validates ownership via CASL — ADMIN can delete any, MEMBER only their own.
 */
export const remove = mutation({
  args: {
    id: v.id('todos'),
  },
  handler: async (ctx, args) => {
    const user = await getAuthenticatedUser(ctx);
    const ability = getUserPermissions(user);

    const todo = await ctx.db.get(args.id);
    if (!todo) {
      throw new Error('Todo not found');
    }

    if (!ability.can('delete', subject('Todo', todo))) {
      throw new Error(
        'Forbidden: you do not have permission to delete this todo'
      );
    }

    return ctx.db.delete(args.id);
  },
});

/**
 * Delete all completed todos for the authenticated user.
 */
export const clearCompleted = mutation({
  args: {},
  handler: async (ctx) => {
    const user = await getAuthenticatedUser(ctx);
    const ability = getUserPermissions(user);

    if (!ability.can('delete', 'Todo')) {
      throw new Error('Forbidden: you do not have permission to delete todos');
    }

    const completedTodos = await ctx.db
      .query('todos')
      .withIndex('by_userId_completed', (q) =>
        q.eq('userId', user._id).eq('completed', true)
      )
      .collect();

    for (const todo of completedTodos) {
      await ctx.db.delete(todo._id);
    }

    return { deleted: completedTodos.length };
  },
});
