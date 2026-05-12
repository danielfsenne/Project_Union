import { cn, getVotePercentage } from "@/lib/utils";
import type { PollOption } from "@/types/poll";

export interface VoteOptionProps {
  option: PollOption;
  totalVotes: number;
  isActive: boolean;
  isVoted: boolean;
  isSelected: boolean;
  onVote: (optionId: string) => void;
}

export function VoteOption({
  option,
  totalVotes,
  isActive,
  isVoted,
  isSelected,
  onVote,
}: VoteOptionProps) {
  const percentage = getVotePercentage(option.votes, totalVotes);
  const showResults = isVoted;

  return (
    <button
      onClick={() => isActive && !isVoted && onVote(option.id)}
      disabled={!isActive || isVoted}
      className={cn(
        "relative w-full text-left rounded-lg border overflow-hidden transition-all duration-200 group",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
        isActive && !isVoted
          ? "border-surface-border hover:border-brand-500/60 hover:bg-surface-tertiary cursor-pointer"
          : "cursor-default",
        isSelected
          ? "border-brand-500 bg-brand-900/20"
          : "border-surface-border bg-surface-tertiary",
        (!isActive || isVoted) && !isSelected && "opacity-80"
      )}
      aria-pressed={isSelected}
    >
      {showResults && (
        <div
          className={cn(
            "absolute inset-0 transition-all duration-700 ease-out",
            isSelected ? "bg-brand-600/20" : "bg-white/5"
          )}
          style={{ width: `${percentage}%` }}
          aria-hidden="true"
        />
      )}

      <div className="relative flex items-center justify-between px-4 py-3 gap-3">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "w-4 h-4 rounded-full border-2 shrink-0 transition-colors",
              isSelected
                ? "border-brand-500 bg-brand-500"
                : "border-zinc-600 group-hover:border-zinc-400"
            )}
          >
            {isSelected && (
              <svg
                className="w-full h-full text-white p-0.5"
                viewBox="0 0 12 12"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M10 3L5 8.5 2 5.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
            )}
          </div>
          <span
            className={cn(
              "text-sm font-medium",
              isSelected ? "text-white" : "text-zinc-300"
            )}
          >
            {option.text}
          </span>
        </div>

        {showResults && (
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-zinc-400">{option.votes} votos</span>
            <span
              className={cn(
                "text-xs font-bold tabular-nums",
                isSelected ? "text-brand-400" : "text-zinc-400"
              )}
            >
              {percentage}%
            </span>
          </div>
        )}
      </div>
    </button>
  );
}
