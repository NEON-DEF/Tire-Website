import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { SiteDataProvider } from '@/src/app/providers/SiteDataProvider';
import { AppRouter } from '@/src/app/routes/AppRouter';
import { AuthProvider } from '@/src/entities/user/model/authContext';
import { COMPANY_NAME } from '@/src/shared/config/appConfig';
import { ErrorBoundary } from '@/src/shared/ui/ErrorBoundary/ErrorBoundary';

export default function App() {
  useEffect(() => {
    document.title = `${COMPANY_NAME} — Автотехцентр, СТО и шиномонтаж`;
  }, []);

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <SiteDataProvider>
            <AppRouter />
          </SiteDataProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
