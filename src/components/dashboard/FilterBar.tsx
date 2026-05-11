'use client';

import { RotateCcw, CalendarRange } from 'lucide-react';
import { MultiSelect } from '@/components/ui/MultiSelect';
import type { FilterState, Priority, Category, Team, Status } from '@/types/ticket';
import { ALL_PRIORITIES, ALL_STATUSES, ALL_CATEGORIES, ALL_TEAMS } from '@/types/ticket';
import { cn } from '@/lib/utils';

interface FilterBarProps {
  filters: FilterState;
  updateFilters: (partial: Partial<FilterState>) => void;
  resetFilters: () => void;
  isFiltered: boolean;
}

export function FilterBar({ filters, updateFilters, resetFilters, isFiltered }: FilterBarProps) {
  return (
    <div className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/80">
      <div className="flex items-center gap-2 px-6 py-2 flex-wrap">
        {/* Date Range */}
        <div className="flex items-center gap-1.5">
          <CalendarRange size={12} strokeWidth={1.5} className="text-neutral-400 dark:text-neutral-600" />
          <input
            type="date"
            value={filters.dateFrom}
            onChange={e => updateFilters({ dateFrom: e.target.value })}
            className={cn(
              'h-7 px-2 text-xs font-mono border',
              'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700',
              'text-neutral-700 dark:text-neutral-300',
              'hover:border-neutral-400 dark:hover:border-neutral-500 transition-colors',
              '[color-scheme:light] dark:[color-scheme:dark]'
            )}
          />
          <span className="text-xs font-mono text-neutral-400">→</span>
          <input
            type="date"
            value={filters.dateTo}
            onChange={e => updateFilters({ dateTo: e.target.value })}
            className={cn(
              'h-7 px-2 text-xs font-mono border',
              'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700',
              'text-neutral-700 dark:text-neutral-300',
              'hover:border-neutral-400 dark:hover:border-neutral-500 transition-colors',
              '[color-scheme:light] dark:[color-scheme:dark]'
            )}
          />
        </div>

        <div className="w-px h-5 bg-neutral-200 dark:bg-neutral-800 mx-1" />

        <MultiSelect<Priority>
          label="Priority"
          options={ALL_PRIORITIES}
          selected={filters.priorities}
          onChange={vals => updateFilters({ priorities: vals })}
        />
        <MultiSelect<Category>
          label="Category"
          options={ALL_CATEGORIES}
          selected={filters.categories}
          onChange={vals => updateFilters({ categories: vals })}
        />
        <MultiSelect<Team>
          label="Team"
          options={ALL_TEAMS}
          selected={filters.teams}
          onChange={vals => updateFilters({ teams: vals })}
        />
        <MultiSelect<Status>
          label="Status"
          options={ALL_STATUSES}
          selected={filters.statuses}
          onChange={vals => updateFilters({ statuses: vals })}
        />

        {isFiltered && (
          <>
            <div className="w-px h-5 bg-neutral-200 dark:bg-neutral-800 mx-1" />
            <button
              onClick={resetFilters}
              className="flex items-center gap-1.5 h-7 px-2.5 text-xs font-mono text-neutral-400 dark:text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-200 border border-transparent hover:border-neutral-200 dark:hover:border-neutral-700 transition-colors"
            >
              <RotateCcw size={10} strokeWidth={2} />
              Reset
            </button>
          </>
        )}
      </div>
    </div>
  );
}
