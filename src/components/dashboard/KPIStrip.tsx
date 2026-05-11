import { KPICard } from './KPICard';
import { formatHours } from '@/lib/utils';
import type { Ticket } from '@/types/ticket';
import { calcKPIs } from '@/lib/metrics';

interface KPIStripProps {
  tickets: Ticket[];
}

export function KPIStrip({ tickets }: KPIStripProps) {
  const kpis = calcKPIs(tickets);

  const reopenRate = tickets.length > 0
    ? ((kpis.reopened / tickets.length) * 100).toFixed(1)
    : '0';

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 border-b border-neutral-200 dark:border-neutral-800">
      {/* First item — no left border */}
      <div className="xl:col-span-1">
        <KPICard
          label="Total Tickets"
          value={kpis.total.toLocaleString()}
          subLabel="in selected period"
        />
      </div>

      {[
        {
          label:    'Open / Active',
          value:    kpis.open,
          subLabel: `${kpis.closed} resolved`,
          accent:   kpis.open > 30 ? 'warning' : 'default',
        },
        {
          label:    'SLA Compliance',
          value:    `${kpis.slaCompliance}%`,
          subLabel: `${kpis.breached} breached`,
          accent:   kpis.slaCompliance < 75 ? 'danger' : kpis.slaCompliance < 88 ? 'warning' : 'positive',
        },
        {
          label:    'Avg Resolution',
          value:    formatHours(kpis.avgResolution),
          subLabel: 'across all priorities',
          accent:   'default',
        },
        {
          label:    'P1 Open',
          value:    kpis.criticalOpen,
          subLabel: 'critical · 4h SLA',
          accent:   kpis.criticalOpen > 0 ? 'danger' : 'positive',
        },
        {
          label:    'Reopened Rate',
          value:    `${reopenRate}%`,
          subLabel: `${kpis.reopened} tickets`,
          accent:   parseFloat(reopenRate) > 10 ? 'warning' : 'default',
        },
      ].map(card => (
        <div
          key={card.label}
          className="border-l border-neutral-200 dark:border-neutral-800"
        >
          <KPICard
            label={card.label}
            value={card.value}
            subLabel={card.subLabel}
            accent={card.accent as 'default' | 'danger' | 'warning' | 'positive'}
          />
        </div>
      ))}
    </div>
  );
}
