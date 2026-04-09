"use client";

import { RefreshCw } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { getClusterOverview } from "@/lib/api";
import { ClusterOverview } from "@/types";

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export function Topbar({ title, subtitle }: TopbarProps) {
  const queryClient = useQueryClient();
  const [refreshing, setRefreshing] = useState(false);

  const { data: overview } = useQuery<ClusterOverview>({
    queryKey: ["cluster-overview"],
    queryFn: () => getClusterOverview(),
    refetchInterval: 30_000,
  });

  const handleRefresh = async () => {
    setRefreshing(true);
    await queryClient.invalidateQueries();
    setTimeout(() => setRefreshing(false), 600);
  };

  return (
    <div className="h-14 flex items-center justify-between px-6 border-b border-border bg-card/60 backdrop-blur sticky top-0 z-10">
      {/* Title */}
      <div className="flex items-center gap-3">
        <div>
          <h1 className="text-base font-semibold text-foreground leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[11px] font-mono text-muted-foreground leading-tight mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {overview && (
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-muted-foreground">
              cluster
            </span>
            <span
              className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md border"
              style={{
                color:            "hsl(var(--primary))",
                background:       "hsl(var(--primary) / 0.10)",
                borderColor:      "hsl(var(--primary) / 0.25)",
              }}
            >
              {overview.clusterName}
            </span>
          </div>
        )}

        <button
          onClick={handleRefresh}
          className={cn(
            "flex items-center gap-1.5 text-[12px] font-mono text-muted-foreground",
            "hover:text-foreground transition-colors px-2.5 py-1.5 rounded-md",
            "hover:bg-accent border border-transparent hover:border-border",
          )}
        >
          <RefreshCw className={cn("w-3.5 h-3.5", refreshing && "animate-spin")} />
          refresh
        </button>
      </div>
    </div>
  );
}
