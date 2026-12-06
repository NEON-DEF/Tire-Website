import { REVIEWS_DATA } from '@/src/shared/config/seedData';
import styles from './ReviewsSection.module.css';

export function ReviewsSection() {
  return (
    <section className={styles.section} aria-labelledby="reviews-heading">
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 id="reviews-heading" className={styles.heading}>
            Отзывы клиентов о работе сервиса
          </h2>
          <p className={styles.lead}>
            Реальные кейсы обращения в техцентр: от устранения биения на скорости до точной
            диагностики турбонаддува.
          </p>
        </div>

        <div className={styles.grid}>
          {REVIEWS_DATA.map((review) => (
            <article key={review.id} className={styles.card}>
              <div className={styles.meta}>
                <span>{review.service}</span>
                <span aria-hidden="true">·</span>
                <span>{review.date}</span>
              </div>
              <p className={styles.quote}>«{review.text}»</p>
              <div className={styles.authorBlock}>
                <span className={styles.author}>{review.author}</span>
                <span className={styles.car}>{review.car}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
