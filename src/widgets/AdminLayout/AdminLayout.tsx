import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, LogOut } from 'lucide-react';
import { useAuth } from '@/src/entities/user/model/authContext';
import { COMPANY_NAME } from '@/src/shared/config/appConfig';
import styles from './AdminLayout.module.css';

export type AdminTabKey = 'settings' | 'services' | 'products' | 'feedbacks';

interface AdminLayoutProps {
  activeTab: AdminTabKey;
  onSelectTab: (tab: AdminTabKey) => void;
  children: ReactNode;
}

const ADMIN_TABS: Array<{ key: AdminTabKey; label: string }> = [
  { key: 'settings', label: 'Баннеры и контакты' },
  { key: 'services', label: 'Услуги СТО' },
  { key: 'products', label: 'Каталог товаров' },
  { key: 'feedbacks', label: 'Заявки клиентов' },
];

export function AdminLayout({ activeTab, onSelectTab, children }: AdminLayoutProps) {
  const { user, signOutUser } = useAuth();
  const currentTab = ADMIN_TABS.find((t) => t.key === activeTab);

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar} aria-label="Навигация панели администратора">
        <div className={styles.brandBlock}>
          <span className={styles.brand}>{COMPANY_NAME}</span>
          <span className={styles.brandRole}>Панель управления</span>
        </div>

        <nav className={styles.nav} aria-label="Разделы администрирования">
          {ADMIN_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => onSelectTab(tab.key)}
              className={`${styles.navButton} ${activeTab === tab.key ? styles.navActive : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <Link to="/" className={styles.publicSiteLink}>
            <ExternalLink size={15} aria-hidden="true" />
            <span>Открыть сайт</span>
          </Link>
        </div>
      </aside>

      <div className={styles.mainColumn}>
        <header className={styles.topBar}>
          <div className={styles.breadcrumb}>
            <span>Администрирование</span>
            <span aria-hidden="true">/</span>
            <strong>{currentTab?.label}</strong>
          </div>

          <div className={styles.userArea}>
            <span className={styles.userEmail}>{user?.email}</span>
            <button type="button" className={styles.signOutButton} onClick={signOutUser}>
              <LogOut size={15} aria-hidden="true" />
              <span>Выйти</span>
            </button>
          </div>
        </header>

        <div className={styles.mobileTabs} role="tablist" aria-label="Разделы администрирования">
          {ADMIN_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.key}
              onClick={() => onSelectTab(tab.key)}
              className={`${styles.mobileTabBtn} ${
                activeTab === tab.key ? styles.mobileTabActive : ''
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
