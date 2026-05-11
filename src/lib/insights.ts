import type { Ticket } from '@/types/ticket';
import {
  calcKPIs,
  calcByCategory,
  calcByPriority,
  calcTeamPerformance,
  calcWeeklyTrend,
} from './metrics';

export interface Insight {
  id: string;
  label: string;
  value: string;
  context: string;
  severity: 'info' | 'warning' | 'critical' | 'positive';
}

export function generateInsights(tickets: Ticket[]): Insight[] {
  if (tickets.length === 0) return [];

  const insights: Insight[] = [];
  const kpis        = calcKPIs(tickets);
  const categories  = calcByCategory(tickets);
  const priorities  = calcByPriority(tickets);
  const teams       = calcTeamPerformance(tickets);
  const weeklyTrend = calcWeeklyTrend(tickets);

  // 1 — SLA compliance summary
  const sla = kpis.slaCompliance;
  insights.push({
    id: 'sla-compliance',
    label: 'SLA Compliance',
    value: `${sla}%`,
    context: sla >= 85
      ? 'Within acceptable range across all priorities.'
      : sla >= 70
      ? 'Below target — review P2/P3 escalation workflows.'
      : 'Critical — immediate SLA process review required.',
    severity: sla >= 85 ? 'positive' : sla >= 70 ? 'warning' : 'critical',
  });

  // 2 — Highest breach category
  const worstCat = categories
    .filter(c => c.total >= 5)
    .map(c => ({ ...c, breachRate: c.total > 0 ? (c.breached / c.total) * 100 : 0 }))
    .sort((a, b) => b.breachRate - a.breachRate)[0];

  if (worstCat) {
    insights.push({
      id: 'worst-category',
      label: 'Highest Breach Category',
      value: worstCat.category,
      context: `${worstCat.breachRate.toFixed(1)}% breach rate (${worstCat.breached}/${worstCat.total} tickets). Review ${worstCat.category} SLA targets and team capacity.`,
      severity: worstCat.breachRate > 30 ? 'critical' : worstCat.breachRate > 15 ? 'warning' : 'info',
    });
  }

  // 3 — Slowest team by avg resolution
  const resolvedTeams = teams.filter(t => t.resolved > 0);
  const slowestTeam = resolvedTeams.sort((a, b) => b.avgResolution - a.avgResolution)[0];
  if (slowestTeam) {
    insights.push({
      id: 'slowest-team',
      label: 'Slowest Avg Resolution',
      value: slowestTeam.team,
      context: `${slowestTeam.avgResolution}h average resolution time — ${slowestTeam.breachRate}% breach rate across ${slowestTeam.assigned} assigned tickets.`,
      severity: slowestTeam.avgResolution > 48 ? 'warning' : 'info',
    });
  }

  // 4 — Peak week
  const peakWeek = [...weeklyTrend].sort((a, b) => b.opened - a.opened)[0];
  if (peakWeek) {
    insights.push({
      id: 'peak-week',
      label: 'Peak Volume Week',
      value: `Week of ${peakWeek.week}`,
      context: `${peakWeek.opened} tickets opened, ${peakWeek.resolved} resolved. Net backlog delta: +${peakWeek.opened - peakWeek.resolved}.`,
      severity: peakWeek.opened - peakWeek.resolved > 10 ? 'warning' : 'info',
    });
  }

  // 5 — Critical open tickets
  if (kpis.criticalOpen > 0) {
    insights.push({
      id: 'critical-open',
      label: 'P1 Tickets Open',
      value: `${kpis.criticalOpen} active`,
      context: `${kpis.criticalOpen} critical ticket${kpis.criticalOpen > 1 ? 's' : ''} currently open or in progress. SLA target: 4 hours.`,
      severity: 'critical',
    });
  }

  // 6 — Reopened rate
  const reopenRate = tickets.length > 0
    ? ((kpis.reopened / tickets.length) * 100).toFixed(1)
    : '0';
  if (kpis.reopened > 0) {
    const rate = parseFloat(reopenRate);
    insights.push({
      id: 'reopen-rate',
      label: 'Reopened Rate',
      value: `${reopenRate}%`,
      context: `${kpis.reopened} tickets reopened after resolution. ${
        rate > 10
          ? 'High rate — indicates insufficient root cause resolution.'
          : 'Within normal range.'
      }`,
      severity: rate > 10 ? 'warning' : 'info',
    });
  }

  return insights.slice(0, 5);
}
