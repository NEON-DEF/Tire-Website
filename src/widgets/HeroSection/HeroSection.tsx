import { Link } from 'react-router-dom';
import { useSiteData } from '@/src/app/providers/SiteDataProvider';
import { COMPANY_NAME, SITE_META } from '@/src/shared/config/appConfig';
import { SmartImage } from '@/src/shared/ui/SmartImage/SmartImage';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const { settings } = useSiteData();

  return (
    <section className={styles.hero} aria-label="Главный экран">
      <div className={styles.inner}>
        <div className={styles.splitGrid}>
          <div className={styles.content}>
            <p className={styles.kicker}>
              <span>Технический центр {COMPANY_NAME}</span>
              <span aria-hidden="true">·</span>
              <span>{SITE_META.city}</span>
            </p>

            <h1 className={styles.title}>{settings.heroTitle}</h1>
            <p className={styles.subtitle}>{settings.heroSubtitle}</p>

            <div className={styles.ctaGroup}>
              <button type="button" className={styles.primaryCta} onClick={onBookClick}>
                Записаться на обслуживание
              </button>
              <Link to="/services" className={styles.secondaryLink}>
                Каталог услуг и цены
              </Link>
            </div>
          </div>

          <div className={styles.mediaCard}>
            <SmartImage
              src={settings.heroBannerUrl}
              alt={`Ремонтная зона автотехцентра ${COMPANY_NAME}`}
              title={`Техцентр ${COMPANY_NAME}`}
              subtitle="Современные посты обслуживания"
              aspect="16:9"
              className={styles.heroImage}
            />
            <div className={styles.mediaScrim} aria-hidden="true" />
          </div>
        </div>

        <div className={styles.metricsStrip} aria-label="Ключевые показатели техцентра">
          <div className={styles.metricCell}>
            <span className={`${styles.metricValue} tabularNums`}>6 постов</span>
            <span className={styles.metricLabel}>Гидравлические подъёмники до 5 т</span>
          </div>
          <div className={styles.metricCell}>
            <span className={`${styles.metricValue} tabularNums`}>Hunter 3D</span>
            <span className={styles.metricLabel}>Лазерная балансировка и развал</span>
          </div>
          <div className={styles.metricCell}>
            <span className={`${styles.metricValue} tabularNums`}>1 400+</span>
            <span className={styles.metricLabel}>Шин и запчастей на складе</span>
          </div>
          <div className={styles.metricCell}>
            <span className={`${styles.metricValue} tabularNums`}>12 мес</span>
            <span className={styles.metricLabel}>Официальная гарантия на работы</span>
          </div>
        </div>
      </div>
    </section>
  );
}
