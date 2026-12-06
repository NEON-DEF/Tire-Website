import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Lock, LogOut, ShieldAlert } from 'lucide-react';
import { useAuth } from '@/src/entities/user/model/authContext';
import { COMPANY_NAME } from '@/src/shared/config/appConfig';
import styles from './AdminAuthGate.module.css';

export function AdminAuthGate({ children }: { children: ReactNode }) {
  const { user, authReady, isAdmin, isUnauthorizedSignedIn, authError, signInWithGoogle, signOutUser } =
    useAuth();

  if (!authReady) {
    return (
      <div className={styles.shell}>
        <div className={styles.card}>
          <p className={styles.loadingText}>Проверка сессии администратора...</p>
        </div>
      </div>
    );
  }

  if (isAdmin) {
    return <>{children}</>;
  }

  if (isUnauthorizedSignedIn) {
    return (
      <div className={styles.shell}>
        <div className={styles.card} role="alert">
          <div className={styles.iconWrapError}>
            <ShieldAlert size={28} aria-hidden="true" />
          </div>
          <h1 className={styles.title}>Доступ запрещён</h1>
          <p className={styles.description}>
            Выполнен вход в аккаунт <strong>{user?.email || 'неизвестно'}</strong>, однако доступ к
            панели управления {COMPANY_NAME} разрешён только уполномоченному Google-аккаунту
            администратора.
          </p>
          <div className={styles.actions}>
            <button type="button" className={styles.primaryButton} onClick={signOutUser}>
              <LogOut size={16} aria-hidden="true" />
              <span>Выйти и сменить аккаунт</span>
            </button>
            <Link to="/" className={styles.secondaryLink}>
              Вернуться на публичный сайт
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.shell}>
      <div className={styles.card}>
        <div className={styles.iconWrap}>
          <Lock size={26} aria-hidden="true" />
        </div>
        <h1 className={styles.title}>Администрирование {COMPANY_NAME}</h1>
        <p className={styles.description}>
          Изолированный раздел управления каталогом, услугами и медиафайлами. Авторизация выполняется
          исключительно через Google OAuth.
        </p>

        {authError && (
          <p className={styles.errorBanner} role="alert">
            {authError}
          </p>
        )}

        <div className={styles.actions}>
          <button type="button" className={styles.primaryButton} onClick={signInWithGoogle}>
            Войти через Google
          </button>
          <Link to="/" className={styles.secondaryLink}>
            На главную страницу сайта
          </Link>
        </div>
      </div>
    </div>
  );
}
