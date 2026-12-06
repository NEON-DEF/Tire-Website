import { useState } from 'react';
import { FeedbackInbox } from '@/src/features/admin-edit/ui/FeedbackInbox';
import { ProductManager } from '@/src/features/admin-edit/ui/ProductManager';
import { ServiceManager } from '@/src/features/admin-edit/ui/ServiceManager';
import { SiteSettingsEditor } from '@/src/features/admin-edit/ui/SiteSettingsEditor';
import { AdminAuthGate } from '@/src/features/auth/ui/AdminAuthGate';
import { AdminLayout, AdminTabKey } from '@/src/widgets/AdminLayout/AdminLayout';

export function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTabKey>('settings');

  return (
    <AdminAuthGate>
      <AdminLayout activeTab={activeTab} onSelectTab={setActiveTab}>
        {activeTab === 'settings' && <SiteSettingsEditor />}
        {activeTab === 'services' && <ServiceManager />}
        {activeTab === 'products' && <ProductManager />}
        {activeTab === 'feedbacks' && <FeedbackInbox />}
      </AdminLayout>
    </AdminAuthGate>
  );
}
