import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function scoreColor(score: number): string {
  if (score >= 90) return "text-emerald-400";
  if (score >= 70) return "text-amber-400";
  return "text-red-400";
}

export function scoreBg(score: number): string {
  if (score >= 90) return "bg-emerald-400";
  if (score >= 70) return "bg-amber-400";
  return "bg-red-400";
}

export function statusColor(status: string): string {
  const map: Record<string, string> = {
    Running: "text-emerald-400",
    Active: "text-emerald-400",
    Ready: "text-emerald-400",
    Pending: "text-amber-400",
    Failed: "text-red-400",
    NotReady: "text-red-400",
    Succeeded: "text-blue-400",
  };
  return map[status] ?? "text-slate-400";
}

export function severityColor(severity: string): string {
  const map: Record<string, string> = {
    CRITICAL: "text-red-400",
    HIGH: "text-amber-400",
    MEDIUM: "text-blue-400",
    LOW: "text-slate-400",
  };
  return map[severity] ?? "text-slate-400";
}

export function severityBadgeClass(severity: string): string {
  const map: Record<string, string> = {
    CRITICAL: "bg-red-500/10 text-red-400 border-red-500/20",
    HIGH: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    MEDIUM: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    LOW: "bg-slate-500/10 text-slate-400 border-slate-500/20",
  };
  return map[severity] ?? "bg-slate-500/10 text-slate-400 border-slate-500/20";
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
