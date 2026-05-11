'use client';

import { useState, useMemo } from 'react';
import { parseISO, isWithinInterval } from 'date-fns';
import type { Ticket, FilterState, Priority, Category, Team, Status } from '@/types/ticket';
import { getAllTickets } from '@/lib/data';

const allTickets = getAllTickets();

const defaultFilters: FilterState = {
  dateFrom:   '2024-11-01',
  dateTo:     '2025-05-11',
  priorities: [],
  categories: [],
  teams:      [],
  statuses:   [],
};

export function useTickets() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const filtered = useMemo(() => {
    return allTickets.filter(ticket => {
      const created = parseISO(ticket.createdAt);

      // Date range filter
      if (filters.dateFrom && filters.dateTo) {
        const from = parseISO(filters.dateFrom);
        const to   = parseISO(filters.dateTo + 'T23:59:59');
        if (!isWithinInterval(created, { start: from, end: to })) return false;
      }

      // Multi-select filters
      if (filters.priorities.length > 0 && !filters.priorities.includes(ticket.priority as Priority)) return false;
      if (filters.categories.length > 0 && !filters.categories.includes(ticket.category as Category)) return false;
      if (filters.teams.length > 0 && !filters.teams.includes(ticket.team as Team)) return false;
      if (filters.statuses.length > 0 && !filters.statuses.includes(ticket.status as Status)) return false;

      return true;
    });
  }, [filters]);

  function resetFilters() {
    setFilters(defaultFilters);
  }

  function updateFilters(partial: Partial<FilterState>) {
    setFilters(prev => ({ ...prev, ...partial }));
  }

  return {
    tickets: filtered,
    totalCount: allTickets.length,
    filters,
    updateFilters,
    resetFilters,
    isFiltered: JSON.stringify(filters) !== JSON.stringify(defaultFilters),
  };
}
