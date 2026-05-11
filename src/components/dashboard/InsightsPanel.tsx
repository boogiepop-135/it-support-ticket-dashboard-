import type { Insight } from '@/lib/insights';
import { cn } from '@/lib/utils';

interface InsightsPanelProps {
  insights: Insight[];
}

const severityStyles: Record<string, { dot: string; value: string; border: string }> = {
  info:     { dot: 'bg-blue-400',    value: 'text-neutral-700 dark:text-neutral-200',  border: '' },
  positive: { dot: 'bg-emerald-500', value: 'text-emerald-700 dark:text-emerald-400',  border: '' },
  warning:  { dot: 'bg-amber-500',   value: 'text-amber-700 dark:text-amber-400',      border: 'border-l-2 border-amber-500/40' },
  critical: { dot: 'bg-rose-500',    value: 'text-rose-700 dark:text-rose-400',        border: 'border-l-2 border-rose-500/50' },
};

export function InsightsPanel({ insights }: InsightsPanelProps) {
  if (insights.length === 0) return null;

  return (
    <div className="panel">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-neutral-200 dark:border-neutral-800">
        <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-600">
          Auto-generated Insights
        </h3>
        <span className="text-2xs font-mono text-neutral-300 dark:text-neutral-700">
          · based on current filter
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-neutral-100 dark:divide-neutral-800">
        {insights.map(insight => {
          const styles = severityStyles[insight.severity];
          return (
            <div
              key={insight.id}
              className={cn('px-4 py-3', styles.border, insight.severity !== 'info' && insight.severity !== 'positive' ? 'pl-3' : '')}
            >
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className={cn('inline-block w-1.5 h-1.5 rounded-full flex-shrink-0', styles.dot)} />
                <span className="text-2xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-600 truncate">
                  {insight.label}
                </span>
              </div>
              <p className={cn('text-sm font-mono font-semibold mb-1 leading-tight', styles.value)}>
                {insight.value}
              </p>
              <p className="text-2xs font-mono text-neutral-400 dark:text-neutral-500 leading-relaxed">
                {insight.context}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
