import { Input as InputPrimitive } from '@base-ui/react/input';
import { cn } from '@taskly/ui/lib/utils';
import type * as React from 'react';

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <InputPrimitive
      className={cn(
        'h-9 w-full min-w-0 rounded-lg border border-border/60 bg-muted/30 px-3 py-1.5 text-base outline-none transition-all placeholder:text-muted-foreground/50 hover:border-border focus-visible:border-primary/50 focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-primary/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 md:text-sm file:inline-flex file:h-6 file:border-0 file:bg-transparent file:font-medium file:text-foreground file:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 dark:disabled:bg-input/80',
        className
      )}
      data-slot="input"
      type={type}
      {...props}
    />
  );
}

export { Input };
