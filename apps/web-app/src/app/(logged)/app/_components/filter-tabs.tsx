'use client';

import { Badge } from '@taskly/ui/components/badge';
import { cn } from '@taskly/ui/lib/utils';

type FilterValue = 'all' | 'active' | 'completed' | 'starred';

type FilterTabsProps = {
  filter: FilterValue;
  onFilterChange: (filter: FilterValue) => void;
  totalCount: number;
  activeCount: number;
  completedCount: number;
  starredCount: number;
};

const TABS: { label: string; value: FilterValue }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
  { label: 'Starred', value: 'starred' },
];

const COUNT_KEY_MAP: Record<
  FilterValue,
  'totalCount' | 'activeCount' | 'completedCount' | 'starredCount'
> = {
  all: 'totalCount',
  active: 'activeCount',
  completed: 'completedCount',
  starred: 'starredCount',
};

function getCount(
  value: FilterValue,
  counts: {
    totalCount: number;
    activeCount: number;
    completedCount: number;
    starredCount: number;
  }
): number {
  return counts[COUNT_KEY_MAP[value]];
}

export function FilterTabs({
  filter,
  onFilterChange,
  totalCount,
  activeCount,
  completedCount,
  starredCount,
}: FilterTabsProps) {
  const counts = { totalCount, activeCount, completedCount, starredCount };

  return (
    <div
      aria-label="Filter tasks"
      className="flex flex-wrap gap-2"
      role="tablist"
    >
      {TABS.map((tab) => {
        const isActive = filter === tab.value;
        const count = getCount(tab.value, counts);

        return (
          <button
            aria-selected={isActive}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-medium text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
              isActive
                ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-[1.02]'
                : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground hover:shadow-sm active:scale-95'
            )}
            key={tab.value}
            onClick={() => onFilterChange(tab.value)}
            role="tab"
            type="button"
          >
            {tab.label}
            <Badge
              className={cn(
                'pointer-events-none h-5 min-w-5 justify-center rounded-full px-1.5 text-xs font-semibold transition-colors duration-200',
                isActive
                  ? 'bg-primary-foreground/20 text-primary-foreground'
                  : 'bg-background/80 text-muted-foreground'
              )}
              variant="secondary"
            >
              {count}
            </Badge>
          </button>
        );
      })}
    </div>
  );
}
