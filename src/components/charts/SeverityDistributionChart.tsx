'use client';

import {
  RadialBarChart, RadialBar, Legend, ResponsiveContainer, Tooltip,
} from 'recharts';
import type { Ticket } from '@/types/ticket';
import { calcByPriority } from '@/lib/metrics';

interface Props { tickets: Ticket[] }

const COLORS = {
  'P1 - Critical': '#f43f5e',
  'P2 - High':     '#fb923c',
  'P3 - Medium':   '#facc15',
  'P4 - Low':      '#94a3b8',
};

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 px-3 py-2 text-xs font-mono shadow-lg">
      <p className="font-semibold text-neutral-700 dark:text-neutral-200 mb-0.5">{d?.priority}</p>
      <p className="text-neutral-500">Count: <span className="font-semibold text-neutral-700 dark:text-neutral-200">{d?.total}</span></p>
      <p className="text-rose-500">Breached: <span className="font-semibold">{d?.breached}</span></p>
    </div>
  );
};

export function SeverityDistributionChart({ tickets }: Props) {
  const raw = calcByPriority(tickets);
  const total = raw.reduce((s, d) => s + d.total, 0);

  const data = raw.map(d => ({
    ...d,
    fill: COLORS[d.priority as keyof typeof COLORS] ?? '#94a3b8',
    pct: total > 0 ? ((d.total / total) * 100).toFixed(1) : '0',
  }));

  return (
    <div className="panel p-4">
      <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-600 mb-4">
        By Severity
      </h3>

      <ResponsiveContainer width="100%" height={160}>
        <RadialBarChart
          innerRadius="30%"
          outerRadius="90%"
          data={data}
          startAngle={180}
          endAngle={0}
        >
          <RadialBar
            dataKey="total"
            cornerRadius={2}
            background={{ fill: 'currentColor', fillOpacity: 0.04 }}
          />
          <Tooltip content={<CustomTooltip />} />
        </RadialBarChart>
      </ResponsiveContainer>

      {/* Legend table */}
      <div className="space-y-1.5 mt-2">
        {data.map(d => (
          <div key={d.priority} className="flex items-center justify-between text-2xs font-mono">
            <span className="flex items-center gap-1.5 text-neutral-500 dark:text-neutral-500">
              <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: d.fill }} />
              {d.priority}
            </span>
            <span className="text-neutral-700 dark:text-neutral-300 tabular-nums">
              {d.total}
              <span className="text-neutral-400 dark:text-neutral-600 ml-1.5">{d.pct}%</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
