"use client";

import Link from "next/link";
import { PollDetail } from "@/components/PollDetail";
import { usePoll } from "@/hooks/usePoll";

export function PollDetailPageClient({ id }: { id: string }) {
  const { poll, loading, error } = usePoll(id);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto space-y-4 animate-pulse">
        <div className="h-4 bg-surface-tertiary rounded w-32" />
        <div className="h-8 bg-surface-tertiary rounded w-3/4" />
        <div className="h-4 bg-surface-tertiary rounded w-1/2" />
        <div className="rounded-xl border border-surface-border bg-surface-secondary p-6 space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-12 bg-surface-tertiary rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !poll) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16 space-y-4">
        <p className="text-zinc-400 font-medium">Enquete não encontrada</p>
        <p className="text-zinc-600 text-sm">{error}</p>
        <Link
          href="/"
          className="inline-block text-brand-400 hover:text-brand-300 text-sm transition-colors"
        >
          Voltar para enquetes
        </Link>
      </div>
    );
  }

  return <PollDetail poll={poll} />;
}
