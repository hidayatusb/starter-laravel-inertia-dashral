import type { ReactNode } from 'react';
import { Head } from '@inertiajs/react';

import { PageHeader } from '@/components/page-header';
import { settingsTabs, type SettingsTab } from '@/components/settings/tabs';
import { SettingsTabs } from '@/components/settings/settings-tabs';
import DashboardLayout from '@/layouts/dashboard-layout';
import { useTranslations } from '@/lib/translations';

type Props = { tab?: string };

export default function Settings({ tab }: Props) {
    const t = useTranslations('settings');
    const current: SettingsTab = settingsTabs.includes(tab as SettingsTab)
        ? (tab as SettingsTab)
        : 'profile';

    return (
        <>
            <Head title={t('title')} />
            <PageHeader title={t('title')} description={t('description')} />
            <div className="w-full">
                <SettingsTabs tab={current} />
            </div>
        </>
    );
}

Settings.layout = (page: ReactNode) => (
    <DashboardLayout>{page}</DashboardLayout>
);
