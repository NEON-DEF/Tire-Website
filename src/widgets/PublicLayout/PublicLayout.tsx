import { ReactNode } from 'react';
import { Header } from '@/src/widgets/Header/Header';
import { Footer } from '@/src/widgets/Footer/Footer';
import styles from './PublicLayout.module.css';

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>{children}</main>
      <Footer />
    </div>
  );
}
