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
    <div className="h-12 flex items-center justify-between px-6 border-b border-border bg-card/50 backdrop-blur sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div>
          <h1 className="text-sm font-semibold text-slate-100">{title}</h1>
          {subtitle && (
            <p className="text-[10px] font-mono text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        {overview && (
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-muted-foreground">
              cluster
            </span>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
              {overview.clusterName}
            </span>
          </div>
        )}
        <button
          onClick={handleRefresh}
          className="flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground hover:text-slate-300 transition-colors"
        >
          <RefreshCw className={cn("w-3 h-3", refreshing && "animate-spin")} />
          refresh
        </button>
      </div>
    </div>
  );
}
