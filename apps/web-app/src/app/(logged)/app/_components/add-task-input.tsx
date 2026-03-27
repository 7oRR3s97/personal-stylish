'use client';

import { Button } from '@taskly/ui/components/button';
import { Input } from '@taskly/ui/components/input';
import { ListTodo, Plus } from 'lucide-react';
import { type KeyboardEvent, useCallback, useRef, useState } from 'react';

type AddTaskInputProps = {
  onAddTask: (title: string) => Promise<void>;
  disabled?: boolean;
};

export function AddTaskInput({ onAddTask, disabled }: AddTaskInputProps) {
  const [value, setValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = useCallback(async () => {
    const trimmed = value.trim();
    if (!trimmed || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onAddTask(trimmed);
      setValue('');
      inputRef.current?.focus();
    } finally {
      setIsSubmitting(false);
    }
  }, [value, isSubmitting, onAddTask]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  return (
    <div className="group flex items-center gap-2 rounded-2xl border border-border/50 bg-card p-2.5 shadow-sm transition-all duration-300 focus-within:border-primary/40 focus-within:shadow-md focus-within:shadow-primary/5 hover:border-border hover:shadow-md">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-colors duration-200 group-focus-within:text-primary">
        <ListTodo aria-hidden="true" className="size-5" />
      </div>
      <label className="sr-only" htmlFor="add-task-input">
        Add a new task
      </label>
      <Input
        aria-label="Add a new task"
        className="flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0 placeholder:text-muted-foreground/60"
        disabled={isSubmitting || disabled}
        id="add-task-input"
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Add a new task..."
        ref={inputRef}
        type="text"
        value={value}
      />
      <Button
        aria-label="Add task"
        className="rounded-xl shadow-sm transition-all duration-200 hover:shadow-md hover:scale-105 active:scale-95"
        disabled={!value.trim() || isSubmitting || disabled}
        onClick={handleSubmit}
        size="icon"
      >
        <Plus aria-hidden="true" className="size-4" />
      </Button>
    </div>
  );
}
