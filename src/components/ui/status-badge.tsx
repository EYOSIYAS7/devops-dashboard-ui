import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

const statusStyles: Record<string, string> = {
  Running: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Ready: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Failed: "bg-red-500/10 text-red-400 border-red-500/20",
  NotReady: "bg-red-500/10 text-red-400 border-red-500/20",
  Succeeded: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Terminating: "bg-orange-500/10 text-orange-400 border-orange-500/20",
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const style =
    statusStyles[status] ??
    "bg-slate-500/10 text-slate-400 border-slate-500/20";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-mono border",
        style,
        className,
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      {status}
    </span>
  );
}
