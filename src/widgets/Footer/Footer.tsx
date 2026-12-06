import { Link } from 'react-router-dom';
import { useSiteData } from '@/src/app/providers/SiteDataProvider';
import { COMPANY_NAME } from '@/src/shared/config/appConfig';
import styles from './Footer.module.css';

export function Footer() {
  const { settings } = useSiteData();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link to="/" className={styles.brand}>
              {COMPANY_NAME}
            </Link>
            <p className={styles.summary}>
              Автотехцентр полного цикла: высокоточный шиномонтаж, компьютерная диагностика,
              плановое ТО и оригинальные комплектующие со склада.
            </p>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Разделы</h3>
            <ul className={styles.linkList}>
              <li>
                <Link to="/" className={styles.link}>
                  Главная
                </Link>
              </li>
              <li>
                <Link to="/services" className={styles.link}>
                  Услуги СТО
                </Link>
              </li>
              <li>
                <Link to="/catalog" className={styles.link}>
                  Каталог товаров
                </Link>
              </li>
              <li>
                <Link to="/about" className={styles.link}>
                  О компании
                </Link>
              </li>
              <li>
                <Link to="/contacts" className={styles.link}>
                  Контакты
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Контакты</h3>
            <ul className={styles.contactList}>
              <li>{settings.address}</li>
              <li>
                <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`} className={styles.link}>
                  {settings.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${settings.email}`} className={styles.link}>
                  {settings.email}
                </a>
              </li>
              <li>{settings.workingHours}</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            © {year} Автотехцентр {COMPANY_NAME}. Все права защищены.
          </span>
          <span>Гарантия на выполненные работы 12 месяцев.</span>
        </div>
      </div>
    </footer>
  );
}
