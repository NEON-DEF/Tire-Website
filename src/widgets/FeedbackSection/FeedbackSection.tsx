import { Clock, MapPin, Phone } from 'lucide-react';
import { useSiteData } from '@/src/app/providers/SiteDataProvider';
import { FeedbackForm } from '@/src/features/feedback-form/ui/FeedbackForm';
import styles from './FeedbackSection.module.css';

interface FeedbackSectionProps {
  selectedSubject?: string;
}

export function FeedbackSection({ selectedSubject = '' }: FeedbackSectionProps) {
  const { settings } = useSiteData();

  return (
    <section id="booking" className={styles.section} aria-labelledby="booking-heading">
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.infoCol}>
            <h2 id="booking-heading" className={styles.heading}>
              Запись на сервис и обратная связь
            </h2>
            <p className={styles.lead}>
              Оставьте контактные данные — мастер-приёмщик подберёт удобное окно на подъёмнике и
              уточнит стоимость необходимых запчастей.
            </p>

            <ul className={styles.detailsList}>
              <li className={styles.detailItem}>
                <Phone size={18} className={styles.icon} aria-hidden="true" />
                <div>
                  <span className={styles.detailLabel}>Телефон приёмки</span>
                  <a
                    href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}
                    className={styles.detailValue}
                  >
                    {settings.phone}
                  </a>
                </div>
              </li>
              <li className={styles.detailItem}>
                <MapPin size={18} className={styles.icon} aria-hidden="true" />
                <div>
                  <span className={styles.detailLabel}>Адрес бокса</span>
                  <span className={styles.detailValue}>{settings.address}</span>
                </div>
              </li>
              <li className={styles.detailItem}>
                <Clock size={18} className={styles.icon} aria-hidden="true" />
                <div>
                  <span className={styles.detailLabel}>Режим работы</span>
                  <span className={styles.detailValue}>{settings.workingHours}</span>
                </div>
              </li>
            </ul>
          </div>

          <div className={styles.formCol}>
            <FeedbackForm initialSubject={selectedSubject} />
          </div>
        </div>
      </div>
    </section>
  );
}
