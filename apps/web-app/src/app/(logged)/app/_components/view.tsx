'use client';

import { Button } from '@taskly/ui/components/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@taskly/ui/components/dialog';
import { cn } from '@taskly/ui/lib/utils';
import { getFirstName } from '@taskly/utils';
import { Moon, Sun, Sunrise } from 'lucide-react';
import { useState } from 'react';
import { AddTaskInput } from './add-task-input';
import { FilterTabs } from './filter-tabs';
import { TaskList } from './task-list';

type FilterValue = 'all' | 'active' | 'completed' | 'starred';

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

type DashboardViewProps = {
  userName: string;
  todos: TodoItem[];
  filter: FilterValue;
  totalCount: number;
  activeCount: number;
  completedCount: number;
  starredCount: number;
  isLoading: boolean;
  canCreate: boolean;
  canUpdate: boolean;
  canDelete: boolean;
  onAddTask: (title: string) => Promise<void>;
  onToggleCompleted: (id: string) => Promise<void>;
  onToggleStarred: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onFilterChange: (filter: FilterValue) => void;
  onClearCompleted: () => Promise<void>;
};

const MORNING_HOUR_LIMIT = 12;
const AFTERNOON_HOUR_LIMIT = 18;

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < MORNING_HOUR_LIMIT) {
    return { text: 'Good morning', Icon: Sunrise };
  }
  if (hour < AFTERNOON_HOUR_LIMIT) {
    return { text: 'Good afternoon', Icon: Sun };
  }
  return { text: 'Good evening', Icon: Moon };
}

function ProgressRing({
  completed,
  total,
}: {
  completed: number;
  total: number;
}) {
  const RADIUS = 40;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
  const progress = total > 0 ? completed / total : 0;
  const offset = CIRCUMFERENCE - progress * CIRCUMFERENCE;

  return (
    <div className="relative flex items-center justify-center">
      <svg
        aria-label={`${completed} of ${total} tasks completed`}
        className="-rotate-90 size-28"
        role="img"
        viewBox="0 0 100 100"
      >
        <circle
          className="fill-none stroke-muted/50"
          cx="50"
          cy="50"
          r={RADIUS}
          strokeWidth="6"
        />
        <circle
          className={cn(
            'fill-none transition-all duration-700 ease-out',
            progress === 1 ? 'stroke-green-500' : 'stroke-primary'
          )}
          cx="50"
          cy="50"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          strokeLinecap="round"
          strokeWidth="6"
          style={{ filter: progress === 1 ? 'drop-shadow(0 0 6px rgb(34 197 94 / 0.4))' : 'drop-shadow(0 0 4px oklch(0.6 0.25 300 / 0.3))' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className={cn(
          'font-bold text-xl tabular-nums',
          progress === 1 ? 'text-green-500' : 'text-foreground'
        )}>
          {completed}/{total}
        </span>
        <span className={cn(
          'text-xs font-medium',
          progress === 1 ? 'text-green-500' : 'text-muted-foreground'
        )}>
          {progress === 1 && total > 0 ? 'all done!' : 'done'}
        </span>
      </div>
    </div>
  );
}

export function DashboardView({
  userName,
  todos,
  filter,
  totalCount,
  activeCount,
  completedCount,
  starredCount,
  isLoading,
  canCreate,
  canUpdate,
  canDelete,
  onAddTask,
  onToggleCompleted,
  onToggleStarred,
  onDelete,
  onFilterChange,
  onClearCompleted,
}: DashboardViewProps) {
  const greeting = getGreeting();
  const firstName = getFirstName(userName);
  const [isClearDialogOpen, setIsClearDialogOpen] = useState(false);

  const handleConfirmClear = async () => {
    await onClearCompleted();
    setIsClearDialogOpen(false);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      {/* Greeting section */}
      <section aria-label="Welcome greeting" className="mb-10">
        <div className="flex items-center gap-2 text-muted-foreground">
          <greeting.Icon aria-hidden="true" className="size-5" />
          <span className="text-sm font-medium">{greeting.text}</span>
        </div>
        <h1 className="mt-2 font-bold text-3xl tracking-tight">
          <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            {firstName ? `${firstName}'s` : 'My'}
          </span>{' '}
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Tasks
          </span>
        </h1>
      </section>

      {/* Progress section */}
      <section
        aria-label="Task progress"
        className="mb-10 flex items-center justify-between rounded-2xl bg-card/50 border border-border/50 p-6 shadow-sm"
      >
        <div>
          <p className="text-muted-foreground text-sm font-medium">
            <span className="text-foreground text-lg font-bold tabular-nums">{completedCount}</span>
            <span className="text-muted-foreground">/{totalCount} completed</span>
          </p>
          {completedCount > 0 && canDelete && (
            <Dialog
              onOpenChange={setIsClearDialogOpen}
              open={isClearDialogOpen}
            >
              <DialogTrigger
                render={<Button className="mt-3 text-destructive/80 hover:text-destructive hover:bg-destructive/10 transition-colors duration-200" size="sm" variant="ghost" />}
              >
                Clear done
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Clear completed tasks?</DialogTitle>
                  <DialogDescription>
                    This will permanently delete all {completedCount} completed
                    task(s). This action cannot be undone.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button
                    onClick={() => setIsClearDialogOpen(false)}
                    variant="outline"
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleConfirmClear} variant="destructive">
                    Clear {completedCount} task(s)
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </div>
        <ProgressRing completed={completedCount} total={totalCount} />
      </section>

      {/* Add task input */}
      <section aria-label="Add new task" className="mb-8">
        <AddTaskInput disabled={!canCreate} onAddTask={onAddTask} />
      </section>

      {/* Filter tabs */}
      <section aria-label="Task filters" className="mb-8">
        <FilterTabs
          activeCount={activeCount}
          completedCount={completedCount}
          filter={filter}
          onFilterChange={onFilterChange}
          starredCount={starredCount}
          totalCount={totalCount}
        />
      </section>

      {/* Task list */}
      <section aria-label="Task list">
        <TaskList
          activeCount={activeCount}
          canDelete={canDelete}
          canUpdate={canUpdate}
          isLoading={isLoading}
          onDelete={onDelete}
          onToggleCompleted={onToggleCompleted}
          onToggleStarred={onToggleStarred}
          todos={todos}
        />
      </section>
    </div>
  );
}
