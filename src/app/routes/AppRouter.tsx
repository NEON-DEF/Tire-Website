import { Link, Route, Routes } from 'react-router-dom';
import { AboutPage } from '@/src/pages/AboutPage/AboutPage';
import { AdminPage } from '@/src/pages/AdminPage/AdminPage';
import { CatalogPage } from '@/src/pages/CatalogPage/CatalogPage';
import { ContactsPage } from '@/src/pages/ContactsPage/ContactsPage';
import { HomePage } from '@/src/pages/HomePage/HomePage';
import { ServicesPage } from '@/src/pages/ServicesPage/ServicesPage';
import { PublicLayout } from '@/src/widgets/PublicLayout/PublicLayout';
import styles from './AppRouter.module.css';

function NotFoundView() {
  return (
    <section className={styles.notFoundSection}>
      <h1 className={styles.notFoundTitle}>Страница не найдена</h1>
      <p className={styles.notFoundText}>
        Запрашиваемый раздел отсутствует. Перейдите на главную страницу или в каталог услуг.
      </p>
      <Link to="/" className={styles.notFoundLink}>
        На главную
      </Link>
    </section>
  );
}

export function AppRouter() {
  return (
    <Routes>
      {/* Isolated Admin Entry Point */}
      <Route path="/admin/*" element={<AdminPage />} />

      {/* Public Storefront Routes */}
      <Route
        path="/"
        element={
          <PublicLayout>
            <HomePage />
          </PublicLayout>
        }
      />
      <Route
        path="/services"
        element={
          <PublicLayout>
            <ServicesPage />
          </PublicLayout>
        }
      />
      <Route
        path="/catalog"
        element={
          <PublicLayout>
            <CatalogPage />
          </PublicLayout>
        }
      />
      <Route
        path="/about"
        element={
          <PublicLayout>
            <AboutPage />
          </PublicLayout>
        }
      />
      <Route
        path="/contacts"
        element={
          <PublicLayout>
            <ContactsPage />
          </PublicLayout>
        }
      />
      <Route
        path="*"
        element={
          <PublicLayout>
            <NotFoundView />
          </PublicLayout>
        }
      />
    </Routes>
  );
}
