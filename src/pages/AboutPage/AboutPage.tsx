import { Link } from 'react-router-dom';
import { useSiteData } from '@/src/app/providers/SiteDataProvider';
import { COMPANY_NAME } from '@/src/shared/config/appConfig';
import { SmartImage } from '@/src/shared/ui/SmartImage/SmartImage';
import styles from './AboutPage.module.css';

const EQUIPMENT_SPECS = [
  { unit: 'Балансировочный стенд', model: 'Hunter GSP9700 Road Force', precision: '±0.5 г / виброконтроль' },
  { unit: 'Стенд развал-схождения', model: '3D-система инфракрасных камер', precision: '±0.02° по осям' },
  { unit: 'Диагностический комплекс', model: 'Мультимарочный OBD-II + осциллограф', precision: '48 марок автомобилей' },
  { unit: 'Гидравлические подъёмники', model: '6 двухстоечных постов', precision: 'Грузоподъёмность до 5 000 кг' },
];

export function AboutPage() {
  const { settings } = useSiteData();

  return (
    <section className={styles.pageSection}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.kicker}>О компании · Автотехцентр {COMPANY_NAME}</p>
          <h1 className={styles.title}>Инженерный стандарт технического обслуживания {COMPANY_NAME}</h1>
          <p className={styles.lead}>
            Мы построили {COMPANY_NAME} как техцентр без компромиссов между скоростью и точностью:
            чистые посты, сертифицированные мастера-диагносты и собственный склад комплектующих.
          </p>
        </header>

        <div className={styles.bannerWrap}>
          <SmartImage
            src={settings.aboutBannerUrl}
            alt={`Калибровка стенда сход-развала в техцентре ${COMPANY_NAME}`}
            title={`Цех ${COMPANY_NAME}`}
            subtitle="Калибровка и диагностика"
            aspect="16:9"
          />
        </div>

        <div className={styles.storyGrid}>
          <div className={styles.storyBlock}>
            <h2 className={styles.subHeading}>Принципы работы техцентра</h2>
            <p className={styles.paragraph}>
              В основе сервиса {COMPANY_NAME} лежит честная инструментальная диагностика. Перед
              началом ремонта мастер демонстрирует выявленные отклонения — от толщины тормозного
              диска на микрометре до распечатки геометрии подвески — и согласовывает точную смету.
            </p>
            <p className={styles.paragraph}>
              Мы работаем с автомобилями европейских, азиатских и отечественных марок, строго
              соблюдая заводские моменты затяжки резьбовых соединений и допуски технических
              жидкостей.
            </p>
          </div>

          <div className={styles.statsColumn}>
            <div className={styles.statRow}>
              <span className={`${styles.statNumber} tabularNums`}>2016</span>
              <span className={styles.statText}>Год основания автотехцентра {COMPANY_NAME}</span>
            </div>
            <div className={styles.statRow}>
              <span className={`${styles.statNumber} tabularNums`}>9 200+</span>
              <span className={styles.statText}>Автомобилей обслужено за последние 3 года</span>
            </div>
            <div className={styles.statRow}>
              <span className={`${styles.statNumber} tabularNums`}>12 мес</span>
              <span className={styles.statText}>Письменная гарантия на работы и запчасти</span>
            </div>
          </div>
        </div>

        <div className={styles.tableSection}>
          <h2 className={styles.subHeading}>Оснащение ремонтной зоны</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Участок</th>
                  <th>Оборудование</th>
                  <th>Контрольный параметр</th>
                </tr>
              </thead>
              <tbody>
                {EQUIPMENT_SPECS.map((row) => (
                  <tr key={row.unit}>
                    <td>{row.unit}</td>
                    <td>{row.model}</td>
                    <td className="tabularNums">{row.precision}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.ctaBanner}>
          <div>
            <h2 className={styles.ctaTitle}>Нужна консультация или подбор деталей?</h2>
            <p className={styles.ctaText}>
              Выберите удобную услугу в прайс-листе или свяжитесь с мастером-приёмщиком.
            </p>
          </div>
          <div className={styles.ctaButtons}>
            <Link to="/services" className={styles.primaryLink}>
              Перейти к услугам
            </Link>
            <Link to="/contacts" className={styles.secondaryLink}>
              Контакты и схема проезда
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
