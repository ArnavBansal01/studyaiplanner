'use client';

import { AccessibilitySettings, DataManagement, AppInfo } from '@/components/modules/settings/settings-sections';

export default function SettingsPage() {
  return (
    <div className="p-6 space-y-8 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">
          Configure your preferences and manage your study data
        </p>
      </div>

      <div className="space-y-6">
        <AccessibilitySettings />
        <DataManagement />
        <AppInfo />
      </div>
    </div>
  );
}
