"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAlerts, getAlertStats, resolveAlert } from "@/lib/api";
import { Topbar } from "@/components/layout/topbar";
import { StatCard } from "@/components/ui/stat-card";
import { ErrorState } from "@/components/ui/error-state";
import { LoadingRows } from "@/components/ui/loading-rows";
import { formatDateTime, severityBadgeClass } from "@/lib/utils";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export default function AlertsPage() {
  const queryClient = useQueryClient();
  const [showResolved, setShowResolved] = useState(false);

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["alert-stats"],
    queryFn: getAlertStats,
    refetchInterval: 15_000,
  });

  const { data: alerts, isLoading: alertsLoading, error } = useQuery({
    queryKey: ["alerts", showResolved],
    queryFn: () => getAlerts(showResolved ? undefined : false),
    refetchInterval: 15_000,
  });

  const resolveMutation = useMutation({
    mutationFn: resolveAlert,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["alerts"] });
      queryClient.invalidateQueries({ queryKey: ["alert-stats"] });
    },
  });

  const isLoading = statsLoading || alertsLoading;

  return (
    <div>
      <Topbar title="Alerts" subtitle="system warnings and errors" />
      <div className="p-6 space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-4">
          <StatCard
            label="Total Alerts"
            value={stats?.total ?? "-"}
            accent="default"
          />
          <StatCard
            label="Active"
            value={stats?.active ?? "-"}
            accent={stats && stats.active > 0 ? "red" : "green"}
          />
          <StatCard
            label="Critical"
            value={stats?.critical ?? "-"}
            accent={stats && stats.critical > 0 ? "red" : "default"}
          />
          <StatCard
            label="High"
            value={stats?.high ?? "-"}
            accent={stats && stats.high > 0 ? "amber" : "default"}
          />
        </div>

        <div className="flex justify-end mb-4">
          <Button 
            variant="outline" 
            onClick={() => setShowResolved(!showResolved)}
            className="text-xs font-mono"
          >
            {showResolved ? "Hide Resolved" : "Show All (Including Resolved)"}
          </Button>
        </div>

        {error && <ErrorState message={(error as Error).message} />}
        
        {isLoading ? (
          <LoadingRows rows={5} cols={5} />
        ) : (
          <div className="bg-card border border-border rounded-lg overflow-hidden glass">
            {alerts && alerts.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Severity</TableHead>
                    <TableHead>Namespace</TableHead>
                    <TableHead>Resource</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead>Detected</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {alerts.map((alert) => (
                    <TableRow key={alert.id}>
                      <TableCell>
                        <span className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold tracking-wide border ${severityBadgeClass(alert.severity)}`}>
                          {alert.severity}
                        </span>
                      </TableCell>
                      <TableCell className="font-mono text-xs">{alert.namespace}</TableCell>
                      <TableCell className="font-mono text-xs font-semibold">{alert.resourceName}</TableCell>
                      <TableCell className="text-sm max-w-md truncate" title={alert.message}>
                        {alert.message}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                        {formatDateTime(alert.createdAt)}
                      </TableCell>
                      <TableCell className="text-right">
                        {alert.resolved ? (
                          <div className="flex items-center justify-end gap-1.5 text-emerald-400 text-xs font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Resolved</span>
                          </div>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 group hover:text-emerald-400 hover:bg-emerald-400/10"
                            onClick={() => resolveMutation.mutate(alert.id)}
                            disabled={resolveMutation.isPending}
                          >
                            <CheckCircle2 className="w-4 h-4 mr-1.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                            Resolve
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="p-12 text-center text-muted-foreground flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <div>
                  <p className="text-foreground font-semibold text-lg">No alerts found</p>
                  <p className="text-sm mt-1">Your cluster is looking healthy.</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
