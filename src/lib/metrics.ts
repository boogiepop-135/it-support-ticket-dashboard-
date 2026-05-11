import { startOfWeek, format, eachWeekOfInterval, parseISO } from 'date-fns';
import type { Ticket, Priority, Category, Team } from '@/types/ticket';

// ─── KPI Calculations ─────────────────────────────────────────────────────────

export function calcKPIs(tickets: Ticket[]) {
  const total    = tickets.length;
  const open     = tickets.filter(t => t.status === 'Open' || t.status === 'In Progress' || t.status === 'Reopened').length;
  const closed   = tickets.filter(t => t.status === 'Closed' || t.status === 'Resolved').length;
  const breached = tickets.filter(t => t.slaBreached).length;
  const resolved = tickets.filter(t => t.resolutionTime !== null);
  const avgResolution = resolved.length > 0
    ? resolved.reduce((s, t) => s + (t.resolutionTime ?? 0), 0) / resolved.length
    : 0;
  const reopened    = tickets.filter(t => t.reopened).length;
  const slaCompliance = total > 0
    ? ((total - breached) / total) * 100
    : 100;
  const criticalOpen = tickets.filter(
    t => t.priority === 'P1 - Critical' && (t.status === 'Open' || t.status === 'In Progress')
  ).length;

  return {
    total,
    open,
    closed,
    slaCompliance: Math.round(slaCompliance * 10) / 10,
    avgResolution: Math.round(avgResolution * 10) / 10,
    reopened,
    criticalOpen,
    breached,
  };
}

// ─── Weekly Trend ─────────────────────────────────────────────────────────────

export interface WeeklyPoint {
  week: string;
  opened: number;
  resolved: number;
}

export function calcWeeklyTrend(tickets: Ticket[]): WeeklyPoint[] {
  if (tickets.length === 0) return [];

  const dates = tickets.map(t => parseISO(t.createdAt));
  const minDate = new Date(Math.min(...dates.map(d => d.getTime())));
  const maxDate = new Date(Math.max(...dates.map(d => d.getTime())));

  const weeks = eachWeekOfInterval({ start: minDate, end: maxDate }, { weekStartsOn: 1 });

  return weeks.map(weekStart => {
    const weekEnd = new Date(weekStart.getTime() + 7 * 86_400_000);
    const opened = tickets.filter(t => {
      const d = parseISO(t.createdAt);
      return d >= weekStart && d < weekEnd;
    }).length;
    const resolved = tickets.filter(t => {
      if (!t.resolvedAt) return false;
      const d = parseISO(t.resolvedAt);
      return d >= weekStart && d < weekEnd;
    }).length;

    return {
      week: format(weekStart, 'MMM d'),
      opened,
      resolved,
    };
  });
}

// ─── By Category ──────────────────────────────────────────────────────────────

export interface CategoryPoint {
  category: string;
  total: number;
  breached: number;
}

export function calcByCategory(tickets: Ticket[]): CategoryPoint[] {
  const map = new Map<string, { total: number; breached: number }>();

  for (const t of tickets) {
    const cur = map.get(t.category) ?? { total: 0, breached: 0 };
    cur.total++;
    if (t.slaBreached) cur.breached++;
    map.set(t.category, cur);
  }

  return Array.from(map.entries())
    .map(([category, v]) => ({ category, ...v }))
    .sort((a, b) => b.total - a.total);
}

// ─── By Priority ──────────────────────────────────────────────────────────────

export interface PriorityPoint {
  priority: string;
  total: number;
  breached: number;
  compliant: number;
}

export function calcByPriority(tickets: Ticket[]): PriorityPoint[] {
  const order: Priority[] = ['P1 - Critical', 'P2 - High', 'P3 - Medium', 'P4 - Low'];
  return order.map(p => {
    const sub = tickets.filter(t => t.priority === p);
    const breached = sub.filter(t => t.slaBreached).length;
    return {
      priority: p,
      total: sub.length,
      breached,
      compliant: sub.length - breached,
    };
  });
}

// ─── Team Performance ─────────────────────────────────────────────────────────

export interface TeamPoint {
  team: string;
  assigned: number;
  resolved: number;
  avgResolution: number;
  breachRate: number;
}

export function calcTeamPerformance(tickets: Ticket[]): TeamPoint[] {
  const map = new Map<string, Ticket[]>();
  for (const t of tickets) {
    const arr = map.get(t.team) ?? [];
    arr.push(t);
    map.set(t.team, arr);
  }

  return Array.from(map.entries())
    .map(([team, ts]) => {
      const resolved = ts.filter(t => t.resolutionTime !== null);
      const avgRes = resolved.length > 0
        ? resolved.reduce((s, t) => s + (t.resolutionTime ?? 0), 0) / resolved.length
        : 0;
      const breached = ts.filter(t => t.slaBreached).length;
      return {
        team,
        assigned: ts.length,
        resolved: resolved.length,
        avgResolution: Math.round(avgRes * 10) / 10,
        breachRate: ts.length > 0 ? Math.round((breached / ts.length) * 1000) / 10 : 0,
      };
    })
    .sort((a, b) => b.assigned - a.assigned);
}

// ─── SLA Breach by Priority ───────────────────────────────────────────────────

export interface SLABreachPoint {
  priority: string;
  breachRate: number;
  breached: number;
  total: number;
}

export function calcSLABreachByPriority(tickets: Ticket[]): SLABreachPoint[] {
  const order: Priority[] = ['P1 - Critical', 'P2 - High', 'P3 - Medium', 'P4 - Low'];
  return order.map(p => {
    const sub = tickets.filter(t => t.priority === p);
    const breached = sub.filter(t => t.slaBreached).length;
    return {
      priority: p,
      breachRate: sub.length > 0 ? Math.round((breached / sub.length) * 1000) / 10 : 0,
      breached,
      total: sub.length,
    };
  });
}
