import { ServiceItem } from '@/src/shared/config/seedData';
import { formatRubles } from '@/src/shared/lib/validation';
import { SmartImage } from '@/src/shared/ui/SmartImage/SmartImage';
import styles from './ServiceCard.module.css';

interface ServiceCardProps {
  service: ServiceItem;
  indexLabel?: string;
  onBook?: (serviceTitle: string) => void;
}

export function ServiceCard({ service, indexLabel, onBook }: ServiceCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <SmartImage
          src={service.imageUrl}
          alt={service.title}
          title={service.category}
          subtitle={service.duration}
          aspect="4:3"
          className={styles.image}
        />
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          {indexLabel && (
            <>
              <span className={styles.index}>{indexLabel}</span>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span>{service.category}</span>
          <span aria-hidden="true">·</span>
          <span>{service.duration}</span>
        </div>

        <h3 className={styles.title}>{service.title}</h3>
        <p className={styles.description}>{service.description}</p>

        <div className={styles.footer}>
          <div className={styles.priceBlock}>
            <span className={styles.priceLabel}>Стоимость</span>
            <span className={`${styles.priceValue} tabularNums`}>
              от {formatRubles(service.priceFrom)}
            </span>
          </div>

          {onBook && (
            <button
              type="button"
              className={styles.bookButton}
              onClick={() => onBook(service.title)}
            >
              Записаться
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
