"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getClusterOverview,
  getPodStats,
  getDeploymentStats,
  getNodeStats,
} from "@/lib/api";
import { ClusterOverview, PodStats, DeploymentStats, NodeStats } from "@/types";
import { Topbar } from "@/components/layout/topbar";
import { StatCard } from "@/components/ui/stat-card";
import { ErrorState } from "@/components/ui/error-state";
import { LoadingRows } from "@/components/ui/loading-rows";
import { scoreColor } from "@/lib/utils";

export default function OverviewPage() {
  const overview = useQuery<ClusterOverview>({
    queryKey: ["cluster-overview"],
    queryFn: () => getClusterOverview(),
  });

  const podStats = useQuery<PodStats>({
    queryKey: ["pod-stats"],
    queryFn: () => getPodStats(),
  });

  const deployStats = useQuery<DeploymentStats>({
    queryKey: ["deployment-stats"],
    queryFn: () => getDeploymentStats(),
  });

  const nodeStats = useQuery<NodeStats>({
    queryKey: ["node-stats"],
    queryFn: () => getNodeStats(),
  });

  const isLoading = overview.isLoading || podStats.isLoading;
  const error = overview.error || podStats.error;
  const ov = overview.data;
  const ps = podStats.data;
  const ds = deployStats.data;
  const ns = nodeStats.data;

  return (
    <div>
      <Topbar title="Overview" subtitle="cluster health at a glance" />
      <div className="p-6 space-y-6">
        {error && <ErrorState message={(error as Error).message} />}
        {isLoading ? (
          <LoadingRows rows={3} cols={4} />
        ) : ov ? (
          <>
            {/* Top metrics */}
            <div className="grid grid-cols-4 gap-4">
              <StatCard
                label="Health score"
                value={`${ov.healthScore}%`}
                sub="cluster-wide"
                accent={
                  ov.healthScore >= 90
                    ? "green"
                    : ov.healthScore >= 70
                      ? "amber"
                      : "red"
                }
              />
              <StatCard
                label="Total pods"
                value={ov.podCount}
                sub={`${ov.runningPods} running · ${ov.pendingPods} pending`}
                accent="blue"
              />
              <StatCard
                label="Nodes"
                value={ov.nodeCount}
                sub={
                  ns
                    ? `${ns.totalCPUCores} vCPU · ${ns.totalMemoryGi}Gi RAM`
                    : "—"
                }
                accent="default"
              />
              <StatCard
                label="Deployments"
                value={ov.deploymentCount}
                sub={
                  ds ? `${ds.healthy} healthy · ${ds.unhealthy} degraded` : "—"
                }
                accent={ds && ds.unhealthy > 0 ? "red" : "default"}
              />
            </div>

            {/* Pod and deployment breakdown */}
            <div className="grid grid-cols-2 gap-4">
              {/* Pod breakdown */}
              <div className="bg-card border border-border rounded-lg p-5">
                <h2 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
                  Pod breakdown
                </h2>
                {ps && (
                  <div className="space-y-3">
                    {[
                      {
                        label: "Running",
                        value: ps.running,
                        color: "bg-emerald-400",
                      },
                      {
                        label: "Pending",
                        value: ps.pending,
                        color: "bg-amber-400",
                      },
                      {
                        label: "Failed",
                        value: ps.failed,
                        color: "bg-red-400",
                      },
                      {
                        label: "Succeeded",
                        value: ps.succeeded,
                        color: "bg-blue-400",
                      },
                      {
                        label: "Crash-looping",
                        value: ps.crashLooping,
                        color: "bg-red-600",
                      },
                    ].map(({ label, value, color }) => (
                      <div key={label} className="flex items-center gap-3">
                        <span className="text-xs font-mono text-muted-foreground w-24">
                          {label}
                        </span>
                        <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${color} transition-all duration-700`}
                            style={{
                              width: ps.total
                                ? `${Math.round((value / ps.total) * 100)}%`
                                : "0%",
                            }}
                          />
                        </div>
                        <span className="text-xs font-mono text-slate-300 w-6 text-right">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Deployment health */}
              <div className="bg-card border border-border rounded-lg p-5">
                <h2 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
                  Deployment health
                </h2>
                {ds && (
                  <div className="space-y-4">
                    <div className="space-y-3">
                      {[
                        {
                          label: "Healthy",
                          value: ds.healthy,
                          color: "bg-emerald-400",
                        },
                        {
                          label: "Degraded",
                          value: ds.unhealthy,
                          color: "bg-red-400",
                        },
                      ].map(({ label, value, color }) => (
                        <div key={label} className="flex items-center gap-3">
                          <span className="text-xs font-mono text-muted-foreground w-24">
                            {label}
                          </span>
                          <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${color} transition-all duration-700`}
                              style={{
                                width: ds.total
                                  ? `${Math.round((value / ds.total) * 100)}%`
                                  : "0%",
                              }}
                            />
                          </div>
                          <span className="text-xs font-mono text-slate-300 w-6 text-right">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-border pt-3 space-y-2">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-muted-foreground">
                          desired replicas
                        </span>
                        <span className="text-slate-300">
                          {ds.totalDesiredReplicas}
                        </span>
                      </div>
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-muted-foreground">
                          ready replicas
                        </span>
                        <span className="text-emerald-400">
                          {ds.totalReadyReplicas}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Crash looping warning */}
            {ov.crashLoopingPods > 0 && (
              <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                <p className="text-sm font-mono text-red-400">
                  {ov.crashLoopingPods} pod{ov.crashLoopingPods > 1 ? "s" : ""}{" "}
                  crash-looping — check the Pods page for details
                </p>
              </div>
            )}
          </>
        ) : null}
      </div>
    </div>
  );
}
