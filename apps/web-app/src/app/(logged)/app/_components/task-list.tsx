'use client';

import { Button } from '@taskly/ui/components/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@taskly/ui/components/tooltip';
import { cn } from '@taskly/ui/lib/utils';
import { CheckCircle2, Circle, Star, Trash2 } from 'lucide-react';

type TodoItem = {
  _id: string;
  _creationTime: number;
  userId: string;
  title: string;
  completed: boolean;
  starred: boolean;
  createdAt: number;
  updatedAt: number;
};

type TaskListProps = {
  todos: TodoItem[];
  activeCount: number;
  isLoading: boolean;
  canUpdate: boolean;
  canDelete: boolean;
  onToggleCompleted: (id: string) => Promise<void>;
  onToggleStarred: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
};

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-5 flex size-18 items-center justify-center rounded-2xl bg-gradient-to-br from-muted to-muted/60 shadow-sm">
        <CheckCircle2
          aria-hidden="true"
          className="size-8 text-muted-foreground/70"
        />
      </div>
      <h3 className="mb-2 font-semibold text-foreground text-lg">
        No tasks yet. Add one above!
      </h3>
      <p className="text-muted-foreground/70 text-sm">
        Press Enter to quickly add tasks
      </p>
    </div>
  );
}

function LoadingState() {
  return (
    <output
      aria-busy="true"
      aria-label="Loading tasks"
      className="block space-y-3 py-4"
    >
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          className="flex items-center gap-3 rounded-xl border border-border/40 bg-card p-4"
          key={`skeleton-${String(i)}`}
        >
          <div className="size-5 animate-pulse rounded-full bg-muted" />
          <div className="h-4 flex-1 animate-pulse rounded bg-muted" />
        </div>
      ))}
      <span className="sr-only">Loading tasks...</span>
    </output>
  );
}

function TaskRow({
  todo,
  canUpdate,
  canDelete,
  onToggleCompleted,
  onToggleStarred,
  onDelete,
}: {
  todo: TodoItem;
  canUpdate: boolean;
  canDelete: boolean;
  onToggleCompleted: (id: string) => Promise<void>;
  onToggleStarred: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  return (
    <li className="group flex list-none items-center gap-3 rounded-xl border border-border/40 bg-card p-3.5 transition-all duration-200 hover:bg-accent/50 hover:-translate-y-0.5 hover:shadow-md hover:shadow-black/5 hover:border-border/60">
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              aria-label={
                todo.completed ? 'Mark as incomplete' : 'Mark as complete'
              }
              onClick={() => onToggleCompleted(todo._id)}
              size="icon-sm"
              variant="ghost"
            />
          }
        >
          {todo.completed ? (
            <CheckCircle2 aria-hidden="true" className="size-5 text-primary drop-shadow-sm transition-all duration-200" />
          ) : (
            <Circle
              aria-hidden="true"
              className="size-5 text-muted-foreground/40 stroke-[1.5] transition-all duration-200 group-hover:text-primary/50"
            />
          )}
        </TooltipTrigger>
        <TooltipContent>
          {todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
        </TooltipContent>
      </Tooltip>

      <span
        className={cn(
          'flex-1 text-sm transition-colors',
          todo.completed && 'text-muted-foreground line-through'
        )}
      >
        {todo.title}
      </span>

      <div className="flex items-center gap-0.5 opacity-0 transition-all duration-200 focus-within:opacity-100 group-hover:opacity-100">
        {canUpdate && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  aria-label={todo.starred ? 'Remove star' : 'Add star'}
                  onClick={() => onToggleStarred(todo._id)}
                  size="icon-sm"
                  variant="ghost"
                />
              }
            >
              <Star
                aria-hidden="true"
                className={cn(
                  'size-4 transition-all duration-200',
                  todo.starred
                    ? 'fill-yellow-400 text-yellow-400 drop-shadow-sm'
                    : 'text-muted-foreground hover:text-yellow-400'
                )}
              />
            </TooltipTrigger>
            <TooltipContent>
              {todo.starred ? 'Remove star' : 'Add star'}
            </TooltipContent>
          </Tooltip>
        )}

        {canDelete && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  aria-label="Delete task"
                  onClick={() => onDelete(todo._id)}
                  size="icon-sm"
                  variant="ghost"
                />
              }
            >
              <Trash2
                aria-hidden="true"
                className="size-4 text-muted-foreground transition-colors duration-200 hover:text-destructive"
              />
            </TooltipTrigger>
            <TooltipContent>Delete task</TooltipContent>
          </Tooltip>
        )}
      </div>
    </li>
  );
}

export function TaskList({
  todos,
  activeCount,
  isLoading,
  canUpdate,
  canDelete,
  onToggleCompleted,
  onToggleStarred,
  onDelete,
}: TaskListProps) {
  if (isLoading) {
    return <LoadingState />;
  }

  if (todos.length === 0) {
    return <EmptyState />;
  }

  return (
    <div>
      <ul aria-label="Tasks" className="space-y-2.5">
        {todos.map((todo) => (
          <TaskRow
            canDelete={canDelete}
            canUpdate={canUpdate}
            key={todo._id}
            onDelete={onDelete}
            onToggleCompleted={onToggleCompleted}
            onToggleStarred={onToggleStarred}
            todo={todo}
          />
        ))}
      </ul>
      <p
        aria-live="polite"
        className="mt-6 text-center text-muted-foreground/70 text-sm font-medium"
      >
        {activeCount} task{activeCount !== 1 ? 's' : ''} remaining
      </p>
    </div>
  );
}
