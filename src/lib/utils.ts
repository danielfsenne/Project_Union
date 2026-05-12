import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { PollStatus, Poll } from "@/types/poll";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getPollStatus(poll: Pick<Poll, "start_date" | "end_date">): PollStatus {
  const now = new Date();
  const start = new Date(poll.start_date);
  const end = new Date(poll.end_date);

  if (now < start) return "not_started";
  if (now > end) return "finished";
  return "ongoing";
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

export function formatDateForInput(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function getTotalVotes(options: { votes: number }[]): number {
  return options.reduce((acc, opt) => acc + opt.votes, 0);
}

export function getVotePercentage(votes: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((votes / total) * 100);
}

export const STATUS_LABELS: Record<PollStatus, string> = {
  not_started: "Não iniciado",
  ongoing: "Em andamento",
  finished: "Finalizado",
};

export const STATUS_COLORS: Record<PollStatus, string> = {
  not_started: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  ongoing: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  finished: "text-rose-400 bg-rose-400/10 border-rose-400/20",
};
