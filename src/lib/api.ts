import {
  ClusterOverview,
  PodSummary,
  PodStats,
  NodeSummary,
  NodeStats,
  DeploymentSummary,
  DeploymentStats,
  NamespaceSummary,
  MetricStatus,
  MetricLatest,
  MetricDataPoint,
  Alert,
  AlertStats,
} from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${res.statusText}`);
  }

  return res.json();
}

// Cluster
export const getClusterOverview = () =>
  apiFetch<ClusterOverview>("/cluster/overview");

// Pods
export const getPods = (namespace?: string) =>
  apiFetch<PodSummary[]>(`/pods${namespace ? `?namespace=${namespace}` : ""}`);
export const getPodStats = (namespace?: string) =>
  apiFetch<PodStats>(
    `/pods/stats${namespace ? `?namespace=${namespace}` : ""}`,
  );
export const getCrashLoopingPods = () =>
  apiFetch<PodSummary[]>("/pods/crash-looping");

// Nodes
export const getNodes = () => apiFetch<NodeSummary[]>("/nodes");
export const getNodeStats = () => apiFetch<NodeStats>("/nodes/stats");

// Deployments
export const getDeployments = (namespace?: string) =>
  apiFetch<DeploymentSummary[]>(
    `/deployments${namespace ? `?namespace=${namespace}` : ""}`,
  );
export const getDeploymentStats = () =>
  apiFetch<DeploymentStats>("/deployments/stats");
export const getUnhealthyDeployments = () =>
  apiFetch<DeploymentSummary[]>("/deployments/unhealthy");

// Namespaces
export const getNamespaceSummaries = () =>
  apiFetch<NamespaceSummary[]>("/namespaces/summaries");

// Metrics
export const getMetricStatus = () => apiFetch<MetricStatus>("/metrics/status");
export const getLatestMetric = (namespace?: string) =>
  apiFetch<MetricLatest>(
    `/metrics/latest${namespace ? `?namespace=${namespace}` : ""}`,
  );
export const getPodCountHistory = (namespace?: string) =>
  apiFetch<MetricDataPoint[]>(
    `/metrics/pods${namespace ? `?namespace=${namespace}` : ""}`,
  );
export const getCPUHistory = (namespace?: string) =>
  apiFetch<MetricDataPoint[]>(
    `/metrics/cpu${namespace ? `?namespace=${namespace}` : ""}`,
  );
export const getMemoryHistory = (namespace?: string) =>
  apiFetch<MetricDataPoint[]>(
    `/metrics/memory${namespace ? `?namespace=${namespace}` : ""}`,
  );

// Alerts
export const getAlerts = (resolved?: boolean) =>
  apiFetch<Alert[]>(
    `/alerts${resolved !== undefined ? `?resolved=${resolved}` : ""}`,
  );
export const getAlertStats = () => apiFetch<AlertStats>("/alerts/stats");
export const resolveAlert = (id: string) =>
  apiFetch<Alert>(`/alerts/${id}/resolve`, { method: "PATCH" });
