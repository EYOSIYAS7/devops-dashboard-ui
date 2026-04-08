import { cn, scoreBg } from "@/lib/utils";

interface HealthBarProps {
  score: number;
  showLabel?: boolean;
  className?: string;
}

export function HealthBar({
  score,
  showLabel = false,
  className,
}: HealthBarProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500",
            scoreBg(score),
          )}
          style={{ width: `${score}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-mono text-muted-foreground w-8 text-right">
          {score}%
        </span>
      )}
    </div>
  );
}
