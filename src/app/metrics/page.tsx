"use client";

import { useQuery } from "@tanstack/react-query";
import { getLatestMetric, getPodCountHistory, getCPUHistory, getMemoryHistory } from "@/lib/api";
import { Topbar } from "@/components/layout/topbar";
import { StatCard } from "@/components/ui/stat-card";
import { ErrorState } from "@/components/ui/error-state";
import { LoadingRows } from "@/components/ui/loading-rows";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from "@/providers/theme-provider";

export default function MetricsPage() {
  const { theme } = useTheme();
  // Using theme context to adapt recharts colors slightly, though most come from CSS vars
  const textColor = theme === 'dark' ? '#a3a380' : '#4b5563'; // muted foreground
  const gridColor = theme === 'dark' ? '#2c3127' : '#e2e8f0'; // border color

  const { data: latest, isLoading: latestLoading, error: latestError } = useQuery({
    queryKey: ["metrics", "latest"],
    queryFn: () => getLatestMetric(),
    refetchInterval: 30_000,
  });

  const { data: cpuData, isLoading: cpuLoading } = useQuery({
    queryKey: ["metrics", "cpu-history"],
    queryFn: () => getCPUHistory(),
    refetchInterval: 30_000,
  });

  const { data: memData, isLoading: memLoading } = useQuery({
    queryKey: ["metrics", "mem-history"],
    queryFn: () => getMemoryHistory(),
    refetchInterval: 30_000,
  });

  const { data: podData, isLoading: podLoading } = useQuery({
    queryKey: ["metrics", "pod-history"],
    queryFn: () => getPodCountHistory(),
    refetchInterval: 30_000,
  });

  const isLoading = latestLoading || cpuLoading || memLoading || podLoading;
  const error = latestError;

  const formatXAxis = (ticks: string) => {
    const d = new Date(ticks);
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  };

  const commonChartProps = {
    margin: { top: 20, right: 20, left: -20, bottom: 0 },
  };

  return (
    <div>
      <Topbar title="Metrics" subtitle="resource utilization and trends" />
      <div className="p-6 space-y-6">
        {error && <ErrorState message={(error as Error).message} />}
        
        {isLoading ? (
          <LoadingRows rows={4} cols={3} />
        ) : (
          <>
            {latest && (
              <div className="grid grid-cols-3 gap-4">
                <StatCard
                  label="Current CPU Usage"
                  value={`${latest.cpuUsage}m`}
                  accent="default"
                />
                <StatCard
                  label="Current Memory Usage"
                  value={`${Number(latest.memoryUsageGi).toFixed(2)} Gi`}
                  accent="default"
                />
                <StatCard
                  label="Current Pod Count"
                  value={latest.podCount}
                  accent="default"
                />
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              {/* CPU Chart */}
              <div className="bg-card border border-border rounded-lg p-6 glass hover:shadow-glow-sm transition-shadow">
                <h3 className="text-base font-semibold mb-6 text-foreground tracking-tight">CPU Usage (m)</h3>
                <div className="h-72">
                  {cpuData && cpuData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={cpuData} {...commonChartProps}>
                        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                        <XAxis 
                          dataKey="timestamp" 
                          tickFormatter={formatXAxis} 
                          stroke={textColor} 
                          fontSize={12}
                          tickMargin={12}
                          minTickGap={20}
                        />
                        <YAxis stroke={textColor} fontSize={12} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px', color: 'hsl(var(--foreground))' }}
                          labelFormatter={(label) => new Date(label).toLocaleTimeString()}
                          itemStyle={{ color: 'hsl(var(--primary))' }}
                        />
                        <Line type="monotone" dataKey="value" name="CPU" stroke="hsl(var(--primary))" strokeWidth={3} dot={false} activeDot={{ r: 6, fill: 'hsl(var(--primary))', strokeWidth: 0 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-muted-foreground text-sm">No data available</div>
                  )}
                </div>
              </div>

              {/* Memory Chart */}
              <div className="bg-card border border-border rounded-lg p-6 glass hover:shadow-glow-sm transition-shadow">
                <h3 className="text-base font-semibold mb-6 text-foreground tracking-tight">Memory Usage (Gi)</h3>
                <div className="h-72">
                  {memData && memData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={memData} {...commonChartProps}>
                        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                        <XAxis 
                          dataKey="timestamp" 
                          tickFormatter={formatXAxis} 
                          stroke={textColor} 
                          fontSize={12}
                          tickMargin={12}
                          minTickGap={20}
                        />
                        <YAxis stroke={textColor} fontSize={12} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px', color: 'hsl(var(--foreground))' }}
                          labelFormatter={(label) => new Date(label).toLocaleTimeString()}
                          itemStyle={{ color: 'hsl(var(--primary))' }}
                        />
                        <Line type="monotone" dataKey="value" name="Memory" stroke="hsl(var(--primary))" strokeWidth={3} dot={false} activeDot={{ r: 6, fill: 'hsl(var(--primary))', strokeWidth: 0 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-muted-foreground text-sm">No data available</div>
                  )}
                </div>
              </div>

              {/* Pod Count Chart */}
              <div className="bg-card border border-border rounded-lg p-6 glass lg:col-span-2 hover:shadow-glow-sm transition-shadow">
                <h3 className="text-base font-semibold mb-6 text-foreground tracking-tight">Active Pod Count</h3>
                <div className="h-72">
                  {podData && podData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={podData} {...commonChartProps}>
                        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                        <XAxis 
                          dataKey="timestamp" 
                          tickFormatter={formatXAxis} 
                          stroke={textColor} 
                          fontSize={12}
                          tickMargin={12}
                          minTickGap={20}
                        />
                        <YAxis stroke={textColor} fontSize={12} allowDecimals={false} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px', color: 'hsl(var(--foreground))' }}
                          labelFormatter={(label) => new Date(label).toLocaleTimeString()}
                          itemStyle={{ color: 'hsl(var(--warning))' }}
                        />
                        <Line type="stepAfter" dataKey="value" name="Pods" stroke="hsl(var(--warning))" strokeWidth={3} dot={false} activeDot={{ r: 6, fill: 'hsl(var(--warning))', strokeWidth: 0 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-muted-foreground text-sm">No data available</div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
