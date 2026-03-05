'use client';

import { AppSidebar } from './app-sidebar';
import { AppHeader } from './app-header';
import { ThemeProviderWrapper } from './theme-provider-wrapper';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <ThemeProviderWrapper>
      <div className="flex flex-col min-h-screen bg-background">
        <AppSidebar />
        <AppHeader />
        <main className="flex-1 pt-16 md:ml-64 transition-all">
          {children}
        </main>
      </div>
    </ThemeProviderWrapper>
  );
}
