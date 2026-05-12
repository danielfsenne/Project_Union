"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { VoteOption } from "@/components/VoteOption";
import { useVote } from "@/hooks/useVote";
import { formatDate, getTotalVotes } from "@/lib/utils";
import type { PollWithStatus } from "@/types/poll";

export interface PollDetailProps {
  poll: PollWithStatus;
}

export function PollDetail({ poll }: PollDetailProps) {
  const isActive = poll.status === "ongoing";
  const { vote, voting, votedOptionId, error: voteError } = useVote(poll.id);
  const totalVotes = getTotalVotes(poll.options);

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-300 transition-colors mb-4"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Voltar para enquetes
        </Link>

        <div className="flex items-start justify-between gap-4">
          <h1 className="text-2xl font-bold text-white leading-tight">{poll.title}</h1>
          <Badge status={poll.status} className="shrink-0 mt-1" />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-zinc-500">
          <span>
            Início: <span className="text-zinc-400">{formatDate(poll.start_date)}</span>
          </span>
          <span>
            Término: <span className="text-zinc-400">{formatDate(poll.end_date)}</span>
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-surface-border bg-surface-secondary p-6 space-y-4">
        {!isActive && (
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-surface-tertiary border border-surface-border text-xs text-zinc-500">
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            {poll.status === "not_started"
              ? "Esta enquete ainda não foi iniciada. A votação abrirá em breve."
              : "Esta enquete foi encerrada. Confira os resultados abaixo."}
          </div>
        )}

        {poll.status === "ongoing" && votedOptionId && (
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-brand-600/10 border border-brand-600/20 text-xs text-brand-300">
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            Seu voto foi registrado! Os resultados são atualizados em tempo real.
          </div>
        )}

        <div className="space-y-2.5">
          {poll.options.map((option) => (
            <VoteOption
              key={option.id}
              option={option}
              totalVotes={totalVotes}
              isActive={isActive && !votedOptionId}
              isVoted={!!votedOptionId}
              isSelected={votedOptionId === option.id}
              onVote={vote}
            />
          ))}
        </div>

        {voteError && (
          <p className="text-xs text-rose-400 text-center">{voteError}</p>
        )}

        <div className="pt-3 border-t border-surface-border flex items-center justify-between text-sm text-zinc-500">
          <span>
            {totalVotes} {totalVotes === 1 ? "voto total" : "votos totais"}
          </span>
          {isActive && (
            <span className="flex items-center gap-1.5 text-emerald-400 text-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Ao vivo
            </span>
          )}
        </div>
      </div>

      {voting && (
        <p className="text-center text-xs text-zinc-500 mt-3 animate-pulse">
          Registrando seu voto...
        </p>
      )}
    </div>
  );
}
