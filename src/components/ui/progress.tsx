'use client';

import { cn } from '@/lib/utils';

interface ProgressProps {
  value: number;
  className?: string;
  indicatorClassName?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function Progress({ value, className, indicatorClassName, showLabel, size = 'md' }: ProgressProps) {
  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className="relative">
      <div className={cn('w-full bg-secondary rounded-full overflow-hidden', heights[size], className)}>
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-primary to-emerald-400',
            indicatorClassName
          )}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && (
        <span className="absolute -top-6 right-0 text-xs font-medium text-muted-foreground">
          {Math.round(clamped)}%
        </span>
      )}
    </div>
  );
}
