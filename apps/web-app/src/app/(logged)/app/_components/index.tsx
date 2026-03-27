'use client';

import { subject } from '@casl/ability';
import { useAnalytics } from '@taskly/analytics/posthog/client';
import { api } from '@taskly/backend/convex/_generated/api';
import { useMutation, useQuery } from 'convex/react';
import { useCallback, useState } from 'react';
import { toast } from 'sonner';
import { usePermissions } from '~/hooks/use-permissions';
import { DashboardView } from './view';

type FilterValue = 'all' | 'active' | 'completed' | 'starred';

type DashboardProps = {
  userName: string;
};

export function Dashboard({ userName }: DashboardProps) {
  const posthog = useAnalytics();
  const { ability } = usePermissions();
  const [filter, setFilter] = useState<FilterValue>('all');

  const allTodos = useQuery(api.todos.list, { filter: 'all' });
  const filteredTodos = useQuery(api.todos.list, { filter });

  const createTodo = useMutation(api.todos.create);
  const updateTodo = useMutation(api.todos.update);
  const removeTodo = useMutation(api.todos.remove);
  const clearCompletedMutation = useMutation(api.todos.clearCompleted);

  const completedCount = allTodos?.filter((t) => t.completed).length ?? 0;
  const activeCount = allTodos?.filter((t) => !t.completed).length ?? 0;
  const starredCount = allTodos?.filter((t) => t.starred).length ?? 0;
  const totalCount = allTodos?.length ?? 0;

  const canCreate = ability?.can('create', 'Todo') ?? false;
  const canUpdate = ability?.can('update', 'Todo') ?? false;

  const handleAddTask = useCallback(
    async (title: string) => {
      if (!canCreate) {
        toast.error('You do not have permission to create tasks');
        return;
      }
      try {
        await createTodo({ title });
        posthog.capture('task_created', { title });
        toast.success('Task added');
      } catch {
        toast.error('Failed to add task');
      }
    },
    [createTodo, posthog, canCreate]
  );

  const handleToggleCompleted = useCallback(
    async (id: string) => {
      const todo = allTodos?.find((t) => t._id === id);
      if (!todo) {
        return;
      }

      try {
        await updateTodo({
          id: todo._id,
          completed: !todo.completed,
        });
        posthog.capture('task_completed', {
          title: todo.title,
          completed: !todo.completed,
        });
      } catch {
        toast.error('Failed to update task');
      }
    },
    [allTodos, updateTodo, posthog]
  );

  const handleToggleStarred = useCallback(
    async (id: string) => {
      const todo = allTodos?.find((t) => t._id === id);
      if (!todo) {
        return;
      }

      try {
        await updateTodo({
          id: todo._id,
          starred: !todo.starred,
        });
      } catch {
        toast.error('Failed to update task');
      }
    },
    [allTodos, updateTodo]
  );

  const handleDelete = useCallback(
    async (id: string) => {
      const todo = allTodos?.find((t) => t._id === id);
      if (!todo) {
        return;
      }

      if (!ability?.can('delete', subject('Todo', todo))) {
        toast.error('You do not have permission to delete this task');
        return;
      }

      try {
        await removeTodo({ id: todo._id });
        posthog.capture('task_deleted', { title: todo.title });
        toast.success('Task deleted');
      } catch {
        toast.error('Failed to delete task');
      }
    },
    [allTodos, removeTodo, posthog, ability]
  );

  const handleClearCompleted = useCallback(async () => {
    try {
      const result = await clearCompletedMutation({});
      toast.success(`Cleared ${result.deleted} completed task(s)`);
    } catch {
      toast.error('Failed to clear completed tasks');
    }
  }, [clearCompletedMutation]);

  return (
    <DashboardView
      activeCount={activeCount}
      canCreate={canCreate}
      canDelete={ability?.can('delete', 'Todo') ?? false}
      canUpdate={canUpdate}
      completedCount={completedCount}
      filter={filter}
      isLoading={allTodos === undefined}
      onAddTask={handleAddTask}
      onClearCompleted={handleClearCompleted}
      onDelete={handleDelete}
      onFilterChange={setFilter}
      onToggleCompleted={handleToggleCompleted}
      onToggleStarred={handleToggleStarred}
      starredCount={starredCount}
      todos={filteredTodos ?? []}
      totalCount={totalCount}
      userName={userName}
    />
  );
}
