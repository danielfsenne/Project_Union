import { cn, STATUS_LABELS, STATUS_COLORS } from "@/lib/utils";
import type { PollStatus } from "@/types/poll";

export interface BadgeProps {
  status: PollStatus;
  className?: string;
}

export function Badge({ status, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border",
        STATUS_COLORS[status],
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {STATUS_LABELS[status]}
    </span>
  );
}
