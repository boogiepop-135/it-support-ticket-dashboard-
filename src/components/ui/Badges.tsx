import { cn } from '@/lib/utils';
import type { Priority, Status, Category } from '@/types/ticket';

// ─── Priority Badge ────────────────────────────────────────────────────────────

const priorityConfig: Record<Priority, { dot: string; label: string }> = {
  'P1 - Critical': { dot: 'bg-rose-500',   label: 'P1' },
  'P2 - High':     { dot: 'bg-orange-400', label: 'P2' },
  'P3 - Medium':   { dot: 'bg-yellow-400', label: 'P3' },
  'P4 - Low':      { dot: 'bg-neutral-400', label: 'P4' },
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  const cfg = priorityConfig[priority];
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-600 dark:text-neutral-400">
      <span className={cn('inline-block w-1.5 h-1.5 rounded-full flex-shrink-0', cfg.dot)} />
      {cfg.label}
    </span>
  );
}

// ─── Status Badge ──────────────────────────────────────────────────────────────

const statusConfig: Record<Status, { dot: string; text: string }> = {
  'Open':        { dot: 'bg-blue-500',    text: 'text-blue-600 dark:text-blue-400' },
  'In Progress': { dot: 'bg-amber-500',   text: 'text-amber-600 dark:text-amber-400' },
  'Resolved':    { dot: 'bg-emerald-500', text: 'text-emerald-600 dark:text-emerald-400' },
  'Closed':      { dot: 'bg-neutral-400', text: 'text-neutral-500 dark:text-neutral-500' },
  'Reopened':    { dot: 'bg-rose-500',    text: 'text-rose-600 dark:text-rose-400' },
};

export function StatusBadge({ status }: { status: Status }) {
  const cfg = statusConfig[status];
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs font-mono', cfg.text)}>
      <span className={cn('inline-block w-1.5 h-1.5 rounded-full flex-shrink-0', cfg.dot)} />
      {status}
    </span>
  );
}

// ─── SLA Badge ─────────────────────────────────────────────────────────────────

export function SLABadge({ breached }: { breached: boolean }) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 text-xs font-mono',
      breached
        ? 'text-rose-600 dark:text-rose-400'
        : 'text-emerald-600 dark:text-emerald-500'
    )}>
      <span className={cn(
        'inline-block w-1.5 h-1.5 rounded-full flex-shrink-0',
        breached ? 'bg-rose-500' : 'bg-emerald-500'
      )} />
      {breached ? 'Breached' : 'Met'}
    </span>
  );
}
