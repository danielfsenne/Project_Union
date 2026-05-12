"use client";

import { useState } from "react";
import { PollCard } from "@/components/PollCard";
import { StatusFilter } from "@/components/StatusFilter";
import { usePolls } from "@/hooks/usePolls";
import type { FilterOption } from "@/components/StatusFilter";

export function PollList() {
  const [filter, setFilter] = useState<FilterOption>("all");
  const { polls, loading, error } = usePolls(filter);

  return (
    <div className="space-y-6">
      <StatusFilter value={filter} onChange={setFilter} />

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {error && (
        <div className="text-center py-16">
          <p className="text-rose-400 text-sm">{error}</p>
        </div>
      )}

      {!loading && !error && polls.length === 0 && (
        <div className="text-center py-16 space-y-2">
          <p className="text-zinc-400 font-medium">Nenhuma enquete encontrada</p>
          <p className="text-zinc-600 text-sm">
            {filter === "all"
              ? "Crie a primeira enquete usando o botão acima."
              : "Tente selecionar outro filtro de status."}
          </p>
        </div>
      )}

      {!loading && !error && polls.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
          {polls.map((poll) => (
            <PollCard key={poll.id} poll={poll} />
          ))}
        </div>
      )}
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="rounded-xl border border-surface-border bg-surface-secondary p-5 animate-pulse">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="h-5 bg-surface-tertiary rounded w-3/4" />
        <div className="h-5 bg-surface-tertiary rounded w-16 shrink-0" />
      </div>
      <div className="space-y-1.5">
        <div className="h-3.5 bg-surface-tertiary rounded w-full" />
        <div className="h-3.5 bg-surface-tertiary rounded w-2/3" />
      </div>
      <div className="mt-4 pt-4 border-t border-surface-border flex justify-between">
        <div className="h-3 bg-surface-tertiary rounded w-16" />
        <div className="h-3 bg-surface-tertiary rounded w-12" />
      </div>
    </div>
  );
}
