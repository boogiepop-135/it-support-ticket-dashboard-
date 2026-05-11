'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import type { Ticket } from '@/types/ticket';
import { calcSLABreachByPriority } from '@/lib/metrics';

interface Props { tickets: Ticket[] }

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 px-3 py-2 text-xs font-mono shadow-lg">
      <p className="text-neutral-500 dark:text-neutral-400 mb-1.5">{label}</p>
      <p className="text-neutral-700 dark:text-neutral-300">
        Breach Rate: <span className="font-semibold text-rose-500">{d?.breachRate}%</span>
      </p>
      <p className="text-neutral-500 dark:text-neutral-500 text-2xs">
        {d?.breached} of {d?.total} tickets
      </p>
    </div>
  );
};

const PRIORITY_COLORS: Record<string, string> = {
  'P1 - Critical': '#f43f5e',
  'P2 - High':     '#fb923c',
  'P3 - Medium':   '#facc15',
  'P4 - Low':      '#94a3b8',
};

export function SLABreachChart({ tickets }: Props) {
  const data = calcSLABreachByPriority(tickets);

  return (
    <div className="panel p-4">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-600">
          SLA Breach Rate
        </h3>
        <span className="text-xs font-mono text-neutral-400 dark:text-neutral-600">by priority</span>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }} barCategoryGap={12}>
          <CartesianGrid
            strokeDasharray="0"
            stroke="currentColor"
            strokeOpacity={0.06}
            vertical={false}
          />
          <XAxis
            dataKey="priority"
            tickFormatter={v => v.split(' ')[0]}
            tick={{ fontSize: 10, fontFamily: 'var(--font-mono)', fill: 'currentColor', opacity: 0.5 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={v => `${v}%`}
            domain={[0, 100]}
            tick={{ fontSize: 10, fontFamily: 'var(--font-mono)', fill: 'currentColor', opacity: 0.4 }}
            axisLine={false}
            tickLine={false}
            width={30}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'currentColor', fillOpacity: 0.04 }} />
          <Bar dataKey="breachRate" radius={[2, 2, 0, 0]} maxBarSize={36}>
            {data.map((entry, i) => (
              <rect
                key={i}
                fill={PRIORITY_COLORS[entry.priority] ?? '#94a3b8'}
                fillOpacity={0.8}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Inline legend */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-3">
        {data.map(d => (
          <div key={d.priority} className="flex items-center justify-between text-2xs font-mono">
            <span className="flex items-center gap-1.5 text-neutral-500 dark:text-neutral-500">
              <span
                className="inline-block w-1.5 h-1.5 rounded-full"
                style={{ background: PRIORITY_COLORS[d.priority] ?? '#94a3b8' }}
              />
              {d.priority.split(' ')[0]}
            </span>
            <span className="text-neutral-700 dark:text-neutral-300 font-semibold">
              {d.breachRate}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
