"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Auto-refresh every 30 seconds — matches our metrics collector
            refetchInterval: 30_000,
            // Don't refetch on window focus for a DevOps dashboard
            refetchOnWindowFocus: false,
            staleTime: 15_000,
            retry: 2,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
