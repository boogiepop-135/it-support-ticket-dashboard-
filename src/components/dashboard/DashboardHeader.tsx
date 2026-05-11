import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { TerminalSquare } from 'lucide-react';

interface DashboardHeaderProps {
  totalTickets: number;
  filteredCount: number;
  isFiltered: boolean;
}

export function DashboardHeader({ totalTickets, filteredCount, isFiltered }: DashboardHeaderProps) {
  return (
    <header className="border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
      <div className="flex items-center justify-between px-6 h-12">
        {/* Left: Identity */}
        <div className="flex items-center gap-3">
          <TerminalSquare size={16} strokeWidth={1.5} className="text-neutral-500 dark:text-neutral-400" />
          <span className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            IT Support Dashboard
          </span>
          <span className="text-neutral-300 dark:text-neutral-700 text-sm">|</span>
          <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500">
            ops / ticket-analysis
          </span>
        </div>

        {/* Right: Dataset info + theme */}
        <div className="flex items-center gap-4">
          <div className="text-xs font-mono text-neutral-400 dark:text-neutral-500">
            {isFiltered ? (
              <span>
                <span className="text-neutral-700 dark:text-neutral-300">{filteredCount}</span>
                <span className="text-neutral-400 dark:text-neutral-600"> / {totalTickets} tickets</span>
              </span>
            ) : (
              <span>
                <span className="text-neutral-700 dark:text-neutral-300">{totalTickets}</span>
                <span className="text-neutral-400 dark:text-neutral-600"> tickets</span>
              </span>
            )}
          </div>
          <span className="text-xs font-mono text-neutral-300 dark:text-neutral-700">
            Nov 2024 – May 2025
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
