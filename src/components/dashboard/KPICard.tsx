import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KPICardProps {
  label: string;
  value: string | number;
  subLabel?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendLabel?: string;
  accent?: 'default' | 'danger' | 'warning' | 'positive';
  mono?: boolean;
}

const accentText: Record<string, string> = {
  default:  'text-neutral-900 dark:text-neutral-100',
  danger:   'text-rose-600 dark:text-rose-400',
  warning:  'text-amber-600 dark:text-amber-400',
  positive: 'text-emerald-600 dark:text-emerald-500',
};

const trendIcon = {
  up:      <TrendingUp size={11} strokeWidth={2} />,
  down:    <TrendingDown size={11} strokeWidth={2} />,
  neutral: <Minus size={11} strokeWidth={2} />,
};

const trendColor = {
  up:      'text-rose-500',
  down:    'text-emerald-500',
  neutral: 'text-neutral-400',
};

export function KPICard({
  label,
  value,
  subLabel,
  trend,
  trendLabel,
  accent = 'default',
  mono = true,
}: KPICardProps) {
  return (
    <div className="panel p-4 flex flex-col gap-1.5">
      <span className="text-2xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-600">
        {label}
      </span>

      <div className={cn(
        'text-2xl font-semibold leading-none tracking-tight',
        mono && 'font-mono',
        accentText[accent]
      )}>
        {value}
      </div>

      <div className="flex items-center gap-2 min-h-[16px]">
        {subLabel && (
          <span className="text-2xs font-mono text-neutral-400 dark:text-neutral-600">
            {subLabel}
          </span>
        )}
        {trend && trendLabel && (
          <span className={cn('flex items-center gap-0.5 text-2xs font-mono', trendColor[trend])}>
            {trendIcon[trend]}
            {trendLabel}
          </span>
        )}
      </div>
    </div>
  );
}
