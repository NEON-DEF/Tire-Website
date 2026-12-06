import { useState } from 'react';
import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { useSiteData } from '@/src/app/providers/SiteDataProvider';
import { FeedbackForm } from '@/src/features/feedback-form/ui/FeedbackForm';
import { COMPANY_NAME, SITE_META } from '@/src/shared/config/appConfig';
import styles from './ContactsPage.module.css';

type MapFocusPoint = 'entrance' | 'tire' | 'parking';

const MAP_POINTS: Record<MapFocusPoint, { label: string; note: string; cx: number; cy: number }> = {
  entrance: {
    label: 'Въезд на территорию СТО',
    note: 'Заезд со стороны ул. Автомоторной, шлагбаум открывается автоматически по звонку.',
    cx: 190,
    cy: 215,
  },
  tire: {
    label: `Посты шиномонтажа и приёмка ${COMPANY_NAME}`,
    note: 'Ворота боксов № 1–6 с прямым заездом с площадки ожидания.',
    cx: 380,
    cy: 150,
  },
  parking: {
    label: 'Гостевая парковка (14 мест)',
    note: 'Бесплатная охраняемая парковка для клиентов на время ожидания автомобиля.',
    cx: 480,
    cy: 235,
  },
};

export function ContactsPage() {
  const { settings } = useSiteData();
  const [focusPoint, setFocusPoint] = useState<MapFocusPoint>('tire');
  const activePoint = MAP_POINTS[focusPoint];

  return (
    <section className={styles.pageSection}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.kicker}>Контакты · {COMPANY_NAME}</p>
          <h1 className={styles.title}>Как нас найти и записаться на приём</h1>
          <p className={styles.lead}>
            Удобный заезд без пробок во дворах, 6 подъёмников и комфортная зона ожидания.
          </p>
        </header>

        <div className={styles.infoGrid}>
          <article className={styles.infoCard}>
            <MapPin size={20} className={styles.cardIcon} aria-hidden="true" />
            <h2 className={styles.cardTitle}>Адрес техцентра</h2>
            <p className={styles.cardText}>{settings.address}</p>
            <span className={`${styles.cardMeta} tabularNums`}>{SITE_META.coordinatesLabel}</span>
          </article>

          <article className={styles.infoCard}>
            <Phone size={20} className={styles.cardIcon} aria-hidden="true" />
            <h2 className={styles.cardTitle}>Телефон приёмки</h2>
            <a
              href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}
              className={styles.cardLink}
            >
              {settings.phone}
            </a>
            <span className={styles.cardMeta}>Прямая связь с мастером-приёмщиком</span>
          </article>

          <article className={styles.infoCard}>
            <Clock size={20} className={styles.cardIcon} aria-hidden="true" />
            <h2 className={styles.cardTitle}>Режим работы</h2>
            <p className={styles.cardText}>{settings.workingHours}</p>
            <span className={styles.cardMeta}>Предварительная запись и срочный шиномонтаж</span>
          </article>

          <article className={styles.infoCard}>
            <Mail size={20} className={styles.cardIcon} aria-hidden="true" />
            <h2 className={styles.cardTitle}>Электронная почта</h2>
            <a href={`mailto:${settings.email}`} className={styles.cardLink}>
              {settings.email}
            </a>
            <span className={styles.cardMeta}>Корпоративным паркам и по вопросам запчастей</span>
          </article>
        </div>

        <div className={styles.mapAndFormGrid}>
          <div className={styles.mapCard} aria-label="Схема проезда и территории">
            <div className={styles.mapTop}>
              <div className={styles.mapHeadingWrap}>
                <Navigation size={18} className={styles.cardIcon} aria-hidden="true" />
                <h2 className={styles.subHeading}>Интерактивная схема проезда</h2>
              </div>

              <div className={styles.mapTabs} role="tablist" aria-label="Точки на территории">
                {(Object.keys(MAP_POINTS) as MapFocusPoint[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={focusPoint === key}
                    className={`${styles.mapTab} ${focusPoint === key ? styles.mapTabActive : ''}`}
                    onClick={() => setFocusPoint(key)}
                  >
                    {key === 'entrance' ? 'Въезд' : key === 'tire' ? 'Боксы СТО' : 'Парковка'}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.svgMapFrame}>
              <svg
                viewBox="0 0 640 320"
                className={styles.svgMap}
                role="img"
                aria-label={`Схема проезда к техцентру ${COMPANY_NAME}: ${settings.address}`}
              >
                <rect width="640" height="320" fill="#10141b" />
                {/* Grid lines */}
                <path
                  d="M0 80 H640 M0 160 H640 M0 240 H640 M160 0 V320 M320 0 V320 M480 0 V320"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="1"
                />
                {/* Main street */}
                <path d="M0 265 L640 245" stroke="#262d3a" strokeWidth="28" />
                <path
                  d="M0 265 L640 245"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.5"
                  strokeDasharray="10 10"
                />
                <text x="28" y="294" fill="#848e9f" fontSize="12" fontFamily="JetBrains Mono, monospace">
                  ул. Автомоторная
                </text>

                {/* Driveway */}
                <path d="M190 258 L190 165 L490 165 L490 240" fill="none" stroke="#1f2633" strokeWidth="22" />

                {/* Main Workshop Building */}
                <rect
                  x="275"
                  y="72"
                  width="210"
                  height="78"
                  rx="4"
                  fill="#1a202c"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1.5"
                />
                <text x="380" y="108" textAnchor="middle" fill="#f4f6f9" fontSize="15" fontWeight="700">
                  {COMPANY_NAME}
                </text>
                <text
                  x="380"
                  y="128"
                  textAnchor="middle"
                  fill="#9ca3af"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Боксы 1–6 · Приёмка
                </text>

                {/* Interactive Markers */}
                {(Object.keys(MAP_POINTS) as MapFocusPoint[]).map((key) => {
                  const pt = MAP_POINTS[key];
                  const isActive = key === focusPoint;
                  return (
                    <g
                      key={key}
                      onClick={() => setFocusPoint(key)}
                      style={{ cursor: 'pointer' }}
                    >
                      <circle
                        cx={pt.cx}
                        cy={pt.cy}
                        r={isActive ? 16 : 11}
                        fill={isActive ? 'rgba(234,88,12,0.28)' : 'rgba(255,255,255,0.08)'}
                      />
                      <circle
                        cx={pt.cx}
                        cy={pt.cy}
                        r={isActive ? 7 : 5}
                        fill={isActive ? '#f97316' : '#94a3b8'}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className={styles.mapCaption}>
              <strong>{activePoint.label}</strong>
              <p>{activePoint.note}</p>
            </div>
          </div>

          <div className={styles.formCard}>
            <h2 className={styles.subHeading}>Написать или записаться</h2>
            <p className={styles.formIntro}>
              Заполните форму — мы перезвоним и подтвердим время заезда.
            </p>
            <FeedbackForm />
          </div>
        </div>
      </div>
    </section>
  );
}
