import type { ReactNode } from 'react';
import { Head } from '@inertiajs/react';
import { LayoutDashboard } from 'lucide-react';
import { Card } from '@dashral/ui/components/card';
import { EmptyState } from '@dashral/ui/components/empty-state';

import { PageHeader } from '@/components/page-header';
import DashboardLayout from '@/layouts/dashboard-layout';
import { useTranslations } from '@/lib/translations';

export default function Dashboard() {
    const t = useTranslations('overview');
    return (
        <>
            <Head title={t('title')} />
            <PageHeader
                title={t('title')}
                description={t('starter.description')}
            />
            <Card>
                <EmptyState
                    icon={<LayoutDashboard />}
                    title={t('starter.emptyTitle')}
                    description={t('starter.emptyDescription', {
                        path: 'resources/js/pages/dashboard.tsx',
                    })}
                    className="py-16"
                />
            </Card>
        </>
    );
}

Dashboard.layout = (page: ReactNode) => (
    <DashboardLayout>{page}</DashboardLayout>
);
