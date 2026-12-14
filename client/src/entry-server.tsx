import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext';
import { AppRoutes } from './routes/AppRoutes';

/**
 * Build-time render of a public route to static HTML (used for "/").
 * Mirrors the provider tree in App.tsx so client hydration matches.
 */
export function render(url: string): string {
  const queryClient = new QueryClient();
  return renderToString(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <StaticRouter location={url}>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </StaticRouter>
      </QueryClientProvider>
    </React.StrictMode>,
  );
}
