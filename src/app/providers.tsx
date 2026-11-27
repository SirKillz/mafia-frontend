'use client';

import * as React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Create one client per browser session
const  queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: Infinity,
            gcTime: 10 * 60 * 1000,
            refetchOnWindowFocus: false,
            retry: 1
        }
    }
  })

export function Providers({ children }: { children: React.ReactNode }) {

  return (
    <>
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </>
  );
}