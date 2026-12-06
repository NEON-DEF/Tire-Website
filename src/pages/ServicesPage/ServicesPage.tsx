import { useMemo, useState } from 'react';
import { useSiteData } from '@/src/app/providers/SiteDataProvider';
import { ServiceCard } from '@/src/entities/service/ui/ServiceCard';
import { CatalogFilterBar } from '@/src/features/catalog-filter/ui/CatalogFilterBar';
import { COMPANY_NAME } from '@/src/shared/config/appConfig';
import { FeedbackSection } from '@/src/widgets/FeedbackSection/FeedbackSection';
import styles from './ServicesPage.module.css';

export function ServicesPage() {
  const { services, loading } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookingSubject, setBookingSubject] = useState('');

  const categories = useMemo(() => {
    const set = new Set<string>();
    services.forEach((s) => {
      if (s.category) set.add(s.category);
    });
    return Array.from(set);
  }, [services]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((svc) => {
      const matchCat = selectedCategory === 'all' || svc.category === selectedCategory;
      const matchSearch =
        !q ||
        svc.title.toLowerCase().includes(q) ||
        svc.description.toLowerCase().includes(q) ||
        svc.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [services, selectedCategory, searchQuery]);

  function handleBookService(title: string) {
    setBookingSubject(title);
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      <section className={styles.pageSection}>
        <div className={styles.inner}>
          <header className={styles.pageHeader}>
            <p className={styles.kicker}>Техцентр {COMPANY_NAME} · Прайс-лист и регламент</p>
            <h1 className={styles.title}>Услуги автосервиса и шиномонтажа</h1>
            <p className={styles.subtitle}>
              Полный спектр работ от сезонной переобувки и 3D-сход-развала до сложной электронной
              диагностики и ремонта тормозной системы.
            </p>
          </header>

          <CatalogFilterBar
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Поиск услуги (например, масло, диагностика)..."
          />

          {loading ? (
            <div className={styles.grid}>
              {[1, 2, 3].map((n) => (
                <div key={n} className={styles.skeletonCard} aria-hidden="true" />
              ))}
            </div>
          ) : filteredServices.length === 0 ? (
            <div className={styles.emptyState}>
              <p>По вашему запросу услуги не найдены.</p>
              <button
                type="button"
                className={styles.resetButton}
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
              >
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {filteredServices.map((svc, idx) => (
                <ServiceCard
                  key={svc.id}
                  service={svc}
                  indexLabel={String(idx + 1).padStart(2, '0')}
                  onBook={handleBookService}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <FeedbackSection selectedSubject={bookingSubject} />
    </>
  );
}
