import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { auth, googleProvider } from '@/src/shared/api/firebase';
import { isAuthorizedAdminEmail } from '@/src/shared/config/appConfig';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  isUnauthorizedSignedIn: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const isAdmin = isAuthorizedAdminEmail(user?.email, user?.emailVerified);
  const isUnauthorizedSignedIn = Boolean(user && !isAdmin);

  async function signInWithGoogle() {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Ошибка входа через Google.';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError('Не удалось выполнить вход через Google. Проверьте разрешение всплывающих окон.');
      }
    }
  }

  async function signOutUser() {
    setAuthError(null);
    await signOut(auth);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        isUnauthorizedSignedIn,
        authError,
        signInWithGoogle,
        signOutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
