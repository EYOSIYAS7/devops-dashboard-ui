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
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navItems = [
  { href: "/",            label: "Overview",     icon: LayoutDashboard },
  { href: "/pods",        label: "Pods",         icon: Circle },
  { href: "/nodes",       label: "Nodes",        icon: Server },
  { href: "/deployments", label: "Deployments",  icon: Layers },
  { href: "/namespaces",  label: "Namespaces",   icon: FolderOpen },
  { href: "/metrics",     label: "Metrics",      icon: BarChart2 },
  { href: "/alerts",      label: "Alerts",       icon: Bell },
];

export function Sidebar() {
  const pathname = usePathname();

  const { data: alertStats } = useQuery<AlertStats>({
    queryKey: ["alert-stats"],
    queryFn: () => getAlertStats(),
    refetchInterval: 30_000,
  });

  return (
    <aside className="w-56 bg-card border-r border-border flex flex-col h-screen sticky top-0 shadow-lg">
      {/* Logo */}
      <div className="h-14 flex items-center gap-3 px-5 border-b border-border">
        <div className="relative flex-shrink-0">
          <div className="status-dot animate-pulse-slow" />
          <div
            className="absolute inset-0 rounded-full animate-ping opacity-25"
            style={{ background: "hsl(var(--primary))" }}
          />
        </div>
        <span className="font-mono text-sm font-semibold text-gradient tracking-tight">
          k8s-dashboard
        </span>
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-5 px-3 space-y-0.5 overflow-y-auto">
        <p className="text-[11px] font-mono text-muted-foreground uppercase tracking-widest px-2 pb-3">
          Monitor
        </p>
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive   = pathname === href;
          const isAlerts   = href === "/alerts";
          const activeAlerts = alertStats?.active ?? 0;

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150 group",
                isActive
                  ? "bg-primary/10 text-primary border border-primary/25 glow-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent border border-transparent",
              )}
            >
              <Icon
                className={cn(
                  "w-4 h-4 flex-shrink-0 transition-colors",
                  isActive ? "text-primary" : "group-hover:text-foreground",
                )}
              />
              <span className="flex-1 font-medium text-[13px]">{label}</span>
              {isAlerts && activeAlerts > 0 && (
                <span className="bg-destructive text-destructive-foreground text-[11px] font-mono font-semibold px-1.5 py-0.5 rounded-md min-w-[20px] text-center">
                  {activeAlerts}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
          <Radio className="w-3.5 h-3.5" style={{ color: "hsl(var(--primary))" }} />
          <span className="truncate">
            {process.env.NEXT_PUBLIC_API_URL ?? "localhost:3000"}
          </span>
        </div>
      </div>
    </aside>
  );
}
