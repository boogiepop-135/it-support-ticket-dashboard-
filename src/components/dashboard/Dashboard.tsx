'use client';

import { DashboardHeader } from './DashboardHeader';
import { FilterBar } from './FilterBar';
import { KPIStrip } from './KPIStrip';
import { InsightsPanel } from './InsightsPanel';
import { TicketTable } from './TicketTable';
import { WeeklyTrendChart } from '@/components/charts/WeeklyTrendChart';
import { CategoryBreakdownChart } from '@/components/charts/CategoryBreakdownChart';
import { SeverityDistributionChart } from '@/components/charts/SeverityDistributionChart';
import { SLABreachChart } from '@/components/charts/SLABreachChart';
import { TeamPerformanceChart } from '@/components/charts/TeamPerformanceChart';
import { useTickets } from '@/hooks/useTickets';
import { generateInsights } from '@/lib/insights';
import { useMemo } from 'react';

export function Dashboard() {
  const { tickets, totalCount, filters, updateFilters, resetFilters, isFiltered } = useTickets();
  const insights = useMemo(() => generateInsights(tickets), [tickets]);

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader
        totalTickets={totalCount}
        filteredCount={tickets.length}
        isFiltered={isFiltered}
      />

      <FilterBar
        filters={filters}
        updateFilters={updateFilters}
        resetFilters={resetFilters}
        isFiltered={isFiltered}
      />

      <KPIStrip tickets={tickets} />

      {/* ── Charts grid ─────────────────────────────────────────── */}
      <div className="flex-1 p-5 space-y-4">

        {/* Row 1: Weekly Trend (wider) + SLA Breach (narrower) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-3">
            <WeeklyTrendChart tickets={tickets} />
          </div>
          <div className="lg:col-span-2">
            <SLABreachChart tickets={tickets} />
          </div>
        </div>

        {/* Row 2: Category + Severity + Team */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <CategoryBreakdownChart tickets={tickets} />
          <SeverityDistributionChart tickets={tickets} />
          <TeamPerformanceChart tickets={tickets} />
        </div>

        {/* Insights */}
        <InsightsPanel insights={insights} />

        {/* Ticket Table */}
        <TicketTable tickets={tickets} />

      </div>

      {/* Footer */}
      <footer className="border-t border-neutral-200 dark:border-neutral-800 px-6 py-3 flex items-center justify-between">
        <span className="text-2xs font-mono text-neutral-400 dark:text-neutral-600">
          IT Support Dashboard · portfolio project
        </span>
        <span className="text-2xs font-mono text-neutral-400 dark:text-neutral-600">
          Dataset: Nov 2024 – May 2025 · {totalCount} synthetic tickets
        </span>
      </footer>
    </div>
  );
}
