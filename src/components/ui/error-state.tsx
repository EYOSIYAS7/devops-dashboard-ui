import { AlertTriangle } from "lucide-react";

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-3 bg-red-500/5 border border-red-500/20 rounded-lg p-4">
      <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
      <div>
        <p className="text-sm text-red-400 font-mono">Failed to load data</p>
        <p className="text-xs text-muted-foreground mt-1 font-mono">
          {message}
        </p>
      </div>
    </div>
  );
}
