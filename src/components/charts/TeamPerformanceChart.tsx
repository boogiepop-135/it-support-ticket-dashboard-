'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import type { Ticket } from '@/types/ticket';
import { calcTeamPerformance } from '@/lib/metrics';
import { formatHours } from '@/lib/utils';

interface Props { tickets: Ticket[] }

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 px-3 py-2 text-xs font-mono shadow-lg">
      <p className="text-neutral-700 dark:text-neutral-200 font-semibold mb-1.5">{label}</p>
      <p className="text-neutral-500">Assigned: <span className="font-semibold text-neutral-700 dark:text-neutral-200">{d?.assigned}</span></p>
      <p className="text-emerald-500">Resolved: <span className="font-semibold">{d?.resolved}</span></p>
      <p className="text-neutral-400">Avg time: <span className="font-semibold">{formatHours(d?.avgResolution)}</span></p>
      <p className="text-rose-400">Breach rate: <span className="font-semibold">{d?.breachRate}%</span></p>
    </div>
  );
};

const TEAM_SHORT: Record<string, string> = {
  'Service Desk':    'SD',
  'Desktop Support': 'DS',
  'Network Ops':     'Net',
  'IAM':             'IAM',
  'Security Ops':    'Sec',
  'Infrastructure':  'Infra',
};

export function TeamPerformanceChart({ tickets }: Props) {
  const data = calcTeamPerformance(tickets).map(d => ({
    ...d,
    short: TEAM_SHORT[d.team] ?? d.team,
  }));

  return (
    <div className="panel p-4">
      <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-600 mb-4">
        Team Performance
      </h3>

      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }} barCategoryGap={10}>
          <CartesianGrid
            strokeDasharray="0"
            stroke="currentColor"
            strokeOpacity={0.06}
            vertical={false}
          />
          <XAxis
            dataKey="short"
            tick={{ fontSize: 10, fontFamily: 'var(--font-mono)', fill: 'currentColor', opacity: 0.5 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fontFamily: 'var(--font-mono)', fill: 'currentColor', opacity: 0.4 }}
            axisLine={false}
            tickLine={false}
            width={24}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'currentColor', fillOpacity: 0.04 }} />
          <Bar dataKey="assigned"  fill="#6366f1" fillOpacity={0.5} maxBarSize={20} radius={[2, 2, 0, 0]} />
          <Bar dataKey="resolved"  fill="#34d399" fillOpacity={0.7} maxBarSize={20} radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      {/* Breach rate table */}
      <div className="border-t border-neutral-100 dark:border-neutral-800 mt-3 pt-3 space-y-1">
        {data.slice(0, 4).map(d => (
          <div key={d.team} className="flex items-center justify-between text-2xs font-mono">
            <span className="text-neutral-500 dark:text-neutral-500 truncate max-w-[90px]">{d.team}</span>
            <div className="flex items-center gap-3">
              <span className="text-neutral-600 dark:text-neutral-400">{formatHours(d.avgResolution)}</span>
              <span className={d.breachRate > 25 ? 'text-rose-500' : 'text-neutral-500 dark:text-neutral-500'}>
                {d.breachRate}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
