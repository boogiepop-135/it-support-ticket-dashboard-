'use client';

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import type { Ticket } from '@/types/ticket';
import { calcWeeklyTrend } from '@/lib/metrics';

interface Props { tickets: Ticket[] }

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 px-3 py-2 text-xs font-mono shadow-lg">
      <p className="text-neutral-500 dark:text-neutral-400 mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: <span className="font-semibold">{p.value}</span>
        </p>
      ))}
    </div>
  );
};

export function WeeklyTrendChart({ tickets }: Props) {
  const data = calcWeeklyTrend(tickets);

  return (
    <div className="panel p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-600">
          Weekly Volume Trend
        </h3>
        <div className="flex items-center gap-4 text-2xs font-mono text-neutral-400 dark:text-neutral-500">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-6 h-px bg-blue-400" />
            Opened
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-6 h-px bg-emerald-500" />
            Resolved
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}>
          <defs>
            <linearGradient id="openedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#60a5fa" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="resolvedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#34d399" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="0"
            stroke="currentColor"
            strokeOpacity={0.06}
            vertical={false}
          />
          <XAxis
            dataKey="week"
            tick={{ fontSize: 10, fontFamily: 'var(--font-mono)', fill: 'currentColor', opacity: 0.4 }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fontSize: 10, fontFamily: 'var(--font-mono)', fill: 'currentColor', opacity: 0.4 }}
            axisLine={false}
            tickLine={false}
            width={28}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'currentColor', strokeOpacity: 0.1, strokeWidth: 1 }} />
          <Area
            type="monotone"
            dataKey="opened"
            name="Opened"
            stroke="#60a5fa"
            strokeWidth={1.5}
            fill="url(#openedGrad)"
            dot={false}
            activeDot={{ r: 3, strokeWidth: 0 }}
          />
          <Area
            type="monotone"
            dataKey="resolved"
            name="Resolved"
            stroke="#34d399"
            strokeWidth={1.5}
            fill="url(#resolvedGrad)"
            dot={false}
            activeDot={{ r: 3, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
