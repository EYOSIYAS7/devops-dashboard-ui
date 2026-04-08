"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Circle,
  Server,
  Layers,
  FolderOpen,
  BarChart2,
  Bell,
  Radio,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getAlertStats } from "@/lib/api";
import { AlertStats } from "@/types";

const navItems = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/pods", label: "Pods", icon: Circle },
  { href: "/nodes", label: "Nodes", icon: Server },
  { href: "/deployments", label: "Deployments", icon: Layers },
  { href: "/namespaces", label: "Namespaces", icon: FolderOpen },
  { href: "/metrics", label: "Metrics", icon: BarChart2 },
  { href: "/alerts", label: "Alerts", icon: Bell },
];

export function Sidebar() {
  const pathname = usePathname();

  const { data: alertStats } = useQuery<AlertStats>({
    queryKey: ["alert-stats"],
    queryFn: () => getAlertStats(),
    refetchInterval: 30_000,
  });

  return (
    <aside className="w-52 bg-card border-r border-border flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="h-12 flex items-center gap-2.5 px-4 border-b border-border">
        <div className="relative">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-slow" />
          <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-400 animate-ping opacity-30" />
        </div>
        <span className="font-mono text-sm text-emerald-400 tracking-tight">
          k8s-dashboard
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest px-2 pb-2">
          Monitor
        </p>
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          const isAlerts = href === "/alerts";
          const activeAlerts = alertStats?.active ?? 0;

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 px-2 py-2 rounded-md text-sm transition-all duration-150",
                isActive
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  : "text-muted-foreground hover:text-slate-300 hover:bg-slate-800/50 border border-transparent",
              )}
            >
              <Icon className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="flex-1 font-mono text-xs">{label}</span>
              {isAlerts && activeAlerts > 0 && (
                <span className="bg-red-500 text-white text-[10px] font-mono px-1.5 py-0.5 rounded min-w-[18px] text-center">
                  {activeAlerts}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-border p-3">
        <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground">
          <Radio className="w-3 h-3 text-emerald-400" />
          <span>{process.env.NEXT_PUBLIC_API_URL ?? "localhost:3000"}</span>
        </div>
      </div>
    </aside>
  );
}
