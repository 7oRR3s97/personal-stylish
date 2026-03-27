import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  todos: defineTable({
    userId: v.string(),
    title: v.string(),
    completed: v.boolean(),
    starred: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index('by_userId', ['userId'])
    .index('by_userId_completed', ['userId', 'completed'])
    .index('by_userId_starred', ['userId', 'starred']),
});
