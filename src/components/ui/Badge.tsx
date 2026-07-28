import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type Tone = "neutral" | "iris" | "gold" | "success" | "warning" | "danger";

const tones: Record<Tone, string> = {
  neutral: "bg-surface-3 text-ink-soft border-border",
  iris: "bg-iris/10 text-iris-soft border-iris/25",
  gold: "bg-gold/10 text-gold border-gold/25",
  success: "bg-success/10 text-success border-success/25",
  warning: "bg-warning/10 text-warning border-warning/25",
  danger: "bg-danger/10 text-danger border-danger/25",
};

export function Badge({ children, tone = "neutral", dot = false, className }: { children: ReactNode; tone?: Tone; dot?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium", tones[tone], className)}>
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full", `bg-current`)} />}
      {children}
    </span>
  );
}

const statusToneMap: Record<string, Tone> = {
  new: "iris", contacted: "gold", qualified: "success", proposal: "gold", won: "success", lost: "danger",
  not_started: "neutral", in_progress: "iris", review: "gold", completed: "success", on_hold: "warning",
  draft: "neutral", sent: "iris", paid: "success", overdue: "danger", partial: "warning",
  signed: "success", expired: "danger", requested: "gold", confirmed: "iris", cancelled: "danger",
  active: "success", past: "neutral", vip: "gold", invited: "gold", suspended: "danger",
  todo: "neutral", done: "success",
  low: "neutral", medium: "iris", high: "warning", urgent: "danger",
  pending_review: "gold", approved: "iris", delivered: "success",
};

export function StatusBadge({ status }: { status: string }) {
  const tone = statusToneMap[status] ?? "neutral";
  const label = status.replace(/_/g, " ");
  return <Badge tone={tone} dot>{label}</Badge>;
}
