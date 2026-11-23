import type { ReactNode } from 'react';

import { AppToaster } from '@/components/app-toaster';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { SiteHeader } from '@/components/layout/site-header';
import { ThemeProvider } from '@/components/theme-provider';

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            <div className="flex min-h-svh">
                <aside
                    data-sidebar-panel
                    className="sticky top-0 z-40 hidden h-svh w-64 shrink-0 border-e border-divider bg-sidebar transition-[width] duration-(--duration-standard) ease-standard motion-reduce:transition-none lg:block collapsed:w-16"
                >
                    <SidebarNav variant="desktop" />
                </aside>
                <div className="flex min-w-0 flex-1 flex-col">
                    <SiteHeader />
                    <main className="w-full flex-1 space-y-6 p-4 md:p-6">
                        {children}
                    </main>
                </div>
            </div>
            <AppToaster />
        </ThemeProvider>
    );
}
