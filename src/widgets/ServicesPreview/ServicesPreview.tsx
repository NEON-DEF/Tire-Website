import { Link } from 'react-router-dom';
import { useSiteData } from '@/src/app/providers/SiteDataProvider';
import { ServiceCard } from '@/src/entities/service/ui/ServiceCard';
import styles from './ServicesPreview.module.css';

interface ServicesPreviewProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesPreview({ onSelectService }: ServicesPreviewProps) {
  const { services } = useSiteData();
  const featured = services.filter((s) => s.featured);
  const displayItems = (featured.length > 0 ? featured : services).slice(0, 4);

  return (
    <section className={styles.section} aria-labelledby="services-preview-heading">
      <div className={styles.inner}>
        <div className={styles.headerRow}>
          <div className={styles.titleBlock}>
            <h2 id="services-preview-heading" className={styles.heading}>
              Основные услуги техцентра
            </h2>
            <p className={styles.lead}>
              Выполняем регламентное обслуживание, шиномонтаж и сложную диагностику для легковых
              автомобилей и кроссоверов.
            </p>
          </div>
          <Link to="/services" className={styles.allLink}>
            Все услуги ({services.length})
          </Link>
        </div>

        <div className={styles.grid}>
          {displayItems.map((svc, idx) => (
            <ServiceCard
              key={svc.id}
              service={svc}
              indexLabel={String(idx + 1).padStart(2, '0')}
              onBook={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
