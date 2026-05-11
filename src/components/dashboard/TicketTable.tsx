'use client';

import { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, ArrowUpDown } from 'lucide-react';
import type { Ticket } from '@/types/ticket';
import { PriorityBadge, StatusBadge, SLABadge } from '@/components/ui/Badges';
import { formatDate, formatHours, cn } from '@/lib/utils';

interface TicketTableProps {
  tickets: Ticket[];
}

type SortKey = 'id' | 'priority' | 'status' | 'team' | 'createdAt' | 'resolutionTime' | 'slaBreached';
type SortDir = 'asc' | 'desc';

const PRIORITY_ORDER: Record<string, number> = {
  'P1 - Critical': 1, 'P2 - High': 2, 'P3 - Medium': 3, 'P4 - Low': 4,
};
const STATUS_ORDER: Record<string, number> = {
  'Open': 1, 'In Progress': 2, 'Reopened': 3, 'Resolved': 4, 'Closed': 5,
};

const PAGE_SIZE = 20;

export function TicketTable({ tickets }: TicketTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('createdAt');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [page, setPage] = useState(1);

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(1);
  }

  const sorted = useMemo(() => {
    return [...tickets].sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case 'id':             cmp = a.id.localeCompare(b.id); break;
        case 'priority':       cmp = (PRIORITY_ORDER[a.priority] ?? 99) - (PRIORITY_ORDER[b.priority] ?? 99); break;
        case 'status':         cmp = (STATUS_ORDER[a.status] ?? 99) - (STATUS_ORDER[b.status] ?? 99); break;
        case 'team':           cmp = a.team.localeCompare(b.team); break;
        case 'createdAt':      cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(); break;
        case 'resolutionTime': cmp = (a.resolutionTime ?? Infinity) - (b.resolutionTime ?? Infinity); break;
        case 'slaBreached':    cmp = Number(a.slaBreached) - Number(b.slaBreached); break;
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [tickets, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const pageData   = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function SortIcon({ k }: { k: SortKey }) {
    if (k !== sortKey) return <ArrowUpDown size={10} strokeWidth={2} className="text-neutral-400" />;
    return sortDir === 'asc'
      ? <ChevronUp size={10} strokeWidth={2} className="text-neutral-600 dark:text-neutral-300" />
      : <ChevronDown size={10} strokeWidth={2} className="text-neutral-600 dark:text-neutral-300" />;
  }

  function Th({ label, sortK }: { label: string; sortK: SortKey }) {
    return (
      <th
        className="px-3 py-2 text-left text-2xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-600 cursor-pointer select-none group"
        onClick={() => handleSort(sortK)}
      >
        <span className="flex items-center gap-1 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
          {label} <SortIcon k={sortK} />
        </span>
      </th>
    );
  }

  return (
    <div className="panel">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-neutral-200 dark:border-neutral-800">
        <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-600">
          Ticket Log
        </h3>
        <span className="text-2xs font-mono text-neutral-400 dark:text-neutral-600">
          {tickets.length} records · page {page} / {totalPages}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-xs">
          <thead className="border-b border-neutral-100 dark:border-neutral-800">
            <tr className="bg-neutral-50 dark:bg-neutral-900/50">
              <Th label="ID"         sortK="id" />
              <th className="px-3 py-2 text-left text-2xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-600">
                Title
              </th>
              <Th label="Priority"   sortK="priority" />
              <Th label="Status"     sortK="status" />
              <th className="px-3 py-2 text-left text-2xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-600">
                Category
              </th>
              <Th label="Team"       sortK="team" />
              <th className="px-3 py-2 text-left text-2xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-600">
                Assignee
              </th>
              <Th label="Created"    sortK="createdAt" />
              <Th label="Res. Time"  sortK="resolutionTime" />
              <Th label="SLA"        sortK="slaBreached" />
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
            {pageData.length === 0 && (
              <tr>
                <td colSpan={10} className="px-4 py-8 text-center text-xs font-mono text-neutral-400 dark:text-neutral-600">
                  No tickets match the current filters.
                </td>
              </tr>
            )}
            {pageData.map(ticket => (
              <tr key={ticket.id} className="table-row-hover">
                <td className="px-3 py-2 font-mono text-2xs text-neutral-500 dark:text-neutral-500 whitespace-nowrap">
                  {ticket.id}
                </td>
                <td className="px-3 py-2 text-neutral-700 dark:text-neutral-300 max-w-[260px]">
                  <span className="block truncate" title={ticket.title}>
                    {ticket.title}
                  </span>
                </td>
                <td className="px-3 py-2 whitespace-nowrap">
                  <PriorityBadge priority={ticket.priority} />
                </td>
                <td className="px-3 py-2 whitespace-nowrap">
                  <StatusBadge status={ticket.status} />
                </td>
                <td className="px-3 py-2 font-mono text-xs text-neutral-500 dark:text-neutral-500 whitespace-nowrap">
                  {ticket.category}
                </td>
                <td className="px-3 py-2 font-mono text-xs text-neutral-500 dark:text-neutral-500 whitespace-nowrap">
                  {ticket.team}
                </td>
                <td className="px-3 py-2 font-mono text-xs text-neutral-500 dark:text-neutral-500 whitespace-nowrap">
                  {ticket.assignee}
                </td>
                <td className="px-3 py-2 font-mono text-2xs text-neutral-400 dark:text-neutral-600 whitespace-nowrap">
                  {formatDate(ticket.createdAt)}
                </td>
                <td className="px-3 py-2 font-mono text-2xs text-neutral-500 dark:text-neutral-500 whitespace-nowrap tabular-nums">
                  {formatHours(ticket.resolutionTime)}
                </td>
                <td className="px-3 py-2 whitespace-nowrap">
                  <SLABadge breached={ticket.slaBreached} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-2.5 border-t border-neutral-100 dark:border-neutral-800">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="text-2xs font-mono text-neutral-400 dark:text-neutral-600 hover:text-neutral-700 dark:hover:text-neutral-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors px-2 py-1"
          >
            ← Prev
          </button>

          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
              const p = i + 1;
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={cn(
                    'w-6 h-6 text-2xs font-mono transition-colors',
                    p === page
                      ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900'
                      : 'text-neutral-400 dark:text-neutral-600 hover:text-neutral-700 dark:hover:text-neutral-300'
                  )}
                >
                  {p}
                </button>
              );
            })}
            {totalPages > 7 && (
              <span className="text-2xs font-mono text-neutral-400 dark:text-neutral-600 px-1">
                … {totalPages}
              </span>
            )}
          </div>

          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="text-2xs font-mono text-neutral-400 dark:text-neutral-600 hover:text-neutral-700 dark:hover:text-neutral-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors px-2 py-1"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
