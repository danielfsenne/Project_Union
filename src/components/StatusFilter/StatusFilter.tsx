"use client";

import { cn } from "@/lib/utils";
import type { PollStatus } from "@/types/poll";

export type FilterOption = PollStatus | "all";

interface FilterItem {
  value: FilterOption;
  label: string;
}

const FILTER_OPTIONS: FilterItem[] = [
  { value: "all", label: "Todas" },
  { value: "not_started", label: "Não iniciadas" },
  { value: "ongoing", label: "Em andamento" },
  { value: "finished", label: "Finalizadas" },
];

export interface StatusFilterProps {
  value: FilterOption;
  onChange: (value: FilterOption) => void;
}

export function StatusFilter({ value, onChange }: StatusFilterProps) {
  return (
    <div
  className="
    flex items-center gap-1 p-1
    rounded-lg bg-surface-secondary
    border border-surface-border
    overflow-x-auto
  "
>
  {FILTER_OPTIONS.map((option) => (
    <button
      key={option.value}
      onClick={() => onChange(option.value)}
      aria-pressed={value === option.value}
      className={cn(
        "shrink-0 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer",
        value === option.value
          ? "bg-brand-600 text-white shadow-sm"
          : "text-zinc-400 hover:text-white hover:bg-surface-tertiary"
      )}
    >
      {option.label}
    </button>
  ))}
</div>
  );
}
