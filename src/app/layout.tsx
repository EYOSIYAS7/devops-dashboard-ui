import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { QueryProvider } from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { Sidebar } from "@/components/layout/sidebar";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "DevOps Dashboard",
  description: "Kubernetes cluster monitoring dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          GeistSans.variable,
          GeistMono.variable,
          "bg-background text-foreground antialiased",
        )}
      >
        <QueryProvider>
          <ThemeProvider>
            <div className="flex h-screen overflow-hidden bg-mesh">
              <Sidebar />
              <main className="flex-1 overflow-y-auto">{children}</main>
            </div>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
