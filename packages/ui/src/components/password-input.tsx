'use client';

import { cn } from '@taskly/ui/lib/utils';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Input } from './input';

type PasswordInputProps = Omit<React.ComponentProps<'input'>, 'type'>;

function PasswordInput({ className, ...props }: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <Input
        className={cn('pr-10', className)}
        type={showPassword ? 'text' : 'password'}
        {...props}
      />
      <button
        aria-label={showPassword ? 'Hide password' : 'Show password'}
        className="-translate-y-1/2 absolute top-1/2 right-3 text-muted-foreground transition-colors hover:text-foreground"
        onClick={() => setShowPassword((prev) => !prev)}
        type="button"
      >
        {showPassword ? (
          <EyeOff className="size-4" />
        ) : (
          <Eye className="size-4" />
        )}
      </button>
    </div>
  );
}

export { PasswordInput };
