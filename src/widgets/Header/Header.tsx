import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { COMPANY_NAME } from '@/src/shared/config/appConfig';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { to: '/', label: 'Главная' },
  { to: '/services', label: 'Услуги' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/about', label: 'О компании' },
  { to: '/contacts', label: 'Контакты' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  function handleBookingClick() {
    setMenuOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById('booking');
      target?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#booking');
    }
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {/* Zone 1: Single-element brand wordmark */}
        <Link to="/" className={styles.brand} onClick={() => setMenuOpen(false)}>
          {COMPANY_NAME}
        </Link>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className={styles.desktopNav} aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className={styles.actions}>
          <button type="button" className={styles.ctaButton} onClick={handleBookingClick}>
            Записаться
          </button>

          <button
            type="button"
            className={styles.menuToggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className={styles.mobileNav} aria-label="Мобильное меню">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <button type="button" className={styles.mobileCta} onClick={handleBookingClick}>
            Записаться на сервис
          </button>
        </nav>
      )}
    </header>
  );
}
