export interface ClusterOverview {
  clusterName: string;
  nodeCount: number;
  namespaceCount: number;
  podCount: number;
  deploymentCount: number;
  runningPods: number;
  pendingPods: number;
  failedPods: number;
  crashLoopingPods: number;
  healthScore: number;
}

export interface PodSummary {
  name: string;
  namespace: string;
  status: string;
  ready: boolean;
  restartCount: number;
  age: string;
  nodeName: string;
  podIP: string;
  image: string;
  crashLooping: boolean;
}

export interface PodStats {
  total: number;
  running: number;
  pending: number;
  failed: number;
  succeeded: number;
  crashLooping: number;
}

export interface NodeSummary {
  name: string;
  status: string;
  roles: string[];
  age: string;
  kubeletVersion: string;
  osImage: string;
  containerRuntime: string;
  cpuCapacity: string;
  memoryCapacity: string;
  cpuAllocatable: string;
  memoryAllocatable: string;
  podCapacity: number;
  conditions: NodeCondition[];
  ready: boolean;
}

export interface NodeCondition {
  type: string;
  status: string;
  reason: string;
  message: string;
}

export interface NodeStats {
  total: number;
  ready: number;
  notReady: number;
  totalCPUCores: number;
  totalMemoryGi: number;
}

export interface DeploymentSummary {
  name: string;
  namespace: string;
  desiredReplicas: number;
  readyReplicas: number;
  availableReplicas: number;
  updatedReplicas: number;
  healthy: boolean;
  age: string;
  images: string[];
  strategy: string;
}

export interface DeploymentStats {
  total: number;
  healthy: number;
  unhealthy: number;
  totalDesiredReplicas: number;
  totalReadyReplicas: number;
}

export interface NamespaceSummary {
  name: string;
  status: string;
  age: string;
  podCount: number;
  runningPods: number;
  failedPods: number;
  deploymentCount: number;
  healthScore: number;
}

export interface MetricDataPoint {
  timestamp: string;
  value: number;
  namespace: string;
}

export interface MetricStatus {
  total: number;
  oldestAt: string | null;
}

export interface MetricLatest {
  namespace: string;
  cpuUsage: number;
  memoryUsageGi: number;
  podCount: number;
  recordedAt: string;
}

export interface Alert {
  id: string;
  type: string;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  namespace: string;
  resourceName: string;
  message: string;
  resolved: boolean;
  createdAt: string;
  resolvedAt: string | null;
}

export interface AlertStats {
  total: number;
  active: number;
  resolved: number;
  critical: number;
  high: number;
}
