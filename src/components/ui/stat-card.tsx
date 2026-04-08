import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  accent?: "green" | "blue" | "amber" | "red" | "default";
  className?: string;
}

const accentMap = {
  green: "border-t-emerald-500",
  blue: "border-t-blue-500",
  amber: "border-t-amber-500",
  red: "border-t-red-500",
  default: "border-t-slate-700",
};

const valueMap = {
  green: "text-emerald-400",
  blue: "text-blue-400",
  amber: "text-amber-400",
  red: "text-red-400",
  default: "text-slate-100",
};

export function StatCard({
  label,
  value,
  sub,
  accent = "default",
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "bg-card border border-border rounded-lg p-4 border-t-2",
        accentMap[accent],
        className,
      )}
    >
      <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">
        {label}
      </p>
      <p className={cn("text-3xl font-bold leading-none", valueMap[accent])}>
        {value}
      </p>
      {sub && (
        <p className="text-xs font-mono text-muted-foreground mt-2">{sub}</p>
      )}
    </div>
  );
}
