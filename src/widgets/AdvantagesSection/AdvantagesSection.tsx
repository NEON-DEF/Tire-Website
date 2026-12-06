import { ADVANTAGES_DATA } from '@/src/shared/config/seedData';
import { COMPANY_NAME } from '@/src/shared/config/appConfig';
import styles from './AdvantagesSection.module.css';

export function AdvantagesSection() {
  return (
    <section className={styles.section} aria-labelledby="advantages-heading">
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 id="advantages-heading" className={styles.heading}>
            Почему владельцы выбирают {COMPANY_NAME}
          </h2>
          <p className={styles.lead}>
            Инженерный подход к диагностике, фиксированные расценки по нормо-часам и контроль
            каждого этапа мастером-приёмщиком.
          </p>
        </div>

        <div className={styles.grid}>
          {ADVANTAGES_DATA.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.topRow}>
                <span className={`${styles.index} tabularNums`}>{item.index}.</span>
                <span className={`${styles.metric} tabularNums`}>{item.metric}</span>
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardText}>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
