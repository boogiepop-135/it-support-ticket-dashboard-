'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MultiSelectProps<T extends string> {
  label: string;
  options: T[];
  selected: T[];
  onChange: (values: T[]) => void;
}

export function MultiSelect<T extends string>({
  label,
  options,
  selected,
  onChange,
}: MultiSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function toggle(val: T) {
    if (selected.includes(val)) {
      onChange(selected.filter(v => v !== val));
    } else {
      onChange([...selected, val]);
    }
  }

  const hasSelection = selected.length > 0;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(prev => !prev)}
        className={cn(
          'flex items-center gap-1.5 h-7 px-2.5 text-xs font-mono border transition-colors',
          'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700',
          'hover:border-neutral-400 dark:hover:border-neutral-500',
          hasSelection
            ? 'border-neutral-500 dark:border-neutral-400 text-neutral-900 dark:text-neutral-100'
            : 'text-neutral-500 dark:text-neutral-400'
        )}
      >
        <span>{label}</span>
        {hasSelection && (
          <span className="flex items-center justify-center w-4 h-4 text-2xs bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 rounded-full font-semibold">
            {selected.length}
          </span>
        )}
        <ChevronDown size={11} strokeWidth={2} className={cn('transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div className="absolute top-8 left-0 z-50 min-w-[160px] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 shadow-lg shadow-black/20 py-1">
          {options.map(opt => (
            <label
              key={opt}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-mono cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
            >
              <input
                type="checkbox"
                checked={selected.includes(opt)}
                onChange={() => toggle(opt)}
                className="w-3 h-3 accent-neutral-700 dark:accent-neutral-300 cursor-pointer"
              />
              {opt}
            </label>
          ))}
          {hasSelection && (
            <>
              <div className="my-1 border-t border-neutral-100 dark:border-neutral-800" />
              <button
                onClick={() => { onChange([]); setOpen(false); }}
                className="flex items-center gap-1.5 w-full px-3 py-1.5 text-xs font-mono text-neutral-400 dark:text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
              >
                <X size={10} /> Clear selection
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
