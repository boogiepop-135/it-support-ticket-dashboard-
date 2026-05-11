'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import type { Ticket } from '@/types/ticket';
import { calcByCategory } from '@/lib/metrics';

interface Props { tickets: Ticket[] }

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const total    = payload[0]?.payload?.total ?? 0;
  const breached = payload[0]?.payload?.breached ?? 0;
  const rate     = total > 0 ? ((breached / total) * 100).toFixed(1) : '0';
  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 px-3 py-2 text-xs font-mono shadow-lg">
      <p className="text-neutral-500 dark:text-neutral-400 mb-1.5">{label}</p>
      <p className="text-neutral-700 dark:text-neutral-300">
        Total: <span className="font-semibold">{total}</span>
      </p>
      <p className="text-rose-500">
        Breached: <span className="font-semibold">{breached}</span>
        <span className="text-neutral-400 ml-1">({rate}%)</span>
      </p>
    </div>
  );
};

export function CategoryBreakdownChart({ tickets }: Props) {
  const data = calcByCategory(tickets);

  return (
    <div className="panel p-4">
      <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-600 mb-4">
        Tickets by Category
      </h3>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 0, right: 8, left: 0, bottom: 0 }}
          barCategoryGap={6}
        >
          <CartesianGrid
            strokeDasharray="0"
            stroke="currentColor"
            strokeOpacity={0.06}
            horizontal={false}
          />
          <XAxis
            type="number"
            tick={{ fontSize: 10, fontFamily: 'var(--font-mono)', fill: 'currentColor', opacity: 0.4 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="category"
            width={80}
            tick={{ fontSize: 10, fontFamily: 'var(--font-mono)', fill: 'currentColor', opacity: 0.6 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'currentColor', fillOpacity: 0.04 }} />
          <Bar dataKey="total" radius={1} maxBarSize={14}>
            {data.map((entry, i) => (
              <Cell key={i} fill="#6366f1" fillOpacity={0.7} />
            ))}
          </Bar>
          <Bar dataKey="breached" radius={1} maxBarSize={14} fill="#f43f5e" fillOpacity={0.8} />
        </BarChart>
      </ResponsiveContainer>

      <div className="flex items-center gap-4 mt-3 text-2xs font-mono text-neutral-400 dark:text-neutral-500">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-2 rounded-sm bg-indigo-500 opacity-70" />Total
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-2 rounded-sm bg-rose-500 opacity-80" />SLA Breached
        </span>
      </div>
    </div>
  );
}
