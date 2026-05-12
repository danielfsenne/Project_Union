import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { cn, formatDate, getTotalVotes } from "@/lib/utils";
import type { PollWithStatus } from "@/types/poll";

export interface PollCardProps {
  poll: PollWithStatus;
  className?: string;
}

export function PollCard({ poll, className }: PollCardProps) {
  const totalVotes = getTotalVotes(poll.options);

  return (
    <Link
      href={`/polls/${poll.id}`}
      className={cn(
        "group block rounded-xl border border-surface-border bg-surface-secondary p-5 transition-all duration-200",
        "hover:border-brand-600/40 hover:bg-surface-tertiary hover:shadow-lg hover:shadow-brand-900/10",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-white font-semibold text-base leading-snug group-hover:text-brand-300 transition-colors line-clamp-2">
          {poll.title}
        </h3>
        <Badge status={poll.status} className="shrink-0" />
      </div>

      <div className="flex items-center gap-4 text-xs text-zinc-500">
        <span className="flex items-center gap-1">
          <CalendarIcon />
          {formatDate(poll.start_date)}
        </span>
        <span>→</span>
        <span className="flex items-center gap-1">
          <CalendarIcon />
          {formatDate(poll.end_date)}
        </span>
      </div>

      <div className="mt-4 pt-4 border-t border-surface-border flex items-center justify-between">
        <span className="text-xs text-zinc-500">
          {poll.options.length} opções
        </span>
        <span className="text-xs font-medium text-zinc-400">
          {totalVotes} {totalVotes === 1 ? "voto" : "votos"}
        </span>
      </div>
    </Link>
  );
}

function CalendarIcon() {
  return (
    <svg
      className="w-3.5 h-3.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}
